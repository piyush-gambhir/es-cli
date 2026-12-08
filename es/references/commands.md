# es command reference

Generated from `es --help` by `cli-go/scripts/gen-commands.sh`; do not edit by hand.

## es

```text
A command-line interface for managing Elasticsearch clusters, indices, documents, and more.

Full command reference (for agents/LLMs): https://es-cli.pages.dev/llms.txt
Claude Code skill: https://github.com/piyush-gambhir/es-cli/blob/main/es/SKILL.md

Usage:
  es [command]

Available Commands:
  cluster     Manage the Elasticsearch cluster
  commands    Offline command discovery for agents
  completion  Generate shell completion scripts
  config      Manage CLI configuration
  document    Manage Elasticsearch documents
  help        Help about any command
  ilm         Manage Index Lifecycle Management policies
  index       Manage indices
  ingest      Manage ingest pipelines
  login       Interactively log in to an Elasticsearch cluster and save a profile
  node        Manage cluster nodes
  report-bug  Report a bug in this CLI to its maintainers (scrubbed GitHub issue)
  search      Search and query Elasticsearch
  shard       View shard information
  update      Update es to the latest release
  version     Print the version information

Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -h, --help[=true|false]        help for es
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es [command] --help" for more information about a command.
```

## es cluster

```text
View cluster health, stats, settings, pending tasks, and allocation information.

Usage:
  es cluster [command]

Available Commands:
  allocation-explain Explain shard allocation decisions
  health             Show cluster health status
  pending-tasks      Show pending cluster tasks
  settings           Show cluster settings
  stats              Show cluster statistics

Flags:
  -h, --help[=true|false]   help for cluster

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es cluster [command] --help" for more information about a command.
```

## es cluster allocation-explain

```text
Provide an explanation for why a shard is unassigned or cannot be allocated.

Without arguments, explains the first unassigned shard found.
Use --index, --shard, and --primary to explain a specific shard.

Examples:
  # Explain first unassigned shard
  es cluster allocation-explain

  # Explain a specific shard
  es cluster allocation-explain --index my-index --shard 0 --primary

  # Output as JSON
  es cluster allocation-explain -o json

Usage:
  es cluster allocation-explain [flags]

Flags:
  -h, --help[=true|false]      help for allocation-explain
      --index string           Index name
      --primary[=true|false]   Explain primary shard (default: replica)
      --shard int              Shard number

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es cluster health

```text
Display the current health status of the Elasticsearch cluster.

Shows the cluster name, status (green/yellow/red), number of nodes,
active shards, and other health indicators.

Examples:
  # Show cluster health
  es cluster health

  # Output as JSON
  es cluster health -o json

Usage:
  es cluster health [flags]

Flags:
  -h, --help[=true|false]   help for health

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es cluster pending-tasks

```text
Display the list of pending cluster-level changes that have not yet been executed.

Examples:
  # Show pending tasks
  es cluster pending-tasks

  # Output as JSON
  es cluster pending-tasks -o json

Usage:
  es cluster pending-tasks [flags]

Flags:
  -h, --help[=true|false]   help for pending-tasks

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es cluster settings

```text
Display the current cluster settings (persistent and transient).

By default, only explicitly configured settings are shown. Use --include-defaults
to also display the default values.

Examples:
  # Show cluster settings
  es cluster settings

  # Include default settings
  es cluster settings --include-defaults

  # Output as JSON
  es cluster settings -o json

Usage:
  es cluster settings [flags]

Flags:
  -h, --help[=true|false]               help for settings
      --include-defaults[=true|false]   Include default settings in the output

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es cluster stats

```text
Display detailed statistics about the Elasticsearch cluster.

Includes information about nodes, indices, shards, storage, and more.

Examples:
  # Show cluster stats
  es cluster stats

  # Output as JSON for parsing
  es cluster stats -o json

Usage:
  es cluster stats [flags]

Flags:
  -h, --help[=true|false]   help for stats

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es commands

```text
Offline command discovery for agents

