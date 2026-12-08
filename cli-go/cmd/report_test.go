package cmd

import (
	"encoding/json"
	"fmt"
	"net/http"
	"net/http/httptest"
	"os"
	"os/exec"
	"path/filepath"
	"runtime"
	"strings"
	"sync"
	"testing"
)

var (
	reportBinOnce sync.Once
	reportBin     string
	reportBinErr  error
)

// testBinary builds the es binary once for the tests that run it.
func testBinary(t *testing.T) string {
	t.Helper()
	reportBinOnce.Do(func() {
		dir, err := os.MkdirTemp("", "es-report-test")
		if err != nil {
			reportBinErr = err
			return
		}
		reportBin = filepath.Join(dir, "es"+exeSuffix())
		out, err := exec.Command("go", "build", "-o", reportBin, "..").CombinedOutput()
		if err != nil {
			reportBinErr = fmt.Errorf("go build: %v\n%s", err, out)
		}
	})
	if reportBinErr != nil {
		t.Fatal(reportBinErr)
	}
	return reportBin
}

func exeSuffix() string {
	if runtime.GOOS == "windows" {
		return ".exe"
	}
	return ""
}

func TestMain(m *testing.M) {
	code := m.Run()
	if reportBin != "" {
		_ = os.RemoveAll(filepath.Dir(reportBin))
	}
	os.Exit(code)
}

// fakeGH installs a gh stub that logs each call and answers `issue list` with
// listJSON; it returns the log path.
func fakeGH(t *testing.T, listJSON string) (binDir, logPath string) {
	t.Helper()
	if runtime.GOOS == "windows" {
		t.Skip("shell stub")
	}
	binDir = t.TempDir()
	logPath = filepath.Join(binDir, "calls.log")
	script := `#!/bin/sh
echo "ARGS: $*" >> "` + logPath + `"
case "$1 $2" in
  "issue list") printf '%s' '` + listJSON + `' ;;
  "issue create") cat >> "` + logPath + `"; echo "https://github.com/piyush-gambhir/es-cli/issues/42" ;;
  "issue comment") cat >> "` + logPath + `" ;;
esac
`
	if err := os.WriteFile(filepath.Join(binDir, "gh"), []byte(script), 0o755); err != nil {
		t.Fatal(err)
	}
	return binDir, logPath
}

// cleanEnv drops ES_* settings of the developer running the tests.
func cleanEnv(extra ...string) []string {
	var env []string
	for _, kv := range os.Environ() {
		if !strings.HasPrefix(kv, "ES_") && !strings.HasPrefix(kv, "PATH=") && !strings.HasPrefix(kv, "XDG_CONFIG_HOME=") {
			env = append(env, kv)
		}
	}
	return append(append(env, "ES_NO_UPDATE_NOTIFIER=1"), extra...)
}

func runReport(t *testing.T, binDir, cfgHome string, args ...string) (string, string, error) {
	t.Helper()
	cmd := exec.Command(testBinary(t), args...)
	cmd.Env = cleanEnv("PATH="+binDir+string(os.PathListSeparator)+os.Getenv("PATH"), "XDG_CONFIG_HOME="+cfgHome)
	var out, errb strings.Builder
	cmd.Stdout, cmd.Stderr = &out, &errb
	err := cmd.Run()
	return out.String(), errb.String(), err
}

// privateServer answers every request with an Elasticsearch error that names private things.
func privateServer(t *testing.T) string {
	t.Helper()
	srv := httptest.NewServer(http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		w.WriteHeader(http.StatusForbidden)
		fmt.Fprint(w, `{"error":{"type":"security_exception","reason":"action [indices:admin/get] is unauthorized for user [bob@acme.com] on indices [acme-customers-2026] at acme-prod.es.internal"},"status":403}`)
	}))
	t.Cleanup(srv.Close)
	return srv.URL
}

func TestReportBugFilesScrubbedIssueWithLastFailure(t *testing.T) {
	bin, log := fakeGH(t, `[]`)
	cfg := t.TempDir()
	// a failing command with private values
	_, stderr, err := runReport(t, bin, cfg, "--url", privateServer(t), "-u", "bob@acme.com", "-p", "hunter2secret", "index", "get", "acme-customers-2026")
	if err == nil || !strings.Contains(stderr, "acme-customers-2026") {
		t.Fatalf("expected index get to fail with the cluster's error, got %v %q", err, stderr)
	}
	out, stderr, err := runReport(t, bin, cfg, "report-bug", "-t", "index get fails for bob@acme.com", "-d", "while reading [acme-orders] on acme-prod.es.internal", "-o", "json")
	if err != nil {
		t.Fatalf("%v %s", err, stderr)
	}
	var res struct{ Action, URL string }
	if jerr := json.Unmarshal([]byte(out), &res); jerr != nil || res.Action != "created" || !strings.HasSuffix(res.URL, "/issues/42") {
		t.Fatalf("result = %q (%v)", out, jerr)
	}
	calls, _ := os.ReadFile(log)
	c := string(calls)
	for _, want := range []string{"issue create -R piyush-gambhir/es-cli --title [es] index get fails for <email>",
		"--label agent-report", "es --url <value> -u <value> -p <value> index get <value>",
		"### Error", "[security_exception]", "[indices:admin/get]", "user [<value>]"} {
		if !strings.Contains(c, want) {
			t.Errorf("gh calls lack %q:\n%s", want, c)
		}
	}
	for _, leak := range []string{"acme", "bob@", "hunter2", "127.0.0.1"} {
		if strings.Contains(c, leak) {
			t.Errorf("report leaked %q:\n%s", leak, c)
		}
	}
}

