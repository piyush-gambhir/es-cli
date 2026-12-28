export const siteMetadataDescription =
  'Independent, unofficial Elasticsearch CLI for any coding agent or shell harness to manage clusters, indices, and searches with JSON/YAML and safe automation.';
const socialDescription =
  'Agent-ready, harness-agnostic Elasticsearch CLI for terminal automation, with JSON/YAML output, read-only safety, and no-input flags.';

export const site = {
  name: 'ES CLI',
  binary: 'es',
  logo: 'es',
  repo: 'piyush-gambhir/es-cli',
  tagline: 'Give your agent Elasticsearch',
  description:
    'ES CLI is an independent, unofficial open-source CLI for Elasticsearch clusters. Inspect health, manage indices and documents, run searches, and operate pipelines and ILM policies from a fast, scriptable tool built for coding agents first.',
  accent: 'oklch(0.75 0.12 185)',
  accentHex: '#36c6b8',
  /** The one bright colour that plays against the accent. It must carry dark text. */
  highlight: 'oklch(0.84 0.13 350)',
  installCommand:
    'curl -sSfL https://raw.githubusercontent.com/piyush-gambhir/es-cli/main/install.sh | sh',
  /** Page, link preview and post descriptions for the home page. */
  metadata: {
    description: siteMetadataDescription,
    openGraph: socialDescription,
    twitter: socialDescription,
  },
};
