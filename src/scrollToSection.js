const GAP = 76; // space left above the content when a scroll ends
const ease = (t) => (t < 0.5 ? 8 * t ** 4 : 1 - (-2 * t + 2) ** 4 / 2);

let target = null;
let frame = 0;

// The element a link scroll is heading for, or null when none is running.
export const scrollTarget = () => target;

const stop = () => {
  cancelAnimationFrame(frame);
  target = null;
  ["wheel", "touchstart", "keydown"].forEach((type) =>
    window.removeEventListener(type, stop)
  );
};

const settle = (element) => {
  element.classList.remove("arrive");
  void element.offsetWidth; // restart the animation on a repeated click
  element.classList.add("arrive");
  const clear = (event) => {
    if (!element.contains(event.target)) return;
    element.classList.remove("arrive");
    element.removeEventListener("animationend", clear);
  };
  element.addEventListener("animationend", clear);
};

const scrollToSection = (element) => {
  stop();
  const root = document.documentElement;
  const padding = parseFloat(getComputedStyle(element).paddingTop) || 0;
  const destination = () =>
    Math.max(
      0,
      Math.min(
        element.getBoundingClientRect().top + window.scrollY + padding - GAP,
        root.scrollHeight - window.innerHeight
      )
    );
  const finish = () => {
    stop();
    element.tabIndex = -1;
    element.focus({ preventScroll: true });
    window.dispatchEvent(new Event("scroll")); // let the nav settle on its final state
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    window.scrollTo(0, destination());
    finish();
    return;
  }

  const from = window.scrollY;
  const duration = Math.min(1200, 500 + Math.abs(destination() - from) * 0.16);
  let start;
  let settled = false;
  target = element;
  ["wheel", "touchstart", "keydown"].forEach((type) =>
    window.addEventListener(type, stop, { passive: true })
  );

  const step = (now) => {
    start ??= now;
    const t = Math.min(1, (now - start) / duration);
    window.scrollTo(0, from + (destination() - from) * ease(t));
    if (t > 0.72 && !settled) {
      settled = true;
      settle(element);
    }
    if (t < 1) frame = requestAnimationFrame(step);
    else finish();
  };
  frame = requestAnimationFrame(step);
  window.dispatchEvent(new Event("scroll")); // move the nav marker at once
};

// Handles every in-page link on the site.
export const handleSectionLink = (event) => {
  if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  const link = event.target.closest('a[href^="#"]');
  const element = link && document.getElementById(link.hash.slice(1));
  if (!element) return;
  event.preventDefault();
  if (window.location.hash !== link.hash) window.history.pushState(null, "", link.hash);
  scrollToSection(element);
};
