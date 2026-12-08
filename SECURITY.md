# Security policy

Report vulnerabilities privately through GitHub's "Report a vulnerability"
([Security tab](https://github.com/piyush-gambhir/es-cli/security/advisories/new)) rather than a
public issue. You'll get a reply within a week.

## How the CLI handles credentials

- Profiles live in `~/.config/es-cli/config.yaml` (`$XDG_CONFIG_HOME/es-cli/` when set), mode `0600`
  in a `0700` directory, written atomically under a file lock.
- A profile stores its credential (basic-auth password, API key, or bearer token) in plain text in that
  file. To keep it off disk, set `ES_PASSWORD`, `ES_API_KEY` or `ES_TOKEN` in the environment instead of
  saving it with `es login`; prefer env vars over the `--password`/`--api-key`/`--token` flags, which
  end up in shell history.
- `es config view` prints the config file as is, credentials included (`es commands resolve` marks it
  `secret_output`). `es config list-profiles` shows only names, URLs and auth methods.
- `--verbose` redacts the `Authorization` header.
- TLS is verified against the system roots or `--ca-cert`/`ES_CA_CERT`. `--insecure`/`ES_INSECURE`
  turns verification off; use it only for test clusters.
- `es update` verifies the SHA-256 checksum of the downloaded release before installing it.
- `es report-bug` files only the command's words and flag names (every value is replaced) and removes
  the typed values, tokens, emails, URLs, hosts, IPs, ids, names, quoted text and bracketed index/user
  names from error text before filing. Reports are public GitHub issues. `NO_BUG_REPORTS=1` or
  `ES_NO_BUG_REPORTS=1` turns reporting off: nothing is recorded and nothing is filed.
