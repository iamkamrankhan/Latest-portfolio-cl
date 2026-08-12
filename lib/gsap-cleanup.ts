import { ScrollTrigger } from "gsap/ScrollTrigger";

/**
 * GSAP's `pin: true` ScrollTriggers restructure the DOM (wrapping the pinned
 * element in a pin-spacer) outside of React's own bookkeeping. If that
 * restructuring is still in place when a client-side route change unmounts
 * the section, React's reconciler can try to remove a node from a parent it
 * no longer actually has, throwing a "removeChild" error. Killing every
 * ScrollTrigger synchronously *before* navigation starts (via a Link's
 * onClick, which fires before Next.js swaps the page) reverts the DOM back
 * to its pre-GSAP structure first, so React's unmount never races it.
 */
export function killAllScrollTriggers() {
  ScrollTrigger.getAll().forEach((trigger) => trigger.kill(true));
}
