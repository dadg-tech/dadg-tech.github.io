export type ShowcaseItem = {
  id: string;
  name: string;
  category: string;
  status: string;
  description: string;
  stack: string[];
  href?: string;
};

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'check-in',
    name: 'Check-in',
    category: 'Product · Telegram Mini App',
    status: 'Active',
    description:
      'Car garage & maintenance companion inside Telegram: track service history, fuel, expenses, and share vehicle access with family.',
    stack: ['Go', 'React', 'SQLite', 'MCP'],
  },
  {
    id: 'skazka-obo-mne',
    name: 'Skazka obo mne',
    category: 'Product · Interactive Stories',
    status: 'Active',
    description:
      'Personalized illustrated children’s stories with printable A4 companion games and interactive story customization.',
    stack: ['TypeScript', 'Next.js', 'FastAPI', 'Cloudflare'],
  },
  {
    id: 'ai-mcp-tools',
    name: 'AI & MCP Tooling',
    category: 'Open Tools · Integrations',
    status: 'In Progress',
    description:
      'Local-first Model Context Protocol servers, agent workflows, and zero-friction developer utilities built for everyday use.',
    stack: ['Python', 'TypeScript', 'MCP', 'CLI'],
  },
  {
    id: 'self-hosted-infra',
    name: 'Self-Hosted Infra',
    category: 'Infrastructure · Automation',
    status: 'Lab',
    description:
      'Pragmatic BYOC VPS deployment tooling, lightweight Telegram bots, and Docker-first automation without enterprise bloat.',
    stack: ['Python', 'Docker', 'Linux', 'GitHub Actions'],
  },
];
