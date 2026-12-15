import { useEffect } from 'react';
import { gsap, ScrollTrigger, prefersReducedMotion } from '../animations/motion';

/**
 * The header retreats when the reader scrolls down and returns the moment they
 * scroll up — the navigation stays available without ever competing with the
 * content. §7.4 treats space as active, so giving it back is the point.
 */
export default function useHeaderMotion() {
  useEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const header = document.querySelector('header');
    if (!header) return undefined;

    // Desktop pins the header; below 1025px it is fixed via CSS. Either way the
    // retract only makes sense once the reader is past the hero's top edge.
    const show = gsap.quickTo(header, 'yPercent', { duration: 0.45, ease: 'power3.out' });

    const st = ScrollTrigger.create({
      start: 'top -120',
      end: 99999,
      onUpdate: (self) => {
        const goingDown = self.direction === 1;
        show(goingDown ? -100 : 0);
        header.classList.toggle('scrolled-up', !goingDown && self.scroll() > 120);
      },
      onLeaveBack: () => {
        show(0);
        header.classList.remove('scrolled-up');
      },
    });

    return () => {
      st.kill();
      gsap.set(header, { yPercent: 0 });
    };
  }, []);
}
