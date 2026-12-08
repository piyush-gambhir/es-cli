# Elasticsearch CLI

A command-line interface for managing Elasticsearch clusters -- indices, documents, aliases, templates, pipelines, ILM policies, nodes, shards, and more.

Designed for both human operators and coding agents (LLMs). All commands support `--help` for detailed usage, and `-o json` / `-o yaml` for machine-readable output.

`es commands resolve -- <arguments>` uses the real command parser offline and always returns JSON describing the command, effect, flags, positional arguments, and interaction and secret-output annotations.

[![Go Version](https://img.shields.io/github/go-mod/go-version/piyush-gambhir/es-cli)](https://go.dev/)
[![Release](https://img.shields.io/github/v/release/piyush-gambhir/es-cli)](https://github.com/piyush-gambhir/es-cli/releases)
[![License](https://img.shields.io/github/license/piyush-gambhir/es-cli)](LICENSE)

## Features

- Full API coverage -- cluster, indices, documents, search, aliases, templates, pipelines, ILM, nodes, shards
- Multiple output formats -- table, JSON, YAML (`-o json`)
- Profile management -- multiple clusters with `--profile`
- Three auth methods -- basic auth, API key, bearer token
- TLS support -- custom CA certificates and insecure mode
- Safety features -- read-only mode, confirmation prompts, idempotent flags
- Auto-update -- a once-a-day new-release notice in interactive terminals, and `es update` to self-update on macOS, Linux, and Windows
- Agent-friendly -- comprehensive help text, structured output for LLM coding agents (`CLAUDE.md` guide, [`es/SKILL.md`](es/SKILL.md) agent skill)
- Cross-platform -- macOS and Linux (amd64 and arm64), Windows (amd64)

## Installation

### Quick install (recommended)

Install the latest release with a single command -- no Go toolchain required:

```bash
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/es-cli/main/install.sh | sh
```

Install a specific version or to a custom directory:

```bash
# Pin a version
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/es-cli/main/install.sh | VERSION=0.1.7 sh

# Install to a custom directory (e.g. ~/.local/bin)
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/es-cli/main/install.sh | INSTALL_DIR=~/.local/bin sh
```

### Direct download

Download a prebuilt archive from the [releases page](https://github.com/piyush-gambhir/es-cli/releases) and extract the `es` binary. Archives are named `es-cli_<os>_<arch>.tar.gz` (Windows uses `.zip`):

```bash
# Example: macOS (Apple Silicon), v0.1.7
curl -sSfL https://github.com/piyush-gambhir/es-cli/releases/download/v0.1.7/es-cli_darwin_arm64.tar.gz \
  | tar -xz && sudo mv es /usr/local/bin/
```

Available archives: `es-cli_darwin_amd64.tar.gz`, `es-cli_darwin_arm64.tar.gz`, `es-cli_linux_amd64.tar.gz`, `es-cli_linux_arm64.tar.gz`, `es-cli_windows_amd64.zip`.

### Alternative (build from source, requires Go)

```bash
# Install with Go
curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/es-cli/main/install.sh | sh

# Or build from a clone
git clone https://github.com/piyush-gambhir/es-cli.git
cd es-cli/cli-go && make install
```

### Updating

```bash
es update                  # show the new version, ask, then install it
es update --yes            # install without asking
es update --check          # only report current and latest versions (add -o json for scripts)
```

`es update` downloads the release archive for your OS/arch, verifies its SHA-256 checksum against `checksums.txt`, and replaces the binary in place on macOS, Linux, and Windows (on Windows, the running `es.exe` is renamed to `es.exe.old` and deleted on the next run). If the binary's directory is not writable, re-run with `sudo` or reinstall with the install script into a writable `INSTALL_DIR`. A binary built with `make install` into a Go bin directory is not replaced: run `git pull && make install` in your checkout instead.

When a newer release exists, other commands print a short notice on stderr after their output, at most once a day per release:

```
A new version of es is available: v0.1.9 -> v0.1.10
Update with: es update
Release notes: https://github.com/piyush-gambhir/es-cli/releases/tag/v0.1.10
```

The notice only appears in an interactive terminal. It is never shown (and GitHub is not contacted) when stderr is not a terminal, `CI` is set, or with `--quiet`. Turn it off with `ES_NO_UPDATE_NOTIFIER=1` or `NO_UPDATE_NOTIFIER=1`.

## Quick Start

```bash
# Authenticate
es login

# Check cluster health
es cluster health

# List indices
es index list

# Get index details as JSON
es index get my-index -o json
```

## Authentication

```bash
# Interactive login (saves profile to ~/.config/es-cli/config.yaml)
es login

# Environment variables
export ES_URL=https://elasticsearch.example.com:9200
export ES_USERNAME=elastic
export ES_PASSWORD=changeme
```

### Auth Methods

**Basic auth** (username + password):

```bash
export ES_URL=https://elasticsearch.example.com:9200
export ES_USERNAME=elastic
export ES_PASSWORD=changeme
```

**API key** (id + secret):

```bash
export ES_URL=https://elasticsearch.example.com:9200
export ES_API_KEY_ID=my-key-id
export ES_API_KEY=my-api-key-secret
```

**Bearer token**:

```bash
export ES_URL=https://elasticsearch.example.com:9200
export ES_TOKEN=my-bearer-token
```

### Auth Priority

Configuration is resolved in this order (first match wins):

1. CLI flags (`--url`, `--username`, `--password`, `--api-key-id`, `--api-key`, `--token`)
2. Environment variables (`ES_URL`, `ES_USERNAME`, `ES_PASSWORD`, `ES_API_KEY_ID`, `ES_API_KEY`, `ES_TOKEN`)
3. Config file profile (`~/.config/es-cli/config.yaml`)

## TLS Configuration

```bash
# Use a custom CA certificate
es cluster health --ca-cert /path/to/ca.pem

# Skip TLS verification (not recommended for production)
es cluster health --insecure

# Or via environment variables
export ES_CA_CERT=/path/to/ca.pem
export ES_INSECURE=true
```

## Configuration

### Profiles

```bash
# Interactive login creates a profile
es login

# List profiles
es config list-profiles

# Switch profiles
es config use-profile prod

# Use a profile for a single command
es cluster health --profile staging
```

### Environment Variables

| Variable | Description |
|----------|-------------|
| `ES_URL` | Elasticsearch URL |
| `ES_USERNAME` | Username for basic auth |
| `ES_PASSWORD` | Password for basic auth |
| `ES_API_KEY_ID` | API key ID |
| `ES_API_KEY` | API key secret |
| `ES_TOKEN` | Bearer token |
| `ES_CA_CERT` | Path to CA certificate |
| `ES_INSECURE` | Skip TLS verification (`true`/`1`) |
| `ES_READ_ONLY` | Block write operations (`true`/`1`) |
| `ES_NO_INPUT` | Disable interactive prompts |
| `ES_QUIET` | Suppress informational output |
| `ES_VERBOSE` | Enable verbose HTTP logging |
| `ES_NO_UPDATE_NOTIFIER` | Turn off the new-release notice (any value; `NO_UPDATE_NOTIFIER` and `CI` also work) |
| `ES_NO_BUG_REPORTS` | Turn off `report-bug` and the recording of failed commands (`1`/`true`; `NO_BUG_REPORTS` also works) |

## Commands

| Group | Description | Aliases |
|-------|-------------|---------|
| `es cluster` | Cluster health, stats, settings, pending tasks, allocation | |
| `es index` | Manage indices, aliases, templates, component templates | `indices`, `idx` |
| `es search` | Query DSL, SQL, count, multi-search, field capabilities | `query` |
| `es document` | Get, index, delete, bulk, multi-get documents | `doc`, `docs` |
| `es node` | List nodes, info, stats, hot threads | `nodes` |
| `es shard` | View shard allocation and status | `shards` |
| `es ingest` | Manage ingest pipelines | `pipeline` |
| `es ilm` | Manage ILM policies | |
| `es config` | View/set configuration, manage profiles | |
| `es login` | Interactive authentication setup | |
| `es version` | Print CLI version | |
| `es update` | Self-update to the latest release (`--check` to only check) | |
| `es completion` | Generate shell completions | |
| `es commands resolve -- <args>` | Offline: what a command line would run and whether it writes (JSON) | |
| `es report-bug` | Report a CLI bug as a scrubbed GitHub issue | `bug`, `report` |

Every flag of every command: [es/references/commands.md](es/references/commands.md) (generated from `--help`).

## Output Formats

All list and get commands support three output formats:

```bash
es index list                  # table (default, human-readable)
es index list -o json          # JSON (machine-readable)
es index list -o yaml          # YAML
```

## Global Flags

These flags are available on every command:

| Flag | Description |
|------|-------------|
| `--output`, `-o` | Output format: `table`, `json`, `yaml` |
| `--profile` | Configuration profile to use |
| `--url` | Elasticsearch URL |
| `--username`, `-u` | Username for basic auth |
| `--password`, `-p` | Password for basic auth |
| `--api-key-id` | API key ID |
| `--api-key` | API key secret |
| `--token` | Bearer token |
| `--ca-cert` | Path to CA certificate for TLS |
| `--insecure`, `-k` | Skip TLS certificate verification |
| `--read-only` | Block write operations |
| `--no-input` | Disable interactive prompts |
| `--quiet`, `-q` | Suppress informational output |
| `--verbose`, `-v` | Enable verbose HTTP logging |

## Safety Features

### Read-only mode

Block all write operations to prevent accidental changes:

```bash
es index delete my-index --read-only    # blocked
export ES_READ_ONLY=true                # block all writes globally
```

### No-input mode

Disable all interactive prompts for CI/automation:

```bash
es --no-input index delete my-index --confirm
export ES_NO_INPUT=true
```

### Confirmation prompts

Destructive commands require confirmation:

```bash
es index delete my-index              # prompts for confirmation
es index delete my-index --confirm    # skips the prompt
```

### Idempotent operations

```bash
es index create my-index --if-not-exists     # no error if already exists
es index delete my-index --confirm --if-exists  # no error if not found
```

## For agents and scripts

- `-o json` / `-o yaml` on every list/get command; data on stdout, messages on stderr; errors as
  `{"error": ..., "status_code": N}` JSON under `-o json`, exit code 1.
- `--read-only` (or `ES_READ_ONLY=true`, or `read_only: true` in the profile) blocks every write before a request is sent.
- `--no-input` never prompts; destructive commands need `--confirm`.
- `es commands resolve -- <args>` says whether a command line would read or write, without running it.
- `es report-bug -t "what broke"` files a scrubbed, public GitHub issue (with the last failed command
  attached) so agents can report CLI bugs as they hit them. Preview with `--dry-run`; turn it off with
  `NO_BUG_REPORTS=1` (all CLIs) or `ES_NO_BUG_REPORTS=1`.
- Agent skill: [es/SKILL.md](es/SKILL.md). LLM manual: [docs/llms.txt](docs/llms.txt). Security: [SECURITY.md](SECURITY.md).

## File Input Format

Commands that accept `--file/-f` support:
- JSON files (`.json`)
- YAML files (`.yaml`, `.yml`)
- Stdin (use `-f -` and pipe input)

## Contributing

Contributions are welcome! See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

## License

MIT

## Compatibility and maintenance

See [build requirements and upstream API compatibility](docs/COMPATIBILITY.md) for the checked API baseline and dependency update workflow.