Usage:
  es commands [command]

Available Commands:
  resolve     Show the command, effect and flags that arguments would run, without running them

Flags:
  -h, --help[=true|false]   help for commands

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es commands [command] --help" for more information about a command.
```

## es commands resolve

```text
Show the command, effect and flags that arguments would run, without running them

Usage:
  es commands resolve -- <arguments> [flags]

Examples:
  es commands resolve -- cluster health
  es commands resolve -- -o json index delete my-index --confirm

Flags:
  -h, --help[=true|false]   help for resolve

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es config

```text
View and modify the es CLI configuration file.

Usage:
  es config [command]

Available Commands:
  list-profiles List all configured profiles
  set           Set a configuration value
  use-profile   Switch to a different profile
  view          Display the current configuration

Flags:
  -h, --help[=true|false]   help for config

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es config [command] --help" for more information about a command.
```

## es config list-profiles

```text
List all configured profiles

Usage:
  es config list-profiles [flags]

Flags:
  -h, --help[=true|false]   help for list-profiles

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es config set

```text
Set a configuration value. Supported keys:
  defaults.output    - Default output format (table, json, yaml)
  current_profile    - Current profile name

Usage:
  es config set <key> <value> [flags]

Flags:
  -h, --help[=true|false]   help for set

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es config use-profile

```text
Switch to a different profile

Usage:
  es config use-profile <name> [flags]

Flags:
  -h, --help[=true|false]   help for use-profile

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es config view

```text
Display the current configuration

Usage:
  es config view [flags]

Flags:
  -h, --help[=true|false]   help for view

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es document

```text
Get, index, delete, bulk index, and multi-get documents.

Usage:
  es document [command]

Aliases:
  document, doc, docs

Available Commands:
  bulk        Bulk index documents
  delete      Delete a document by ID
  get         Get a document by ID
  index       Index (create or update) a document
  mget        Multi-get documents

Flags:
  -h, --help[=true|false]   help for document

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es document [command] --help" for more information about a command.
```

## es document bulk

```text
Bulk index documents using NDJSON format.

The file must be in NDJSON (newline-delimited JSON) format with alternating
action and source lines.

Examples:
  # Bulk index from file
  es document bulk -f bulk.ndjson

  # Bulk index into a specific index
  es document bulk -f bulk.ndjson --index my-index

  # Bulk index from stdin
  cat bulk.ndjson | es doc bulk -f -

Usage:
  es document bulk [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for bulk
      --index string        Default index for bulk operations

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es document delete

```text
Delete a single document from an index by its ID.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete a document (with confirmation prompt)
  es document delete my-index abc123

  # Delete without confirmation
  es document delete my-index abc123 --confirm

  # Ignore if document does not exist
  es document delete my-index abc123 --confirm --if-exists

Usage:
  es document delete <index> <id> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es document get

```text
Retrieve a single document from an index by its ID.

Examples:
  # Get a document
  es document get my-index abc123

  # Output as JSON
  es doc get my-index abc123 -o json

Usage:
  es document get <index> <id> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es document index

```text
Index a document into an Elasticsearch index.

If --id is provided, the document is indexed with that ID (PUT).
Otherwise, an ID is auto-generated (POST).

Examples:
  # Index a document with auto-generated ID
  es document index my-index -f doc.json

  # Index a document with a specific ID
  es document index my-index -f doc.json --id abc123

  # Index from stdin
  echo '{"name":"test"}' | es doc index my-index -f -

Usage:
  es document index <index> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for index
      --id string           Document ID (auto-generated if not set)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es document mget

```text
Retrieve multiple documents in a single request.

Provide the document IDs body via a JSON/YAML file with -f.

Examples:
  # Multi-get from file
  es document mget my-index -f ids.json

  # Multi-get from stdin
  echo '{"ids":["1","2","3"]}' | es doc mget my-index -f -

Usage:
  es document mget <index> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for mget

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ilm

```text
List, get, create, delete, and explain ILM policies.

