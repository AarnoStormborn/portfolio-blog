// Turns the core-tech list into a seamless loop.
//
// The markup ships a single static list, wrapped and centred, with no
// animation. This clones it (aria-hidden, so screen readers only hear the
// original) and adds .is-scrolling, which is what starts the CSS marquee.
// prefers-reduced-motion gets the static list instead of a moving one.
(function () {
  "use strict";

  const marquee = document.querySelector("#about .tech-marquee");
  if (!marquee) return;

  const track = marquee.querySelector(".tech-marquee-track");
  const list = marquee.querySelector(".tech-marquee-list");
  if (!track || !list) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

  function sync() {
    const clone = track.querySelector(".tech-marquee-list[aria-hidden='true']");

    if (reduced.matches) {
      if (clone) clone.remove();
      marquee.classList.remove("is-scrolling");
      return;
    }

    if (!clone) {
      const copy = list.cloneNode(true);
      copy.setAttribute("aria-hidden", "true");
      track.appendChild(copy);
    }
    marquee.classList.add("is-scrolling");
  }

  sync();
  if (typeof reduced.addEventListener === "function") reduced.addEventListener("change", sync);
})();
