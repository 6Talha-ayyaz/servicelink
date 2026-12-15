import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Motion language for Service Link Islamabad.
 *
 * The brand book forbids ornamentation (§7.5) and asks for restraint (§2.4, §6),
 * so motion stays quiet and quick: content is uncovered, never thrown.
 *
 * Safety is the priority here. A reveal that fails must leave content VISIBLE,
 * never hidden, so every helper below:
 *   - triggers as soon as any part of the element enters the viewport,
 *   - re-measures after fonts and images land (they change page height), and
 *   - self-heals if a trigger somehow never fires.
 */

export const EASE = 'power2.out';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Scroll-reveal that cannot strand content.
 *
 * Uses set + onEnter rather than `gsap.from(...)`: a `from` tween applies its
 * hidden state immediately and leaves it applied forever if the trigger never
 * fires. This pattern always has an explicit path back to visible.
 */
export function reveal(targets, opts = {}) {
  const els = gsap.utils.toArray(targets).filter(Boolean);
  if (!els.length) return () => {};

  const { y = 24, stagger = 0, duration = 0.6, trigger = els[0] } = opts;

  gsap.set(els, { opacity: 0, y });

  let played = false;
  const play = () => {
    if (played) return;
    played = true;
    gsap.to(els, { opacity: 1, y: 0, duration, stagger, ease: EASE, overwrite: 'auto' });
  };

  // IntersectionObserver rather than ScrollTrigger. ScrollTrigger caches
  // scroll positions measured at creation time; on a warm cache those
  // measurements could be wrong and a trigger would never fire, stranding
  // content at opacity 0 permanently. The observer is evaluated by the
  // browser against live layout, so it cannot go stale.
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        // Intersecting, or already scrolled past — either way, show it.
        if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
          play();
          io.disconnect();
          return;
        }
      }
    },
    { rootMargin: '0px 0px -6% 0px' },
  );

  io.observe(trigger);

  return () => io.disconnect();
}

/** Immediate reveal for above-the-fold content — no scroll trigger involved. */
export function revealNow(targets, opts = {}) {
  const els = gsap.utils.toArray(targets).filter(Boolean);
  if (!els.length) return null;
  const { y = 24, stagger = 0.07, duration = 0.6, delay = 0 } = opts;
  return gsap.fromTo(
    els,
    { opacity: 0, y },
    { opacity: 1, y: 0, duration, stagger, delay, ease: EASE, overwrite: 'auto' },
  );
}

/**
 * Re-measure once the things that change page height have settled. Without
 * this, triggers computed against a short pre-image layout never fire and
 * content below the fold stays hidden.
 */
export function scheduleRefresh() {
  const refresh = () => ScrollTrigger.refresh();

  if (document.readyState === 'complete') refresh();
  else window.addEventListener('load', refresh, { once: true });

  if (document.fonts?.ready) document.fonts.ready.then(refresh).catch(() => {});

  const t1 = window.setTimeout(refresh, 400);
  const t2 = window.setTimeout(refresh, 1200);

  return () => {
    window.removeEventListener('load', refresh);
    window.clearTimeout(t1);
    window.clearTimeout(t2);
  };
}

export { gsap, ScrollTrigger };