Usage:
  es ilm [command]

Available Commands:
  create      Create an ILM policy
  delete      Delete an ILM policy
  explain     Explain ILM status for an index
  get         Get an ILM policy
  list        List ILM policies

Flags:
  -h, --help[=true|false]   help for ilm

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es ilm [command] --help" for more information about a command.
```

## es ilm create

```text
Create a new ILM policy from a JSON/YAML definition file.

Examples:
  # Create an ILM policy
  es ilm create my-policy -f policy.json

  # Create only if it doesn't exist
  es ilm create my-policy -f policy.json --if-not-exists

Usage:
  es ilm create <name> [flags]

Flags:
  -f, --file string                  Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]            help for create
      --if-not-exists[=true|false]   Skip creation if the resource already exists (prints a notice on stderr)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ilm delete

```text
Delete an ILM policy by name.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete a policy (with confirmation prompt)
  es ilm delete my-policy

  # Delete without confirmation
  es ilm delete my-policy --confirm

  # Ignore if policy does not exist
  es ilm delete my-policy --confirm --if-exists

Usage:
  es ilm delete <name> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ilm explain

```text
Show the current ILM lifecycle status for an index.

Examples:
  # Explain ILM for an index
  es ilm explain my-index

  # Output as JSON
  es ilm explain my-index -o json

Usage:
  es ilm explain <index> [flags]

Flags:
  -h, --help[=true|false]   help for explain

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ilm get

```text
Get the definition of an ILM policy by name.

Examples:
  # Get an ILM policy
  es ilm get my-policy

  # Output as JSON
  es ilm get my-policy -o json

Usage:
  es ilm get <policy> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ilm list

```text
List all Index Lifecycle Management policies.

Examples:
  # List all ILM policies
  es ilm list

  # Output as JSON
  es ilm list -o json

Usage:
  es ilm list [flags]

Flags:
  -h, --help[=true|false]   help for list

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index

```text
Create, delete, open, close, and manage Elasticsearch indices, aliases, and templates.

Usage:
  es index [command]

Aliases:
  index, indices, idx

Available Commands:
  alias              Manage index aliases
  close              Close an index
  component-template Manage component templates
  create             Create an index
  delete             Delete an index
  get                Get index details
  list               List indices
  mappings           Get or update index mappings
  open               Open a closed index
  reindex            Reindex documents from one index to another
  rollover           Rollover an index alias
  settings           Get or update index settings
  stats              Get index statistics
  template           Manage index templates

Flags:
  -h, --help[=true|false]   help for index

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es index [command] --help" for more information about a command.
```

## es index alias

```text
Create, delete, and list index aliases.

Usage:
  es index alias [command]

Aliases:
  alias, aliases

Available Commands:
  create      Create an alias
  delete      Delete an alias
  list        List aliases

Flags:
  -h, --help[=true|false]   help for alias

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es index alias [command] --help" for more information about a command.
```

## es index alias create

```text
Create an alias for an Elasticsearch index.

Examples:
  # Create an alias
  es index alias create my-index my-alias

Usage:
  es index alias create <index> <alias> [flags]

Flags:
  -h, --help[=true|false]   help for create

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index alias delete

```text
Remove an alias from an Elasticsearch index.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete an alias (interactive confirmation)
  es index alias delete my-index my-alias

  # Delete without confirmation
  es index alias delete my-index my-alias --confirm

Usage:
  es index alias delete <index> <alias> [flags]

Flags:
      --confirm[=true|false]   Skip confirmation prompt
  -h, --help[=true|false]      help for delete

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index alias list

```text
List all index aliases in the cluster.

Optionally filter by index name.

Examples:
  # List all aliases
  es index alias list

  # Filter by index
  es index alias list --index my-index

  # Output as JSON
  es index alias list -o json

Usage:
  es index alias list [flags]

Aliases:
  list, ls

Flags:
  -h, --help[=true|false]   help for list
      --index string        Filter aliases by index name

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index close

```text
Close an Elasticsearch index, blocking read and write operations.

