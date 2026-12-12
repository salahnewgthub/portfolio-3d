/**
 * Featured projects.
 *
 * Every claim here must be traceable to something that exists. Where a project
 * has no public repository, `repo` is null and the card renders no link rather
 * than falling back to the GitHub profile.
 *
 * status values: 'Live' | 'Completed' | 'Prototype' | 'In Progress'
 *
 * `image` is a real screenshot of the running application, only ever added
 * where one can actually be captured. Projects without one render their
 * labelled diagram instead.
 */
export const projects = [
  {
    id: 'teacher-copilot',
    title: 'AI Teacher Copilot',
    tag: 'Education + AI',
    status: 'In Progress',
    problem:
      'Teachers spend a large share of their planning time on repetitive preparation: drafting lesson plans, writing assessments, and adapting material to different learners.',
    role: 'Sole developer. Product design, agent workflow design, and implementation.',
    built:
      'An education platform intended to support curriculum-aware lesson planning, assessment generation and review, and teacher productivity workflows.',
    bullets: [
      'Curriculum-aware lesson planning assistance',
      'Assessment generation and review workflows',
      'Teacher productivity and student support',
    ],
    stack: ['Next.js', 'AI Agents', 'RAG', 'PostgreSQL'],
    repo: null,
    demo: null,
    evidence: 'diagram',
    evidenceNote:
      'Planned architecture. This project is in progress and not publicly released, so no screenshots are shown.',
  },
  {
    id: 'digital-employee',
    title: 'Autonomous AI Digital Employee',
    tag: 'Agentic Systems',
    status: 'Prototype',
    problem:
      'Delegating real work to an AI agent is only useful if the result can be checked. Most agent demos skip the verification step.',
    role: 'Sole developer. Agent architecture, tool integration, and the human review loop.',
    built:
      'A prototype exploring how an agent can be delegated bounded tasks, execute them with connected tools, and return results a human can verify before they are acted on.',
    bullets: [
      'Task delegation and workflow planning',
      'Tool use with human verification loops',
      'Remote action execution and reporting',
    ],
    stack: ['AI Agents', 'Automation', 'Tool Calling', 'Verification'],
    repo: 'https://github.com/salahnewgthub/AI_Employee_Silver_Tier',
    demo: null,
    evidence: 'diagram',
    evidenceNote:
      'Delegation to tool execution to human verification. Prototype scope, not a production system.',
  },
  {
    id: 'portfolio-rag',
    title: 'This Portfolio: 3D + RAG Assistant',
    tag: 'Retrieval + Creative Frontend',
    status: 'Live',
    problem:
      'A portfolio that only describes work asks the reader to take claims on trust. It should be able to answer questions about itself, and show its own construction.',
    role: 'Sole developer. Design, 3D, retrieval pipeline, and the serverless endpoint.',
    built:
      'A single-page portfolio built with React, Three.js and GSAP, plus a retrieval-augmented assistant that answers questions from a curated knowledge base and labels the sections it used.',
    bullets: [
      'BM25-ranked retrieval over a curated portfolio knowledge base',
      'Gemini-generated answers with source labels on every response',
      'Origin allowlist, per-IP rate limiting, server-side API key',
      'Interactive 3D hero with reduced-motion and no-WebGL fallbacks',
    ],
    stack: ['React', 'Three.js', 'GSAP', 'Vercel Functions', 'Gemini', 'BM25'],
    repo: 'https://github.com/salahnewgthub/portfolio-3d',
    demo: '#assistant',
    image: '/projects/portfolio-hero.webp',
    imageAlt:
      'Screenshot of this portfolio: the dark hero section with the headline, role badge, three call-to-action buttons and the live 3D scene.',
    imageWidth: 1200,
    imageHeight: 750,
    evidence: 'live',
    evidenceNote:
      'The assistant below is the working implementation. Ask it a question.',
  },
];

export default projects;