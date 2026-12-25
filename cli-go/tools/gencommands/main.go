package main

import (
	"bytes"
	"fmt"
	"os"
	"strings"

	"github.com/piyush-gambhir/es-cli/cli-go/cmd"
	"github.com/spf13/cobra"
)

func trimLines(s string) string {
	lines := strings.Split(strings.TrimSuffix(s, "\n"), "\n")
	for i, line := range lines {
		lines[i] = strings.TrimRight(line, " \t\r")
	}
	return strings.Join(lines, "\n")
}

func renderHelp(c *cobra.Command) (string, error) {
	c.InitDefaultHelpFlag()
	var buf bytes.Buffer
	prevOut, prevErr := c.OutOrStdout(), c.ErrOrStderr()
	c.SetOut(&buf)
	c.SetErr(&buf)
	err := c.Help()
	c.SetOut(prevOut)
	c.SetErr(prevErr)
	if err != nil {
		return "", err
	}
	return trimLines(buf.String()), nil
}

func emit(out *bytes.Buffer, c *cobra.Command, path []string) error {
	text, err := renderHelp(c)
	if err != nil {
		return err
	}
	if len(path) == 0 {
		fmt.Fprintln(out, "## es")
	} else {
		fmt.Fprintf(out, "## es %s\n", strings.Join(path, " "))
	}
	fmt.Fprintln(out)
	fmt.Fprintln(out, "```text")
	fmt.Fprintln(out, text)
	fmt.Fprintln(out, "```")
	fmt.Fprintln(out)

	for _, sub := range c.Commands() {
		if !sub.IsAvailableCommand() || sub.Name() == "help" || sub.Name() == "completion" {
			continue
		}
		if err := emit(out, sub, append(path, sub.Name())); err != nil {
			return err
		}
	}
	return nil
}

func main() {
	var out bytes.Buffer
	fmt.Fprintln(&out, "# es command reference")
	fmt.Fprintln(&out)
	fmt.Fprintln(&out, "Generated from `es --help` by `cli-go/scripts/gen-commands.sh`; do not edit by hand.")
	fmt.Fprintln(&out)

	root := cmd.NewRootCmd()
	root.InitDefaultHelpCmd()
	root.InitDefaultCompletionCmd()
	if err := emit(&out, root, nil); err != nil {
		fmt.Fprintf(os.Stderr, "gencommands: %v\n", err)
		os.Exit(1)
	}
	if _, err := os.Stdout.Write(out.Bytes()); err != nil {
		fmt.Fprintf(os.Stderr, "gencommands: %v\n", err)
		os.Exit(1)
	}
}