A closed index consumes minimal cluster resources. Use "es index open" to reopen it.

Examples:
  # Close an index
  es index close my-index

Usage:
  es index close <index> [flags]

Flags:
  -h, --help[=true|false]   help for close

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index component-template

```text
Create, delete, and list component templates.

Usage:
  es index component-template [command]

Aliases:
  component-template, ctmpl

Available Commands:
  create      Create a component template
  delete      Delete a component template
  get         Get a component template
  list        List component templates

Flags:
  -h, --help[=true|false]   help for component-template

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es index component-template [command] --help" for more information about a command.
```

## es index component-template create

```text
Create or update a component template from a JSON/YAML file.

Examples:
  # Create a component template from a file
  es index component-template create my-component -f component.json

  # Create from stdin
  cat component.json | es index component-template create my-component -f -

Usage:
  es index component-template create <name> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for create

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index component-template delete

```text
Delete a component template.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete a component template (interactive confirmation)
  es index component-template delete my-component

  # Delete without confirmation
  es index component-template delete my-component --confirm

  # Delete only if it exists
  es index component-template delete my-component --confirm --if-exists

Usage:
  es index component-template delete <name> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index component-template get

```text
Display the full definition of a component template.

Examples:
  # Get a component template
  es index component-template get my-component

  # Output as JSON
  es index component-template get my-component -o json

Usage:
  es index component-template get <name> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index component-template list

```text
List all component templates in the cluster.

Returns the full JSON response as component templates have a complex structure.

Examples:
  # List all component templates
  es index component-template list

  # Output as JSON
  es index component-template list -o json

Usage:
  es index component-template list [flags]

Aliases:
  list, ls

Flags:
  -h, --help[=true|false]   help for list

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index create

```text
Create a new Elasticsearch index.

Optionally provide settings and mappings via a JSON/YAML file.

Examples:
  # Create an index with default settings
  es index create my-index

  # Create an index with settings from a file
  es index create my-index -f settings.json

  # Create only if it does not already exist
  es index create my-index --if-not-exists

Usage:
  es index create <index> [flags]

Flags:
  -f, --file string                  Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]            help for create
      --if-not-exists[=true|false]   Skip creation if the resource already exists (prints a notice on stderr)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index delete

```text
Delete an Elasticsearch index.

This is a destructive operation that permanently removes the index and all its data.
Requires confirmation unless --confirm is provided.

Examples:
  # Delete an index (interactive confirmation)
  es index delete my-index

  # Delete without confirmation
  es index delete my-index --confirm

  # Delete only if it exists
  es index delete my-index --confirm --if-exists

Usage:
  es index delete <index> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index get

```text
Display the full definition of an index including settings, mappings, and aliases.

Examples:
  # Get index details
  es index get my-index

  # Output as JSON
  es index get my-index -o json

Usage:
  es index get <index> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index list

```text
List all indices in the cluster.

Shows index name, health, status, UUID, primary/replica counts, document count,
and store size. Use flags to filter by pattern, health, or status.

Examples:
  # List all indices
  es index list

  # Filter by pattern
  es index list --pattern "my-index-*"

  # Filter by health
  es index list --health yellow

  # Filter by status
  es index list --status open

  # Output as JSON
  es index list -o json

Usage:
  es index list [flags]

Aliases:
  list, ls

Flags:
      --health string       Filter by health: green, yellow, red
  -h, --help[=true|false]   help for list
      --pattern string      Index name pattern (supports wildcards)
      --status string       Filter by status: open, close

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index mappings

