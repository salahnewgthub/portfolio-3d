import { lazy, Suspense, useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import HeroContent from './components/HeroContent';
import AboutSection from './components/AboutSection';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import RagAssistant from './components/RagAssistant';
import ContactSection from './components/ContactSection';
import Reveal from './components/ui/Reveal';
import SectionHeader from './components/ui/SectionHeader';
import useHeroSceneAllowed from './hooks/useHeroSceneAllowed';
import { services } from './data/services';

const HeroScene = lazy(() => import('./components/HeroScene'));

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
  const sceneAllowed = useHeroSceneAllowed();
  const [ready, setReady] = useState(false);

  // Only ever schedule the dynamic import when the gate is open. On a phone,
  // with reduced motion, or under Save-Data this effect never runs, so the
  // HeroScene chunk is never requested at all.
  useEffect(() => {
    if (!sceneAllowed) {
      return undefined;
    }

    const startScene = () => setReady(true);
    if (typeof window.requestIdleCallback === 'function') {
      const idleId = window.requestIdleCallback(startScene, { timeout: 1800 });
      return () => window.cancelIdleCallback(idleId);
    }

    const timeoutId = window.setTimeout(startScene, 350);
    return () => window.clearTimeout(timeoutId);
  }, [sceneAllowed]);

  // Dropping below the breakpoint tears the canvas down and returns to the
  // static panel, which occupies the same box, so nothing shifts.
  if (!sceneAllowed || !ready) {
    return <ScenePlaceholder />;
  }

  return (
    <Suspense fallback={<ScenePlaceholder />}>
      <HeroScene />
    </Suspense>
  );
}

const philosophy = [
  {
    number: '01',
    title: 'Automate the repetitive',
    body: 'I focus on turning manual work into reliable workflow systems that save time, reduce friction, and create room for better decisions.',
  },
  {
    number: '02',
    title: 'Design for real outcomes',
    body: 'Every system I build is meant to solve a concrete problem: better learning, faster execution, clearer knowledge, or smarter digital operations.',
  },
  {
    number: '03',
    title: 'Keep humans in the loop',
    body: 'Human judgment remains essential. I design agentic systems that assist, verify, and report clearly rather than replace thoughtful decision-making.',
  },
];

const journey = [
  {
    year: '2023',
    title: 'Education as a starting point',
    body: 'My background in teaching shaped how I approach complexity, communication, and meaningful problem-solving.',
  },
  {
    year: '2024',
    title: 'AI and automation exploration',
    body: 'I began building practical AI workflows, agents, and knowledge systems centered on useful human outcomes.',
  },
  {
    year: 'Now',
    title: 'Creative product engineering',
    body: 'I combine AI systems thinking, immersive frontend work, and thoughtful product design to build experiences that feel premium and useful.',
  },
];

function App() {
  // A shared deep link (/#contact) must land on the section even though the
  // sections below the fold mount after the browser's own hash jump. Reveal is
  // IntersectionObserver-driven, so it shows whatever is on screen once the
  // jump has happened; no manual opacity forcing is needed here.
  useEffect(() => {
    const { hash } = window.location;
    if (!hash || hash.length < 2) {
      return undefined;
    }

    const target = document.querySelector(hash);
    if (!target) {
      return undefined;
    }

    const frame = window.requestAnimationFrame(() => {
      target.scrollIntoView({ behavior: 'auto', block: 'start' });
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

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
          <SectionHeader
            kicker="SERVICES"
            title="Thoughtful technology for real workflows and people."
            lead="Each service states the problem it solves and the deliverable you can expect."
          />

          <div className="services-grid">
            {services.map((service, index) => (
              <Reveal as="article" className="service-card" key={service.title} data-reveal>
                <span className="card-number">{String(index + 1).padStart(2, '0')}</span>
                <h3>{service.title}</h3>
                <p className="service-problem">{service.problem}</p>
                <p className="service-deliverable">
                  <span>Deliverable</span>
                  {service.deliverable}
                </p>
              </Reveal>
            ))}
          </div>
        </section>

        <SkillsSection />
        <ProjectsSection />
        <RagAssistant />

        <section id="philosophy" className="section philosophy-section">
          <SectionHeader
            kicker="PHILOSOPHY"
            title="I don't just use AI. I build systems that put AI to work."
          />

          <div className="philosophy-grid">
            {philosophy.map((item) => (
              <Reveal as="article" className="philosophy-card" key={item.number} data-reveal>
                <span className="card-number">{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
          </div>
        </section>

        <section id="journey" className="section journey-section">
          <SectionHeader
            kicker="JOURNEY"
            title="Learning by building, testing, and improving real systems."
          />

          <div className="journey-grid">
            {journey.map((item) => (
              <Reveal as="article" className="journey-item" key={item.year} data-reveal>
                <span className="journey-year">{item.year}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </Reveal>
            ))}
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