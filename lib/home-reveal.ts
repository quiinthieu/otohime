export function observeThread(targets: HTMLElement[]) {
  if (!window.IntersectionObserver) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;

  // Release the final links when less than the trigger gap remains to scroll.
  function threshold() {
    const line = window.innerHeight * 0.94;
    const end = window.scrollY + window.innerHeight;
    const remaining = document.documentElement.scrollHeight - end;
    return remaining <= window.innerHeight - line + 2 ? Infinity : line;
  }
  const initial = threshold();
  const pending = new Set(
    targets.filter((el) => el.getBoundingClientRect().top >= initial),
  );
  if (!pending.size) return;

  const observer = new window.IntersectionObserver(check);
  const timers = new Map<HTMLElement, number>();
  let frame = 0;
  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(check);
  }

  // Drop the animation selectors so showing a previously hidden motif
  // (e.g. after a tablet rotates) cannot start another entrance.
  function settleAfterEntrance(el: HTMLElement) {
    function settle() {
      if (!timers.delete(el)) return;
      window.clearTimeout(timer);
      el.dataset.reveal = "";
    }
    // Longest entrance is 640ms + 280ms. Bound missing completion signals.
    const timer = window.setTimeout(settle, 1100);
    timers.set(el, timer);
    const animations = el.getAnimations?.({ subtree: true });
    if (animations) {
      void Promise.allSettled(animations.map((a) => a.finished)).then(settle);
    }
  }

  // A jump can skip an entire intersection. Measure untransformed boxes
  // before writing styles, and skip the entrance for rooms already passed.
  function check() {
    window.cancelAnimationFrame(frame);
    frame = 0;
    const line = threshold();
    const measured = [...pending].map((el) => ({
      el,
      rect: el.getBoundingClientRect(),
    }));
    const entering: HTMLElement[] = [];
    for (const { el, rect } of measured) {
      if (rect.top >= line) continue;
      pending.delete(el);
      observer.unobserve(el);
      el.removeEventListener("focusin", revealOnFocus);
      el.dataset.reveal = rect.bottom <= 0 ? "" : "entering";
      if (rect.bottom > 0) entering.push(el);
    }
    entering.forEach(settleAfterEntrance);
    if (!pending.size) stop();
  }

  function stop() {
    window.cancelAnimationFrame(frame);
    observer.disconnect();
    window.removeEventListener("scroll", schedule);
    window.removeEventListener("resize", schedule);
  }

  function cleanup() {
    stop();
    pending.clear();
    for (const timer of timers.values()) window.clearTimeout(timer);
    timers.clear();
    motion.removeEventListener("change", cleanup);
    for (const el of targets) {
      el.removeEventListener("focusin", revealOnFocus);
      el.dataset.reveal = "";
    }
  }

  function revealOnFocus(event: FocusEvent) {
    const el = event.currentTarget as HTMLElement;
    pending.delete(el);
    observer.unobserve(el);
    el.dataset.reveal = "";
    if (!pending.size) stop();
  }

  motion.addEventListener("change", cleanup);
  window.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  for (const el of pending) {
    el.addEventListener("focusin", revealOnFocus, { once: true });
    el.dataset.reveal = "waiting";
    observer.observe(el);
  }
  return cleanup;
}
