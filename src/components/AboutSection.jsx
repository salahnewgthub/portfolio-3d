const pillars = [
  'AI systems thinking',
  'Practical workflow automation',
  'Creative frontend engineering',
  'Learning-centered product design',
];

const AboutSection = () => {
  return (
    <section id="about" className="section about-section">
      <div className="section-intro">
        <p className="section-kicker">ABOUT</p>
        <h2>Using technology to turn ideas into useful, intelligent systems.</h2>
      </div>

      <div className="about-grid">
        <div className="about-copy">
          <p>
            I am Salahuddin Muhammad, a developer and creative technologist who brings together
            education, AI, automation, and modern web experiences. My work sits at the intersection
            of practical problem-solving and technical craft.
          </p>

          <p>
            My teaching background shaped how I think about clarity, structure, and user experience.
            I use that perspective to build AI-powered applications, autonomous workflows, and digital
            products that are practical, understandable, and built for real-world use.
          </p>

          <p>
            I enjoy working on systems that help people move faster, learn better, and make smarter
            decisions. My focus is on building useful AI tools and experiences that genuinely support
            human work rather than adding complexity for its own sake.
          </p>
        </div>

        <div className="about-highlights" aria-label="Professional strengths">
          {pillars.map((item) => (
            <div key={item} className="highlight-card">
              <span className="highlight-dot" aria-hidden="true" />
              <p>{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
