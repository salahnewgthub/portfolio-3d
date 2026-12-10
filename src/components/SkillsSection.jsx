const skillGroups = [
  {
    category: 'Frontend Development',
    items: ['JavaScript', 'React', 'Next.js', 'HTML', 'CSS', 'Responsive UI Design'],
  },
  {
    category: 'Creative Development',
    items: ['Three.js', 'React Three Fiber', 'GSAP', 'WebGL', '3D Graphics', 'Interactive Animation'],
  },
  {
    category: 'AI Development',
    items: ['AI Agents', 'Agentic Workflows', 'LLM Integrations', 'RAG', 'Prompt Engineering', 'Tool Calling', 'AI Automation'],
  },
  {
    category: 'Backend & Data',
    items: ['Node.js', 'REST APIs', 'SQL', 'SQLite', 'PostgreSQL'],
  },
  {
    category: 'Developer Workflow',
    items: ['Git', 'GitHub', 'Claude Code', 'OpenAI Codex', 'Vercel'],
  },
];

const growthAreas = ['Knowledge systems', 'AI product strategy', 'Human-in-the-loop automation', 'Prompt evaluation'];

const SkillsSection = () => {
  return (
    <section id="skills" className="section skills-section">
      <div className="section-intro">
        <p className="section-kicker">SKILLS</p>
        <h2>A practical stack for building useful AI and digital experiences.</h2>
      </div>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <article key={group.category} className="skill-card">
            <h3>{group.category}</h3>
            <ul className="skill-list">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="skill-footer">
        <p className="skill-footer-label">Currently developing</p>
        <div className="skill-tags">
          {growthAreas.map((area) => (
            <span key={area} className="skill-tag">
              {area}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
