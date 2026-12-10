import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import useReducedMotion from '../../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll-triggered reveal for a block of content.
 * Children marked with data-reveal are staggered in when the wrapper enters view.
 *
 * Anything already at or above the fold is left visible. That matters for two
 * cases: a shared deep link (/#contact) where the browser lands mid-page, and
 * any element the user has already scrolled past. Hiding those would leave a
 * blank section that never animates in.
 */
export default function Reveal({
  children,
  as: Tag = 'div',
  className = '',
  stagger = 0.08,
  y = 24,
  ...rest
}) {
  const scope = useRef(null);
  const reducedMotion = useReducedMotion();

  useGSAP(() => {
    if (!scope.current || reducedMotion) {
      return undefined;
    }

    const targets = scope.current.querySelectorAll('[data-reveal]');
    const items = targets.length > 0 ? targets : [scope.current];

    const pending = [...items].filter((item) => {
      const { top } = item.getBoundingClientRect();
      return top > window.innerHeight * 0.88;
    });

    if (pending.length === 0) {
      return undefined;
    }

    gsap.set(pending, { opacity: 0, y });

    const triggers = ScrollTrigger.batch(pending, {
      start: 'top 88%',
      once: true,
      onEnter: (batch) => gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.75,
        ease: 'power3.out',
        stagger,
        overwrite: true,
      }),
    });

    return () => {
      triggers.forEach((trigger) => trigger.kill());
    };
  }, { scope, dependencies: [reducedMotion] });

  return (
    <Tag ref={scope} className={className} {...rest}>
      {children}
    </Tag>
  );
}