```text
Display or update mappings for an Elasticsearch index.

Without -f, displays the current mappings. With -f, updates the mappings from a JSON/YAML file.

Examples:
  # Get index mappings
  es index mappings my-index

  # Update mappings from a file
  es index mappings my-index -f mappings.json

  # Update mappings from stdin
  cat mappings.json | es index mappings my-index -f -

Usage:
  es index mappings <index> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for mappings

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index open

```text
Open a previously closed Elasticsearch index, making it available for read and write operations.

Examples:
  # Open an index
  es index open my-index

Usage:
  es index open <index> [flags]

Flags:
  -h, --help[=true|false]   help for open

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index reindex

```text
Copy documents from a source index to a destination index.

Requires a reindex body provided via -f with source and dest configuration.

Examples:
  # Reindex from a file
  es index reindex -f reindex.json

  # Reindex from stdin
  cat reindex.json | es index reindex -f -

Usage:
  es index reindex [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for reindex

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index rollover

```text
Rollover an index alias to a new index based on conditions.

Optionally provide rollover conditions via a JSON/YAML file with -f.

Examples:
  # Rollover unconditionally
  es index rollover my-alias

  # Rollover with conditions from a file
  es index rollover my-alias -f conditions.json

Usage:
  es index rollover <alias> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for rollover

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index settings

```text
Display or update settings for an Elasticsearch index.

Without --set, displays the current settings. With --set, updates the specified settings.

Examples:
  # Get index settings
  es index settings my-index

  # Update a setting
  es index settings my-index --set number_of_replicas=2

  # Update multiple settings
  es index settings my-index --set number_of_replicas=2 --set refresh_interval=30s

Usage:
  es index settings <index> [flags]

Flags:
  -h, --help[=true|false]   help for settings
      --set stringArray     Set a setting as key=value (repeatable)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index stats

```text
Display statistics for an Elasticsearch index.

Includes document counts, store size, indexing rates, search rates, and more.

Examples:
  # Get index stats
  es index stats my-index

  # Output as JSON
  es index stats my-index -o json

Usage:
  es index stats <index> [flags]

Flags:
  -h, --help[=true|false]   help for stats

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index template

```text
Create, delete, and list index templates.

Usage:
  es index template [command]

Aliases:
  template, templates, tmpl

Available Commands:
  create      Create an index template
  delete      Delete an index template
  get         Get an index template
  list        List index templates

Flags:
  -h, --help[=true|false]   help for template

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es index template [command] --help" for more information about a command.
```

## es index template create

```text
Create or update an index template from a JSON/YAML file.

Examples:
  # Create a template from a file
  es index template create my-template -f template.json

  # Create from stdin
  cat template.json | es index template create my-template -f -

Usage:
  es index template create <name> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for create

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index template delete

```text
Delete an index template.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete a template (interactive confirmation)
  es index template delete my-template

  # Delete without confirmation
  es index template delete my-template --confirm

  # Delete only if it exists
  es index template delete my-template --confirm --if-exists

Usage:
  es index template delete <name> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index template get

```text
Display the full definition of an index template.

Examples:
  # Get a template
  es index template get my-template

  # Output as JSON
  es index template get my-template -o json

Usage:
  es index template get <name> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es index template list

```text
List all index templates in the cluster.

Shows template name, index patterns, order, and version.

Examples:
  # List all templates
  es index template list

  # Output as JSON
  es index template list -o json

Usage:
  es index template list [flags]

Aliases:
  list, ls

Flags:
  -h, --help[=true|false]   help for list

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ingest

```text
List, get, create, delete, and simulate ingest pipelines.

Usage:
  es ingest [command]

Aliases:
  ingest, pipeline

Available Commands:
  create      Create an ingest pipeline
  delete      Delete an ingest pipeline
  get         Get an ingest pipeline
  list        List ingest pipelines
  simulate    Simulate an ingest pipeline

Flags:
  -h, --help[=true|false]   help for ingest

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es ingest [command] --help" for more information about a command.
```

## es ingest create

