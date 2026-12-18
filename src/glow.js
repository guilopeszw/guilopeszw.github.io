// muted text brightens in a soft circle around the pointer (see .heat in index.css).
// the pointer position is written per element in its own coordinates, because chrome misplaces
// a viewport-fixed background once it is clipped to text. fine pointers only, one rAF per frame.
const SELECTOR = "main:not(.post) :is(p:not(.title), h2, .meta, footer a)";

export function startGlow() {
  if (!matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};

  let frame = 0, x = 0, y = 0;
  const paint = () => {
    frame = 0;
    for (const el of document.querySelectorAll(SELECTOR)) {
      const r = el.getBoundingClientRect();
      el.style.setProperty("--gx", x - r.left + "px");
      el.style.setProperty("--gy", y - r.top + "px");
    }
  };
  const move = (e) => {
    x = e.clientX; y = e.clientY;
    document.documentElement.classList.add("glow");
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const leave = () => document.documentElement.classList.remove("glow");
  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", leave);
  return () => {
    removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", leave);
  };
}
