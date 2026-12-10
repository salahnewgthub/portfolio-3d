import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import RagAssistant from './components/RagAssistant';
import ContactSection from './components/ContactSection';
import './index.css';

const HeroScene = lazy(() => import('./components/HeroScene'));

const services = [
  {
    title: 'AI agents and intelligent systems',
    description:
      'Purpose-built assistants and agent workflows that connect language models to useful tools, with clear boundaries and human review.',
  },
  {
    title: 'Workflow automation',
    description:
      'Practical automations that reduce repetitive work, connect existing processes, and make outcomes easier to verify.',
  },
  {
    title: 'Creative web development',
    description:
      'Responsive, accessible web experiences with thoughtful motion and 3D used to support the story—not distract from it.',
  },
];

const ScenePlaceholder = () => (
  <div className="scene-shell" role="img" aria-label="Abstract AI workflow illustration">
    <div className="scene-fallback" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  </div>
);

function DeferredHeroScene() {
  const [reducedMotion, setReducedMotion] = useState(() => (
    typeof window !== 'undefined'
      && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const handleChange = () => setReducedMotion(mediaQuery.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (reducedMotion) {
      return undefined;
    }

    const startScene = () => setReady(true);
    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(startScene, { timeout: 1800 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(startScene, 350);
    return () => window.clearTimeout(timeoutId);
  }, [reducedMotion]);

  if (reducedMotion || !ready) {
    return <ScenePlaceholder />;
  }

  return (
    <Suspense fallback={<ScenePlaceholder />}>
      <HeroScene />
    </Suspense>
  );
}

function App() {
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <Navbar />
      <main id="main-content" className="page-shell">
        <section id="home" className="section hero-section">
          <div className="hero-copy">
            <HeroContent />
          </div>
          <div className="hero-visual">
            <DeferredHeroScene />
          </div>
        </section>

        <AboutSection />
        <section id="services" className="section services-section">
          <div className="section-intro">
            <p className="section-kicker">SERVICES</p>
            <h2>Thoughtful technology for real workflows and people.</h2>
          </div>

          <div className="services-grid">
            {services.map((service, index) => (
              <article key={service.title} className="service-card">
                <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>
        <SkillsSection />
        <ProjectsSection />
        <RagAssistant />

        <section id="philosophy" className="section philosophy-section">
          <div className="section-intro">
            <p className="section-kicker">PHILOSOPHY</p>
            <h2>I don’t just use AI. I build systems that put AI to work.</h2>
          </div>

          <div className="philosophy-grid">
            <article className="philosophy-card">
              <span className="card-number">01</span>
              <h3>Automate the repetitive</h3>
              <p>
                I focus on turning manual work into reliable workflow systems that save time,
                reduce friction, and create room for better decisions.
              </p>
            </article>

            <article className="philosophy-card">
              <span className="card-number">02</span>
              <h3>Design for real outcomes</h3>
              <p>
                Every system I build is meant to solve a concrete problem: better learning,
                faster execution, clearer knowledge, or smarter digital operations.
              </p>
            </article>

            <article className="philosophy-card">
              <span className="card-number">03</span>
              <h3>Keep humans in the loop</h3>
              <p>
                Human judgment remains essential. I design agentic systems that assist,
                verify, and report clearly rather than replace thoughtful decision-making.
              </p>
            </article>
          </div>
        </section>

        <section id="journey" className="section journey-section">
          <div className="section-intro">
            <p className="section-kicker">JOURNEY</p>
            <h2>Learning by building, testing, and improving real systems.</h2>
          </div>

          <div className="journey-grid">
            <article className="journey-item">
              <span className="journey-year">2023</span>
              <h3>Education as a starting point</h3>
              <p>
                My background in teaching shaped how I approach complexity,
                communication, and meaningful problem-solving.
              </p>
            </article>

            <article className="journey-item">
              <span className="journey-year">2024</span>
              <h3>AI and automation exploration</h3>
              <p>
                I began building practical AI workflows, agents, and knowledge systems
                centered on useful human outcomes.
              </p>
            </article>

            <article className="journey-item">
              <span className="journey-year">Now</span>
              <h3>Creative product engineering</h3>
              <p>
                I combine AI systems thinking, immersive frontend work, and thoughtful
                product design to build experiences that feel premium and useful.
              </p>
            </article>
          </div>
        </section>

        <ContactSection />
      </main>

      <footer className="site-footer">
        <div className="footer-brand">Salahuddin Muhammad</div>
        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
          <a href="#assistant">AI Assistant</a>
          <a href="#contact">Contact</a>
        </div>
      </footer>
    </div>
  );
}

export default App;
