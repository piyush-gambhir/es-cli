import { Activity, HardDrive, TriangleAlert } from 'lucide-react';
import { site } from './site';

/** The words on the home page. */
export const home = {
  heading: 'Search your cluster from the shell',
  intro:
    'Check health, find errors and look after indices in Elasticsearch yourself, or hand the work to your coding agent.',
  /** Tabs of the demo, in the order of the sessions in demo.json. */
  examples: [
    { title: 'Health', icon: Activity },
    { title: 'Errors', icon: TriangleAlert },
    { title: 'Storage', icon: HardDrive },
  ],
  /** The social card's description. */
  lede:
    'Your agent can search your data, check on the cluster and look after indices, without piecing together curl requests.',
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
  agent: {
    service: 'Elasticsearch',
    skillPath: 'es/SKILL.md',
    skillCommand: 'npx skills add piyush-gambhir/es-cli@es',
    loginCommand: 'es login',
    checkCommand: 'es cluster health -o json',
    resolveCommand: 'es commands resolve -- index delete orders-2025',
    envPrefix: 'ES',
    reads: ['cluster health', 'index list'],
    writes: ['document delete', 'index delete'],
  },
  cards: {
    title: 'Every card is one command',
    body: 'Pick one to copy the command behind it.',
  },
  coversIntro: 'From a quick search to running the cluster.',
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
  signIn: {
    title: 'Sign in',
    body: 'Enter your cluster address, then a username and password, an API key or a bearer token.',
    command: 'es login',
  },
};