```text
Create a new ingest pipeline from a JSON/YAML definition file.

Examples:
  # Create a pipeline
  es ingest create my-pipeline -f pipeline.json

  # Create only if it doesn't exist
  es ingest create my-pipeline -f pipeline.json --if-not-exists

Usage:
  es ingest create <name> [flags]

Flags:
  -f, --file string                  Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]            help for create
      --if-not-exists[=true|false]   Skip creation if the resource already exists (prints a notice on stderr)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ingest delete

```text
Delete an ingest pipeline by name.

Requires confirmation unless --confirm is provided.

Examples:
  # Delete a pipeline (with confirmation prompt)
  es ingest delete my-pipeline

  # Delete without confirmation
  es ingest delete my-pipeline --confirm

  # Ignore if pipeline does not exist
  es ingest delete my-pipeline --confirm --if-exists

Usage:
  es ingest delete <name> [flags]

Flags:
      --confirm[=true|false]     Skip confirmation prompt
  -h, --help[=true|false]        help for delete
      --if-exists[=true|false]   Succeed silently if resource does not exist (404)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ingest get

```text
Get the definition of an ingest pipeline by name.

Examples:
  # Get a pipeline
  es ingest get my-pipeline

  # Output as JSON
  es ingest get my-pipeline -o json

Usage:
  es ingest get <name> [flags]

Flags:
  -h, --help[=true|false]   help for get

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ingest list

```text
List all ingest pipelines in the cluster.

Examples:
  # List all pipelines
  es ingest list

  # Output as JSON
  es ingest list -o json

Usage:
  es ingest list [flags]

Flags:
  -h, --help[=true|false]   help for list

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es ingest simulate

```text
Simulate an ingest pipeline with sample documents.

Provide the documents body via a JSON/YAML file with -f.

Examples:
  # Simulate a pipeline
  es ingest simulate my-pipeline -f docs.json

  # Simulate from stdin
  echo '{"docs":[{"_source":{"message":"test"}}]}' | es ingest simulate my-pipeline -f -

Usage:
  es ingest simulate <name> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for simulate

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es login

```text
Interactively configure and test a connection to an Elasticsearch cluster.

Prompts for the cluster URL, authentication method (basic, api-key, or bearer),
credentials, and TLS settings. Tests the connection, then saves the configuration
as a named profile.

Examples:
  # Start interactive login
  es login

Usage:
  es login [flags]

Flags:
  -h, --help[=true|false]   help for login

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es node

```text
View node information, statistics, and hot threads.

Usage:
  es node [command]

Aliases:
  node, nodes

Available Commands:
  hot-threads Show hot threads on nodes
  info        Show detailed node information
  list        List cluster nodes
  stats       Show node statistics

Flags:
  -h, --help[=true|false]   help for node

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es node [command] --help" for more information about a command.
```

## es node hot-threads

```text
Display the current hot threads on one or all nodes.

Hot threads are threads that are consuming significant CPU time. This output
is always plain text, regardless of the --output flag.

Examples:
  # Show hot threads for all nodes
  es node hot-threads

  # Show hot threads for a specific node
  es node hot-threads node-1

Usage:
  es node hot-threads [node-id] [flags]

Flags:
  -h, --help[=true|false]   help for hot-threads

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es node info

```text
Display detailed information about a specific node.

Examples:
  # Show node info by node ID or name
  es node info node-1

  # Output as JSON
  es node info node-1 -o json

Usage:
  es node info <node-id> [flags]

Flags:
  -h, --help[=true|false]   help for info

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es node list

```text
List all nodes in the Elasticsearch cluster.

Shows IP address, heap/RAM usage, CPU, load averages, roles, and master status.

Examples:
  # List all nodes
  es node list

  # Output as JSON
  es node list -o json

Usage:
  es node list [flags]

Aliases:
  list, ls

Flags:
  -h, --help[=true|false]   help for list

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es node stats

```text
Display statistics for one or all nodes.

Available metrics: indices, os, process, jvm, thread_pool, fs, transport, http, breaker.

