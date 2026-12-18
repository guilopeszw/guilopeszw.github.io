// tracks the pointer in viewport coords so muted text can brighten around it (see .heat in index.css).
// fine pointers only, never under reduced motion; one rAF write per frame.
export function startGlow() {
  const fine = matchMedia("(hover: hover) and (pointer: fine)");
  const still = matchMedia("(prefers-reduced-motion: reduce)");
  if (!fine.matches || still.matches) return () => {};

  const root = document.documentElement;
  let frame = 0, x = -999, y = -999;
  const paint = () => {
    frame = 0;
    root.style.setProperty("--gx", x + "px");
    root.style.setProperty("--gy", y + "px");
  };
  const move = (e) => {
    x = e.clientX; y = e.clientY;
    root.classList.add("glow");
    if (!frame) frame = requestAnimationFrame(paint);
  };
  const leave = () => root.classList.remove("glow");
  addEventListener("pointermove", move, { passive: true });
  document.addEventListener("pointerleave", leave);
  return () => {
    removeEventListener("pointermove", move);
    document.removeEventListener("pointerleave", leave);
  };
}
