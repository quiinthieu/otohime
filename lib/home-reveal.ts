export function observeThread(targets: HTMLElement[]) {
  if (!window.IntersectionObserver) return;
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches) return;

  // On tall screens the final links may never cross the 94% line.
  function threshold() {
    const end = window.scrollY + window.innerHeight;
    return end >= document.documentElement.scrollHeight - 1
      ? Infinity
      : window.innerHeight * 0.94;
  }
  const initial = threshold();
  const pending = new Set(
    targets.filter((el) => el.getBoundingClientRect().top >= initial),
  );
  if (!pending.size) return;

  const observer = new window.IntersectionObserver(check);
  let frame = 0;
  function schedule() {
    if (!frame) frame = window.requestAnimationFrame(check);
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
    for (const { el, rect } of measured) {
      if (rect.top >= line) continue;
      pending.delete(el);
      observer.unobserve(el);
      el.dataset.reveal = rect.bottom <= 0 ? "" : "entering";
    }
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
