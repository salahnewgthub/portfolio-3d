const githubProfileUrl = 'https://github.com/salahnewgthub';

const projects = [
  {
    title: 'AI Teacher Copilot',
    status: 'In Progress',
    tag: 'Education + AI',
    summary:
      'A practical AI-powered education platform intended to support lesson planning, assessment generation, and teacher productivity workflows.',
    bullets: [
      'Curriculum-aware lesson planning assistance',
      'Assessment generation and review workflows',
      'Teacher productivity and student support',
    ],
    stack: ['Next.js', 'AI Agents', 'RAG', 'PostgreSQL'],
  },
  {
    title: 'Autonomous AI Digital Employee',
    status: 'Prototype',
    tag: 'Agentic Systems',
    summary:
      'A concept-focused system exploring how an AI agent can be delegated bounded tasks, execute them with connected tools, and return verified results.',
    bullets: [
      'Task delegation and workflow planning',
      'Tool use with human verification loops',
      'Remote action execution and reporting',
    ],
    stack: ['AI Agents', 'Automation', 'Tool Calling', 'Verification'],
  },
  {
    title: 'Portfolio RAG Assistant',
    status: 'Live',
    tag: 'Portfolio Retrieval + RAG',
    summary:
      'A portfolio-grounded assistant that retrieves relevant details and uses Gemini to generate concise, sourced answers.',
    bullets: [
      'Ranked retrieval over curated portfolio knowledge',
      'Answers grounded in curated portfolio content',
      'Source labels and server-side API key handling',
    ],
    stack: ['Gemini Flash-Lite', 'BM25 Retrieval', 'Vercel Functions', 'RAG'],
  },
  {
    title: 'Creative 3D Web Experience',
    status: 'Completed',
    tag: 'Interactive Frontend',
    summary:
      'A premium interactive web experience built with React, Three.js, and GSAP to communicate creative capability and technical polish.',
    bullets: [
      'Immersive 3D visual storytelling',
      'Responsive layout and motion design',
      'Performance-aware creative development',
    ],
    stack: ['React', 'Three.js', 'GSAP', 'WebGL'],
  },
];

const ProjectsSection = () => {
  return (
    <section id="projects" className="section projects-section">
      <div className="section-intro">
        <p className="section-kicker">FEATURED PROJECTS</p>
        <h2>Building systems that are useful, verifiable, and thoughtfully designed.</h2>
      </div>

      <div className="projects-grid">
        {projects.map((project) => (
          <article key={project.title} className="project-card">
            <div className="project-header">
              <span className="project-tag">{project.tag}</span>
              <span className={`status-pill status-pill--${project.status.toLowerCase().replace(/\s+/g, '-')}`}>
                {project.status}
              </span>
            </div>

            <h3>{project.title}</h3>
            <p className="project-summary">{project.summary}</p>

            <ul className="project-bullets">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <div className="project-stack" aria-label="Project stack">
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <a className="text-link" href={githubProfileUrl} target="_blank" rel="noreferrer noopener">
              View project
            </a>
          </article>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;