Examples:
  # Show stats for all nodes
  es node stats

  # Show stats for a specific node
  es node stats node-1

  # Show only JVM stats
  es node stats --metric jvm

  # Output as JSON
  es node stats -o json

Usage:
  es node stats [node-id] [flags]

Flags:
  -h, --help[=true|false]   help for stats
      --metric string       Specific metric to retrieve (e.g., jvm, os, indices)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es report-bug

```text
Report a bug in this CLI as a GitHub issue on piyush-gambhir/es-cli.

Use it when the CLI itself misbehaves: a crash, wrong or missing output, a
confusing error, a flag that does not work, or a missing feature you needed.
Not for login problems, typos, permission errors or Elasticsearch cluster errors.

The last failed es command (if it failed in the last 15 minutes) is
attached automatically. Everything is scrubbed before it leaves your machine:
the command keeps only its words and flag names, and tokens, emails, URLs,
hosts, IPs, ids, bracketed names and quoted text are removed from the error
and from your title and description, as are the values you typed if the
cluster echoes them back. The report includes the CLI version, OS and auth
method, never your cluster URL, account or index names.

Reports are public. To turn reporting off, set NO_BUG_REPORTS=1 (every CLI by
this author) or ES_NO_BUG_REPORTS=1 (this one): nothing is recorded and
report-bug refuses to file.

Filed with the GitHub CLI (gh) when it is installed and signed in; an open
report with the same title gets a comment instead of a duplicate. Without gh,
a prefilled link to open the issue is printed. At most 5 reports a day.

Needs no login and works under --read-only.

Usage:
  es report-bug [flags]

Aliases:
  report-bug, bug, report

Examples:
  es report-bug -t "search query ignores --size" -d "Ran search query with --size 5; got 10 hits"
  es report-bug -t "crash on index list --health" --dry-run

Flags:
  -d, --description string     What you ran, what you expected, what happened instead
      --dry-run[=true|false]   Show the report without filing it
  -h, --help[=true|false]      help for report-bug
      --last[=true|false]      Attach the last failed command even if it is older than 15 minutes
      --no-last[=true|false]   Do not attach the last failed command
  -t, --title string           One line: what broke (required)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es search

```text
Run search queries, SQL queries, count documents, multi-search, and field capabilities.

Usage:
  es search [command]

Aliases:
  search, query

Available Commands:
  count       Count documents in an index
  field-caps  Show field capabilities
  msearch     Execute a multi-search request
  query       Run a Query DSL search
  sql         Run an SQL query

Flags:
  -h, --help[=true|false]   help for search

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es search [command] --help" for more information about a command.
```

## es search count

```text
Count the number of documents matching a query in an index.

Optionally provide a query body via -f to count matching documents.

Examples:
  # Count all documents
  es search count my-index

  # Count with a query filter
  es search count my-index -f query.json

Usage:
  es search count <index> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for count

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es search field-caps

```text
Display field capabilities for the given index.

Use --fields to specify which fields to return capabilities for.

Examples:
  # Get capabilities for all fields
  es search field-caps my-index --fields "*"

  # Get capabilities for specific fields
  es search field-caps my-index --fields "timestamp,message,level"

Usage:
  es search field-caps <index> [flags]

Flags:
      --fields string       Comma-separated list of fields
  -h, --help[=true|false]   help for field-caps

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es search msearch

```text
Execute multiple search requests in a single API call using NDJSON format.

The file must contain alternating header and body lines in NDJSON format.

Examples:
  # Multi-search from file
  es search msearch -f requests.ndjson

  # Multi-search from stdin
  cat requests.ndjson | es search msearch -f -