func TestReportBugCommentsOnDuplicateAndDryRunFilesNothing(t *testing.T) {
	bin, log := fakeGH(t, `[{"number":7,"title":"[es] crash on list","url":"https://github.com/piyush-gambhir/es-cli/issues/7"}]`)
	cfg := t.TempDir()
	if out, stderr, err := runReport(t, bin, cfg, "report-bug", "-t", "crash on list", "--dry-run"); err != nil || !strings.Contains(out, "Title: [es] crash on list") {
		t.Fatalf("dry run: %v %q %q", err, out, stderr)
	}
	if calls, _ := os.ReadFile(log); len(calls) != 0 {
		t.Fatalf("dry run called gh: %s", calls)
	}
	out, stderr, err := runReport(t, bin, cfg, "report-bug", "-t", "crash on list", "-o", "json")
	if err != nil || !strings.Contains(out, `"commented"`) || !strings.Contains(out, "/issues/7") {
		t.Fatalf("duplicate: %v %q %q", err, out, stderr)
	}
	if calls, _ := os.ReadFile(log); !strings.Contains(string(calls), "ARGS: issue comment 7") || strings.Contains(string(calls), "issue create") {
		t.Fatalf("expected a comment on #7, got:\n%s", calls)
	}
}

func TestReportBugWithoutGHPrintsLink(t *testing.T) {
	cfg := t.TempDir()
	empty := t.TempDir() // no gh on PATH
	cmd := exec.Command(testBinary(t), "report-bug", "-t", "something broke")
	cmd.Env = cleanEnv("PATH="+empty, "XDG_CONFIG_HOME="+cfg)
	out, err := cmd.Output()
	if err != nil || !strings.HasPrefix(string(out), "https://github.com/piyush-gambhir/es-cli/issues/new?") {
		t.Fatalf("%v %q", err, out)
	}
}

func TestReportBugNeedsNoLoginAndRunsUnderReadOnly(t *testing.T) {
	cfg := t.TempDir() // no config file at all
	empty := t.TempDir()
	cmd := exec.Command(testBinary(t), "--read-only", "report-bug", "-t", "something broke", "--dry-run", "-o", "json")
	cmd.Env = cleanEnv("PATH="+empty, "XDG_CONFIG_HOME="+cfg, "ES_READ_ONLY=true")
	out, err := cmd.Output()
	if err != nil || !strings.Contains(string(out), `"title": "[es] something broke"`) {
		t.Fatalf("%v %q", err, out)
	}
	// a read-only profile with credentials does not block it either
	if err := os.MkdirAll(filepath.Join(cfg, "es-cli"), 0o700); err != nil {
		t.Fatal(err)
	}
	conf := "current_profile: main\nprofiles:\n  main:\n    url: http://127.0.0.1:1\n    auth_method: api_key\n    api_key: c2VjcmV0\n    read_only: true\n"
	if err := os.WriteFile(filepath.Join(cfg, "es-cli", "config.yaml"), []byte(conf), 0o600); err != nil {
		t.Fatal(err)
	}
	cmd = exec.Command(testBinary(t), "report-bug", "-t", "something broke", "--dry-run", "--no-last")
	cmd.Env = cleanEnv("PATH="+empty, "XDG_CONFIG_HOME="+cfg)
	out, err = cmd.Output()
	if err != nil || !strings.Contains(string(out), "- auth: api_key") || strings.Contains(string(out), "c2VjcmV0") {
		t.Fatalf("%v %q", err, out)
	}
}

func TestReportBugOffSwitch(t *testing.T) {
	bin, log := fakeGH(t, `[]`)
	cfg := t.TempDir()
	run := func(args ...string) (string, error) {
		cmd := exec.Command(testBinary(t), args...)
		cmd.Env = cleanEnv("PATH="+bin+string(os.PathListSeparator)+os.Getenv("PATH"), "XDG_CONFIG_HOME="+cfg, "ES_NO_BUG_REPORTS=1")
		out, err := cmd.CombinedOutput()
		return string(out), err
	}
	if out, err := run("--url", privateServer(t), "index", "get", "acme-customers-2026"); err == nil {
		t.Fatalf("expected index get to fail, got %q", out)
	}
	if _, err := os.Stat(filepath.Join(cfg, "es-cli", "last-failure.json")); err == nil {
		t.Fatal("a failure was recorded with ES_NO_BUG_REPORTS=1")
	}
	out, err := run("report-bug", "-t", "something broke")
	if err == nil || !strings.Contains(out, "ES_NO_BUG_REPORTS") {
		t.Fatalf("report-bug while off: %v %q", err, out)
	}
	if calls, _ := os.ReadFile(log); len(calls) != 0 {
		t.Fatalf("gh was called while reporting is off: %s", calls)
	}
}
