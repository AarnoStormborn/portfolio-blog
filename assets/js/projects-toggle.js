// Collapses the extra project cards in the bento behind a toggle.
// The markup ships fully expanded with the button hidden, so a no-JS visitor
// still sees every project; this script is what enables the collapsed state.
(function () {
  "use strict";

  const bento = document.getElementById("project-bento");
  const button = document.getElementById("project-toggle");
  if (!bento || !button) return;

  const label = (open) =>
    open
      ? 'Show less <span aria-hidden="true">↑</span>'
      : 'Show more <span aria-hidden="true">↓</span>';

  bento.classList.add("is-collapsed");
  button.hidden = false;
  button.setAttribute("aria-expanded", "false");
  button.innerHTML = label(false);

  button.addEventListener("click", () => {
    const open = !bento.classList.toggle("is-collapsed");
    button.setAttribute("aria-expanded", String(open));
    button.innerHTML = label(open);
  });
})();
