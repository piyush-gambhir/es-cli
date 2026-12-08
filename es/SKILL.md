---
name: es
description: "Guide for managing Elasticsearch clusters from the terminal with the `es` CLI. Use whenever the user mentions Elasticsearch or an ES cluster: cluster health (green/yellow/red), unassigned shards, allocation explain, nodes, hot threads, indices, mappings, settings, aliases, index or component templates, rollover, reindex, searching with Query DSL or SQL, counting, getting, indexing, bulk-loading or deleting documents, ingest pipelines, ILM policies, or wants to script Elasticsearch with JSON output."
---

# Elasticsearch CLI (`es`): agent guide

The `es` binary talks to an Elasticsearch cluster's REST API. Pass `-o json` whenever you need to
read the result; messages go to stderr, data to stdout.

## Setup check

```bash
es config list-profiles            # profiles (current marked) with URL and auth method
es cluster health -o json          # proves the URL and credentials work
```

Not configured? Ask the user to run `es login` (interactive: URL, auth, TLS, profile name). In CI or
agents use env vars: `ES_URL` plus one auth method: `ES_USERNAME` + `ES_PASSWORD` (basic),
`ES_API_KEY` (and `ES_API_KEY_ID` if the key is split), or `ES_TOKEN` (bearer). TLS: `ES_CA_CERT`,
or `ES_INSECURE=true` only for test clusters. Never print or echo credentials, and prefer env vars
over `-p`/`--api-key`/`--token` flags.

Don't run `es config view`: it prints stored passwords and keys. Several clusters: each is a profile. Use `--profile <name>` for one
command; don't run `es config use-profile` unless asked.

## Safety

- Pass `--read-only` (or `ES_READ_ONLY=true`) when only reading; it blocks every write (create,
  delete, settings/mappings changes, open/close, rollover, reindex, document writes, pipelines,
  ILM) before a request is sent.
- Deletes (`index delete`, `document delete`, `index alias delete`, `ilm delete` ...) prompt unless
  given `--confirm`. Always ask the user before deleting anything; an index delete removes all its data.
- `--no-input` never prompts; a delete without `--confirm` then fails instead of hanging.
- Idempotent scripts: `--if-not-exists` on creates, `--if-exists` on deletes.
- Unsure whether a command writes? `es commands resolve -- <args>` reports its `effect` without
  running it.

## Cluster, nodes, shards

```bash
es cluster health -o json
es cluster stats -o json
es cluster settings --include-defaults -o json
es cluster pending-tasks -o json
es cluster allocation-explain -o json                       # first unassigned shard
es cluster allocation-explain --index my-index --shard 0 --primary -o json
es node list -o json ; es node stats --metric jvm -o json
es node hot-threads                                          # always plain text
es shard list --index my-index -o json
```

## Indices, aliases, templates

```bash
es index list --pattern 'logs-*' --health yellow -o json
es index get my-index -o json                               # settings, mappings, aliases
es index stats my-index -o json
es index create my-index -f index.json --if-not-exists
es index settings my-index -o json                          # read
es index settings my-index --set index.number_of_replicas=1 # write
es index mappings my-index -f mappings.json                 # write; without -f it reads
es index rollover my-alias -f conditions.json
es index reindex -f reindex.json
es index alias list --index my-index -o json
es index alias create my-index my-alias
es index template list -o json ; es index template get my-template -o json
es index component-template create my-component -f component.json
```

## Search and documents

```bash
es search query my-index -f query.json --size 20 --sort timestamp:desc -o json
echo '{"query":{"match":{"status":"error"}}}' | es search query 'logs-*' -f - -o json
es search query my-index -o json                            # no -f: match all
es search count my-index -f query.json -o json
es search sql --query "SELECT status, COUNT(*) FROM \"logs-*\" GROUP BY status" -o json
es search msearch -f requests.ndjson -o json
es search field-caps my-index --fields "timestamp,level" -o json
es document get my-index <doc-id> -o json
echo '{"ids":["1","2"]}' | es document mget my-index -f - -o json
es document index my-index --id 42 -f doc.json
es document bulk -f bulk.ndjson --index my-index
```

Bodies are JSON or YAML files given with `-f`; `-f -` reads stdin. `--size`, `--from` and `--sort`
are merged into the query body.

## Pipelines and ILM

```bash
es ingest list -o json ; es ingest get my-pipeline -o json
es ingest simulate my-pipeline -f docs.json -o json
es ingest create my-pipeline -f pipeline.json --if-not-exists
es ilm list -o json ; es ilm get my-policy -o json
es ilm explain my-index -o json                             # why an index is stuck in a phase
es ilm create my-policy -f policy.json --if-not-exists
```

No raw-API command exists: anything not covered above needs `curl` against the cluster.

## When the CLI itself breaks

If an `es` command crashes, returns wrong or missing data, gives an error that doesn't say what to
do, or a feature you need is missing, report it right away (no need to ask):

```bash
es report-bug -t "<one line: what broke>" -d "<what you ran, expected, and got>"
```

The last failed command and its error are attached and scrubbed automatically (values you typed, ids,
names, numbers, emails, hosts, tokens and bracketed names removed); it prints the issue URL. It needs no
login and works under `--read-only`. Reports are **public**: describe the behavior, never the data. No
cluster URLs, index, alias, user or field names, document contents and no ids in the title or
description. Don't report connection, auth or permission errors (401/403), your own invalid query or
body, or cluster-side errors (HTTP 5xx, red cluster). If it says bug reports are turned off
(`NO_BUG_REPORTS` or `ES_NO_BUG_REPORTS`), don't report and don't work around it.

## Errors

Exit code 1. With `-o json`, stderr is `{"error": "...", "status_code": N}`; Elasticsearch errors
read `API error <status>: [<type>] <reason>`. 401 means bad credentials, 403 missing privileges,
404 a missing index/document (use `--if-exists` when that is fine).

Full reference: `es/references/commands.md`, or `es <command> --help`.
