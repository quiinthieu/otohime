import assert from "node:assert/strict";
import test, { type TestContext } from "node:test";
import { observeThread } from "./home-reveal.ts";

function target(top: number) {
  return Object.assign(new EventTarget(), {
    dataset: { reveal: "" },
    top,
    getBoundingClientRect() {
      return { top: this.top, bottom: this.top + 100 };
    },
  });
}

function viewport(t: TestContext, reduce = false) {
  const observed = new Set<HTMLElement>();
  const motion = Object.assign(new EventTarget(), { matches: reduce });
  let intersect!: () => void;
  let frame: (() => void) | undefined;
  const browser = Object.assign(new EventTarget(), {
    innerHeight: 1000,
    scrollY: 0,
    matchMedia: () => motion,
    IntersectionObserver: class {
      constructor(callback: () => void) {
        intersect = callback;
      }
      observe = observed.add.bind(observed);
      unobserve = observed.delete.bind(observed);
      disconnect = observed.clear.bind(observed);
    },
    requestAnimationFrame(callback: () => void) {
      assert.equal(frame, undefined);
      frame = callback;
      return 1;
    },
    cancelAnimationFrame() {
      frame = undefined;
    },
  });
  Object.defineProperty(globalThis, "window", {
    configurable: true,
    value: browser,
  });
  Object.defineProperty(globalThis, "document", {
    configurable: true,
    value: { documentElement: { scrollHeight: 3000 } },
  });
  t.after(() => {
    Reflect.deleteProperty(globalThis, "window");
    Reflect.deleteProperty(globalThis, "document");
  });
  return {
    browser,
    motion,
    observed,
    intersect: () => intersect(),
    flush: () => frame?.(),
    mount: (...els: ReturnType<typeof target>[]) =>
      observeThread(els as unknown as HTMLElement[]),
  };
}

test("unarmed content stays visible through the initial viewport", (t) => {
  const els = [-100, 939, 940, 1400].map(target);
  const states = () => els.map((el) => el.dataset.reveal);
  assert.deepEqual(states(), ["", "", "", ""]);
  const view = viewport(t);
  const cleanup = view.mount(...els);
  assert.deepEqual(states(), ["", "", "waiting", "waiting"]);
  assert.deepEqual([...view.observed], els.slice(2));
  els[2].top = 910;
  view.intersect();
  assert.deepEqual(states(), ["", "", "entering", "waiting"]);
  assert.deepEqual([...view.observed], [els[3]]);
  els[2].top = 1200;
  view.intersect();
  assert.equal(els[2].dataset.reveal, "entering");
  cleanup!();
  assert.equal(view.observed.size, 0);
  assert.deepEqual(states(), ["", "", "", ""]);
});

test("jump scrolls and resizes catch skipped intersections once per frame", (t) => {
  const view = viewport(t);
  const passed = target(1500);
  const next = target(3000);
  view.mount(passed, next);
  passed.top = -500;
  next.top = 950;
  view.browser.dispatchEvent(new Event("scroll"));
  view.browser.dispatchEvent(new Event("scroll"));
  view.flush();
  assert.equal(passed.dataset.reveal, "");
  assert.deepEqual([...view.observed], [next]);
  view.browser.innerHeight = 1100;
  view.browser.dispatchEvent(new Event("resize"));
  view.flush();
  assert.equal(next.dataset.reveal, "entering");
  assert.equal(view.observed.size, 0);
});

test("the footer can end below the trigger line on tall screens", (t) => {
  const view = viewport(t);
  const links = target(2950);
  view.mount(links);
  links.top = 950;
  view.browser.scrollY = 2000;
  view.browser.dispatchEvent(new Event("scroll"));
  view.flush();
  assert.equal(links.dataset.reveal, "entering");
  assert.equal(view.observed.size, 0);
});

test("keyboard focus reveals immediately and cleanup cancels pending work", (t) => {
  const view = viewport(t);
  const link = target(1500);
  const last = target(2000);
  const cleanup = view.mount(link, last);
  link.dispatchEvent(new Event("focusin"));
  assert.equal(link.dataset.reveal, "");
  assert.deepEqual([...view.observed], [last]);
  last.top = 100;
  view.browser.dispatchEvent(new Event("scroll"));
  cleanup!();
  view.flush();
  assert.equal(last.dataset.reveal, "");
});

test("reduced motion keeps the thread visible on mount and on change", (t) => {
  const view = viewport(t, true);
  const el = target(1500);
  assert.equal(view.mount(el), undefined);
  assert.equal(el.dataset.reveal, "");
  view.motion.matches = false;
  view.mount(el);
  assert.equal(el.dataset.reveal, "waiting");
  view.motion.matches = true;
  view.motion.dispatchEvent(new Event("change"));
  assert.equal(el.dataset.reveal, "");
  assert.equal(view.observed.size, 0);
});
