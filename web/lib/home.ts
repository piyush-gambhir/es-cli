import { site } from './site';

/** The words on the home page. */
export const home = {
  lede:
    'Search your data, check on your cluster and look after your indices without writing curl requests.',
  platforms: 'For macOS and Linux.',
  installNote: 'This gets the latest release and puts it on your machine.',
  structuredDescription: site.description,
  keywords: [
    'coding agent',
    'AI agent CLI',
    'agent harness',
    'MCP-free shell integration',
    'terminal automation',
    'es-cli automation',
  ],
  coversIntro: 'Daily searches through to running the cluster.',
  areas: [
    {
      title: 'Search and documents',
      body: 'Run Query DSL, SQL and counts. Read, write, delete and bulk-load documents.',
      href: '/docs/commands/documents-search',
    },
    {
      title: 'Indices and templates',
      body: 'Create and inspect indices, aliases, templates and mappings, and reindex data.',
      href: '/docs/commands/indices-templates',
    },
    {
      title: 'Cluster health',
      body: 'See health, pending tasks, nodes and shards, and why a shard isn’t assigned.',
      href: '/docs/commands/cluster-monitoring',
    },
    {
      title: 'Pipelines and lifecycle',
      body: 'Test ingest pipelines before using them, and see where an index is in its lifecycle.',
      href: '/docs/commands/ingest-ilm',
    },
    {
      title: 'Accounts',
      body: 'Connect with a password, API key or bearer token, and use your own CA certificate.',
      href: '/docs/authentication',
    },
  ],
  steps: [
    {
      title: 'Connect',
      body: 'Enter your cluster address and credentials.',
      command: 'es login',
    },
    {
      title: 'Try it',
      body: 'Check that the cluster is healthy.',
      command: 'es cluster health',
    },
  ],
};
