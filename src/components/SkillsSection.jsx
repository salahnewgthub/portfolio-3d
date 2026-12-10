import { skillTiers } from '../data/skills';
import Reveal from './ui/Reveal';
import SectionHeader from './ui/SectionHeader';

const SkillsSection = () => {
  return (
    <section id="skills" className="section skills-section">
      <SectionHeader
        kicker="SKILLS"
        title="A practical stack, tiered by what I can actually show."
        lead="Grouped by evidence rather than by ambition. Anything still being learned is listed as such."
      />

      <div className="skill-tiers">
        {skillTiers.map((tier) => (
          <Reveal as="div" className={`skill-tier skill-tier--${tier.id}`} key={tier.id} data-reveal>
            <div className="skill-tier-head">
              <h3>{tier.label}</h3>
              <p>{tier.note}</p>
            </div>

            <div className="skills-grid">
              {tier.groups.map((group) => (
                <article key={group.category} className="skill-card">
                  <h4>{group.category}</h4>
                  <ul className="skill-list">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;