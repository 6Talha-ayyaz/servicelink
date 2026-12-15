import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, reveal, revealNow, prefersReducedMotion } from '../animations/motion';

/**
 * Page choreography, bound by selector so no page file needs editing.
 *
 * Reveals use IntersectionObserver (see motion.js) rather than ScrollTrigger,
 * so nothing can be stranded invisible by a stale scroll measurement.
 *
 * Scope stays narrow on purpose: headings, grids and closing bands. Forms,
 * footers and navigation are deliberately not animated.
 */
export default function usePageMotion() {
  const scope = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;

    const cleanups = [];

    /* Small screens get shorter travel and tighter timing. The same 24px rise
       that reads as considered on a 1440px canvas feels sluggish on a phone,
       where the element is already most of the screen width. */
    const small = window.matchMedia('(max-width: 780px)').matches;
    const T = small
      ? { hero: 16, block: 12, grid: 14, stagger: 0.045, dur: 0.5 }
      : { hero: 26, block: 20, grid: 24, stagger: 0.07, dur: 0.6 };

    const ctx = gsap.context((self) => {
      const q = self.selector;
      const track = (fn) => cleanups.push(fn);

      /* ---------- Hero: runs immediately, never observed ---------- */
      const heroBlock = q('.hero-content, .prop-hero-content, .contact-content, .about-block')[0];
      if (heroBlock) {
        revealNow(Array.from(heroBlock.children), {
          y: T.hero, stagger: T.stagger + 0.01, duration: T.dur + 0.05,
        });
      }

      /* ---------- Section heads ---------- */
      q('.section-heading, .band-head, .split').forEach((block) => {
        track(reveal(Array.from(block.children), {
          y: T.block, stagger: T.stagger, duration: T.dur, trigger: block,
        }));
      });

      /* ---------- Grids and editorial lists ---------- */
      q('.services-grid, .contact-details-grid, .index-list, .process-grid, .pillar-grid, .personality')
        .forEach((grid) => {
          const items = Array.from(grid.children);
          if (items.length) {
            track(reveal(items, {
              y: T.grid, stagger: T.stagger - 0.01, duration: T.dur, trigger: grid,
            }));
          }
        });

      /* ---------- Closing bands ---------- */
      q('.cta-inner, .notfound-inner').forEach((block) => {
        track(reveal(Array.from(block.children), {
          y: T.block, stagger: T.stagger, duration: T.dur, trigger: block,
        }));
      });

      /* ---------- Card imagery settles as the card arrives ----------
         Scale only — this can never hide content. */
      q('.service-card .photo').forEach((photo) => {
        const io = new IntersectionObserver((entries) => {
          if (entries[0].isIntersecting) {
            gsap.fromTo(
              photo,
              { scale: small ? 1.05 : 1.1 },
              { scale: 1, duration: small ? 0.7 : 1, ease: 'power2.out' },
            );
            io.disconnect();
          }
        });
        io.observe(photo);
        track(() => io.disconnect());
      });
    }, scope);

    return () => {
      cleanups.forEach((fn) => fn && fn());
      ctx.revert();
    };
  }, [pathname]);

  return scope;
}
