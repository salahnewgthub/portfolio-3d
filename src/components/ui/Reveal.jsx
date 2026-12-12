import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import useReducedMotion from '../../hooks/useReducedMotion';

/**
 * Scroll-triggered reveal for a block of content.
 * Children marked with data-reveal stagger in as the wrapper enters view.
 *
 * Driven by IntersectionObserver rather than ScrollTrigger.batch: the observer
 * fires reliably for elements already on screen (deep links, restored scroll
 * positions) and cannot leave content stranded at opacity 0. If the observer is
 * unavailable, or the user prefers reduced motion, nothing is ever hidden.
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

  useEffect(() => {
    const root = scope.current;
    if (!root || reducedMotion || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const targets = root.querySelectorAll('[data-reveal]');
    const items = targets.length > 0 ? [...targets] : [root];

    const show = (batch) => {
      gsap.to(batch, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: 'power3.out',
        stagger,
        overwrite: true,
      });
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target);

        if (entering.length === 0) {
          return;
        }

        entering.forEach((el) => observer.unobserve(el));
        show(entering);
      },
      { rootMargin: '0px 0px -12% 0px', threshold: 0.05 },
    );

    items.forEach((item) => {
      // Only hide what is genuinely below the fold. Anything already visible
      // stays visible, so a deep link never lands on a blank section.
      const { top } = item.getBoundingClientRect();
      if (top > window.innerHeight) {
        gsap.set(item, { opacity: 0, y });
        observer.observe(item);
      }
    });

    return () => observer.disconnect();
  }, [reducedMotion, stagger, y]);

  return (
    <Tag ref={scope} className={className} {...rest}>
      {children}
    </Tag>
  );
}