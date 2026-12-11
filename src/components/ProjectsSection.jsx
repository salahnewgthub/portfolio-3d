import { ArrowUpRight, ExternalLink, PlayCircle } from 'lucide-react';
import { projects } from '../data/projects';
import Reveal from './ui/Reveal';
import SectionHeader from './ui/SectionHeader';

const statusClass = (status) => `status-pill status-pill--${status.toLowerCase().replace(/\s+/g, '-')}`;

/**
 * Evidence panel. Deliberately honest: no fabricated screenshots. Projects with
 * no public build show a labelled architecture sketch instead.
 */
const Evidence = ({ project }) => {
  if (project.evidence === 'live') {
    return (
      <div className="project-evidence project-evidence--live">
        <PlayCircle size={18} aria-hidden="true" />
        <span>{project.evidenceNote}</span>
        <a href={project.demo} className="evidence-link">Jump to the assistant</a>
      </div>
    );
  }

  const isAgent = project.id === 'digital-employee';
  const steps = isAgent
    ? ['Delegate task', 'Agent plans', 'Tools execute', 'Human verifies']
    : ['Curriculum data', 'Planning agent', 'Draft output', 'Teacher review'];

  return (
    <figure className="project-evidence project-evidence--diagram">
      <div className="diagram-flow" aria-hidden="true">
        {steps.map((step, index) => (
          <div className="diagram-node" key={step}>
            <span className="diagram-index">{String(index + 1).padStart(2, '0')}</span>
            <span>{step}</span>
          </div>
        ))}
      </div>
      <figcaption>{project.evidenceNote}</figcaption>
    </figure>
  );
};

const ProjectsSection = () => {
  return (
    <section id="projects" className="section projects-section">
      <SectionHeader
        kicker="FEATURED PROJECTS"
        title="Building systems that are useful, verifiable, and thoughtfully designed."
        lead="Each project below states the problem, the role, and what was actually built. Status labels reflect real progress."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <Reveal as="article" className="project-card" key={project.id} data-reveal>
            <div className="project-header">
              <span className="project-tag">{project.tag}</span>
              <span className={statusClass(project.status)}>{project.status}</span>
            </div>

            <h3>{project.title}</h3>

            {project.image ? (
              <img
                className="project-shot"
                src={project.image}
                alt={project.imageAlt}
                width={project.imageWidth}
                height={project.imageHeight}
                loading="lazy"
                decoding="async"
              />
            ) : null}

            <dl className="project-detail">
              <dt>Problem</dt>
              <dd>{project.problem}</dd>
              <dt>Role</dt>
              <dd>{project.role}</dd>
              <dt>What I built</dt>
              <dd>{project.built}</dd>
            </dl>

            <ul className="project-bullets">
              {project.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>

            <Evidence project={project} />

            <div className="project-stack" aria-label={`${project.title} technology stack`}>
              {project.stack.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>

            <div className="project-actions">
              {project.repo ? (
                <a
                  className="text-link"
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer noopener"
                  aria-label={`View the ${project.title} source on GitHub`}
                >
                  <ExternalLink size={16} aria-hidden="true" />
                  Source
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              ) : (
                <span className="text-link text-link--muted" aria-label={`No public repository for ${project.title} yet`}>
                  Repository not public yet
                </span>
              )}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default ProjectsSection;