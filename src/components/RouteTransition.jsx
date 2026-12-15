import { useLayoutEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap, prefersReducedMotion } from '../animations/motion';

/**
 * Route change curtain: SL Black with the logo mark centred.
 *
 * Kept short on purpose — roughly 0.45s end to end. A page transition should
 * feel like a cut, not a wait; anything longer reads as the site being slow.
 */
export default function RouteTransition() {
  const panel = useRef(null);
  const mark = useRef(null);
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    if (prefersReducedMotion() || !panel.current) return undefined;

    const tl = gsap.timeline();

    tl.set(panel.current, { autoAlpha: 1 })
      .fromTo(
        mark.current,
        { autoAlpha: 0, scale: 0.94 },
        { autoAlpha: 1, scale: 1, duration: 0.2, ease: 'power2.out' },
      )
      .to(mark.current, { autoAlpha: 0, duration: 0.15, ease: 'power1.in' }, '+=0.05')
      .to(panel.current, { autoAlpha: 0, duration: 0.22, ease: 'power2.inOut' }, '-=0.08');

    return () => {
      tl.kill();
      // Critical: if a fast navigation kills the timeline mid-way, the curtain
      // must not be left covering the page.
      gsap.set(panel.current, { autoAlpha: 0 });
    };
  }, [pathname]);

  return (
    <div ref={panel} className="route-transition" aria-hidden="true">
      {/* Shown the instant a route changes, so it cannot be lazy. */}
      <img ref={mark} src="/images/service-link-pakistan.png" alt="" className="route-transition-mark" decoding="async" />
    </div>
  );
}
