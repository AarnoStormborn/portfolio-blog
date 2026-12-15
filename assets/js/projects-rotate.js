// Rotates the top three projects: one is the featured card, the other two sit
// in the stack beside it. Every 5s the featured project moves to the back and
// the next one takes the spotlight.
//
// All three slides are already in the markup and overlap in one grid cell (so
// the card keeps its height), so without JS — or with prefers-reduced-motion —
// the page simply keeps the static default: aeroflow featured. The tick
// skips itself while the visitor is hovering or focused inside the spotlight,
// while the tab is hidden, or while the spotlight is scrolled out of view.
(function () {
  "use strict";

  const bento = document.getElementById("project-bento");
  if (!bento) return;

  const features = [...bento.querySelectorAll(".project-feature[data-rotate-project]")];
  const minis = [...bento.querySelectorAll(".project-mini[data-rotate-project]")];
  if (features.length < 2) return;

  const stack = bento.querySelector(".project-stack");
  const order = features.map((el) => el.dataset.rotateProject);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const INTERVAL = 5000;

  let index = 0;

  function fade(el) {
    if (typeof el.animate !== "function") return;
    el.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 260, easing: "ease-out" });
  }

  function paint(next, animate) {
    index = (next + order.length) % order.length;
    const active = order[index];
    // Next up first, so the top mini is always the project that gets featured next.
    const rest = [1, 2].map((step) => order[(index + step) % order.length]);

    features.forEach((el) => {
      const on = el.dataset.rotateProject === active;
      el.classList.toggle("is-off", !on);
      if (on && animate) fade(el);
    });

    minis.forEach((el) => {
      const pos = rest.indexOf(el.dataset.rotateProject);
      el.hidden = pos === -1;
      if (pos === -1) return;
      el.style.order = String(pos); // keep the pair in rotation order
      if (animate) fade(el);
    });
  }

  function paused() {
    if (document.hidden || reduced.matches) return true;
    const featured = features.find((el) => !el.classList.contains("is-off"));
    if (!featured) return true;
    if (featured.matches(":hover")) return true;
    if (stack && stack.matches(":hover")) return true;
    const focused = document.activeElement;
    if (focused && bento.contains(focused) && focused.closest(".project-feature, .project-stack")) return true;
    const rect = featured.getBoundingClientRect();
    return rect.bottom < 0 || rect.top > window.innerHeight;
  }

  paint(0, false); // mirror the markup's default state (aeroflow featured)
  window.setInterval(() => {
    if (!paused()) paint(index + 1, true);
  }, INTERVAL);
})();
