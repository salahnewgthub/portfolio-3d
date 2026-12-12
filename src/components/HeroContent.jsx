import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import useReducedMotion from '../hooks/useReducedMotion';
import { cvLinks } from '../data/site';

const HeroContent = () => {
  const container = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (!container.current || reducedMotion) {
      return;
    }

    const tl = gsap.timeline();

    tl.fromTo(
      container.current.querySelector('.eyebrow'),
      { opacity: 0, y: 28 },
      { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' }
    )
      .fromTo(
        container.current.querySelector('h1'),
        { opacity: 0, y: 48 },
        { opacity: 1, y: 0, duration: 1.1, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(
        container.current.querySelector('.lead'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' },
        '-=0.75'
      )
      .fromTo(
        container.current.querySelector('.role-badge'),
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power3.out' },
        '-=0.4'
      );
  }, { scope: container });

  return (
    <div ref={container} className="hero-content">
      <p className="eyebrow">HELLO, I&apos;M SALAHUDDIN MUHAMMAD</p>
      <h1>I BUILD INTELLIGENT AI SYSTEMS AND IMMERSIVE DIGITAL EXPERIENCES.</h1>
      <p className="lead">
        I design AI agents, automate complex workflows, and develop powerful web
        applications that help people and businesses work smarter.
      </p>

      <div className="role-badge">
        Agentic AI &amp; Automation Developer | Creative Web Developer
      </div>

      <div className="cta-row">
        <a className="primary-button" href="#projects">
          Explore My Projects
        </a>
        <a className="secondary-button" href={cvLinks[0].href} download>
          Download CV
        </a>
        <a className="secondary-button" href="#contact">
          Let&apos;s Work Together
        </a>
      </div>
    </div>
  );
};

export default HeroContent;