Usage:
  es search msearch [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for msearch

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es search query

```text
Execute a Query DSL search against an Elasticsearch index.

Provide the query body via a JSON/YAML file with -f. Additional parameters
like --size, --from, and --sort are merged into the request body.

Examples:
  # Search with a query file
  es search query my-index -f query.json

  # Search with size and from
  es search query my-index -f query.json --size 20 --from 40

  # Search with sorting
  es search query my-index -f query.json --sort timestamp:desc

Usage:
  es search query <index> [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
      --from int            Starting document offset
  -h, --help[=true|false]   help for query
      --size int            Number of hits to return (default 10)
      --sort string         Sort expression (e.g. timestamp:desc)

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es search sql

```text
Execute an SQL query against Elasticsearch.

Provide the SQL query inline with --query or from a file with -f.

Examples:
  # Inline SQL query
  es search sql --query "SELECT * FROM my-index LIMIT 10"

  # SQL query from file
  es search sql -f query.sql

Usage:
  es search sql [flags]

Flags:
  -f, --file string         Path to JSON or YAML file (use - for stdin)
  -h, --help[=true|false]   help for sql
      --query string        Inline SQL query string

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es shard

```text
View shard allocation and status information.

Usage:
  es shard [command]

Aliases:
  shard, shards

Available Commands:
  list        List shards

Flags:
  -h, --help[=true|false]   help for shard

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging

Use "es shard [command] --help" for more information about a command.
```

## es shard list

```text
List all shards in the cluster, optionally filtered by index.

Shows index, shard number, primary/replica status, state, document count,
store size, IP, and node name.

Examples:
  # List all shards
  es shard list

  # Filter by index
  es shard list --index my-index

  # Output as JSON
  es shard list -o json

Usage:
  es shard list [flags]

Aliases:
  list, ls

Flags:
  -h, --help[=true|false]   help for list
      --index string        Filter shards by index name

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es update

```text
Check for and install the latest es release from GitHub Releases.

es update downloads the release archive for this OS and architecture, verifies
its SHA-256 checksum against the release's checksums.txt, and replaces the
running binary. It works on macOS, Linux, and Windows. If the binary's
directory is not writable, it fails and leaves the current binary in place:
re-run with sudo, or reinstall with the install script into a writable directory.
A binary built from source into a Go bin directory is not replaced; es update
prints the command to rebuild it instead.

When stdin is a terminal, es update asks before installing. --yes skips the
prompt; under --no-input, or without a terminal, --yes is required.
--read-only blocks installing; --check is always allowed.

Other commands print a short notice on stderr, at most once a day per release,
when a newer release exists. The notice is only shown in an interactive
terminal and never in CI. Turn it off with ES_NO_UPDATE_NOTIFIER=1 or
NO_UPDATE_NOTIFIER=1.

Examples:
  es update                 # ask, then install the latest release
  es update --yes           # install without asking
  es update --check         # report current and latest versions
  es update --check -o json # same, as JSON

Usage:
  es update [flags]

Flags:
      --check[=true|false]   Only report whether an update is available; do not install
  -h, --help[=true|false]    help for update
  -y, --yes[=true|false]     Install without asking for confirmation

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

## es version

```text
Print the es-cli version, commit hash, and build date.

When an earlier update check cached the latest release, also print it and
whether an update is available. version itself never contacts GitHub; run
es update --check for a fresh answer.

Examples:
  es version

Usage:
  es version [flags]

Flags:
  -h, --help[=true|false]   help for version

Global Flags:
      --api-key string           API key secret
      --api-key-id string        API key ID
      --ca-cert string           Path to CA certificate for TLS
  -k, --insecure[=true|false]    Skip TLS certificate verification
      --no-input[=true|false]    Disable all interactive prompts (for CI/agent use)
  -o, --output string            Output format: table, json, yaml
  -p, --password string          Password for basic auth
      --profile string           Configuration profile to use
  -q, --quiet[=true|false]       Suppress informational output
      --read-only[=true|false]   Block write operations (safety mode for agents)
      --token string             Bearer token
      --url string               Elasticsearch URL
  -u, --username string          Username for basic auth
  -v, --verbose[=true|false]     Enable verbose HTTP logging
```

