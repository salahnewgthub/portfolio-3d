/**
 * Skills, tiered by evidence rather than flattened into one list.
 *
 * strength  - used repeatedly, and visible in shipped work in this repository
 * practical - used in real project work, at working proficiency
 * learning  - actively studying; not claimed as expertise
 *
 * Next.js and PostgreSQL appear under `learning` on purpose: this site is built
 * with Vite, and no shipped project in this repository uses PostgreSQL. Move
 * them up only when there is work to point at.
 */
export const skillTiers = [
  {
    id: 'strength',
    label: 'Professional strength',
    note: 'Used repeatedly and visible in shipped work.',
    groups: [
      {
        category: 'Frontend',
        items: ['React', 'JavaScript', 'HTML', 'CSS', 'Responsive UI design'],
      },
      {
        category: 'Creative development',
        items: ['Three.js', 'React Three Fiber', 'GSAP', 'WebGL', 'Interactive animation'],
      },
      {
        category: 'AI engineering',
        items: ['RAG', 'Prompt engineering', 'LLM integrations', 'Gemini API', 'Tool calling', 'MCP', 'AI agents'],
      },
      {
        category: 'Backend & tooling',
        items: ['Node.js', 'REST APIs', 'Vercel Functions', 'Vite', 'Git', 'GitHub'],
      },
    ],
  },
  {
    id: 'practical',
    label: 'Practical experience',
    note: 'Used in real project work, at working proficiency.',
    groups: [
      {
        category: 'Agentic systems',
        items: ['Agentic workflows', 'Human-in-the-loop design', 'Task delegation', 'AI automation'],
      },
      {
        category: 'Data',
        items: ['Python', 'SQL', 'SQLite', 'BM25 retrieval', 'Data modelling'],
      },
      {
        category: 'AI development tools',
        items: ['Claude Code', 'Claude CLI', 'OpenAI Codex', 'Vercel', 'Docusaurus', 'Discord integration', 'WSL'],
      },
    ],
  },
  {
    id: 'learning',
    label: 'Currently learning',
    note: 'Actively studying. Not claimed as expertise.',
    groups: [
      {
        category: 'In progress',
        items: ['Next.js', 'PostgreSQL', 'Knowledge systems', 'Prompt evaluation', 'AI product strategy'],
      },
    ],
  },
];

export default skillTiers;