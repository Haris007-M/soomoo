// "Add to bag" motion: a small copy of the jacket lifts off its photo, arcs up to the bag icon in the navbar
// and the icon gives a little bump. Transform and opacity only; skipped for reduced motion.
// Photos are marked with [data-fly-source], the navbar bag links with [data-bag-target].

const SIZE = 200; // widest the flying jacket starts, in px
const END = 26; // its width when it lands on the icon

const visible = (el: Element) => el.getBoundingClientRect().width > 0;
const clamp = (n: number, lo: number, hi: number) => Math.min(Math.max(n, lo), Math.max(lo, hi));

export function flyToBag(source: Element | null) {
  if (!source || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  // Desktop and mobile each have a bag link; only one is on screen.
  const target = [...document.querySelectorAll("[data-bag-target]")].find(visible);
  // The second photo is the jacket laid flat, which reads best when tiny.
  const imgs = [...source.querySelectorAll("img")];
  const img = [imgs[1], imgs[0]].find((i) => i?.complete && i.naturalWidth > 0);
  if (!target || !img) return;

  const s = source.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const w = Math.min(s.width, SIZE);
  const h = (w * 4) / 3;
  // Start at the photo, or at the nearest screen edge when it is scrolled out of view.
  const x0 = clamp(s.left + s.width / 2, w / 2, window.innerWidth - w / 2);
  const y0 = clamp(s.top + s.height / 2, h / 2, window.innerHeight - h / 2);
  const dx = t.left + t.width / 2 - x0;
  const dy = t.top + t.height / 2 - y0;

  // Two layers with different easing, so the path is an arc rather than a straight line.
  const outer = document.createElement("div");
  outer.setAttribute("aria-hidden", "true");
  outer.className = "fly";
  outer.style.cssText = `left:${x0 - w / 2}px;top:${y0 - h / 2}px;width:${w}px;height:${h}px`;
  const pic = document.createElement("img");
  pic.src = img.currentSrc || img.src;
  pic.alt = "";
  outer.append(pic);
  document.body.append(outer);

  const duration = 950;
  const end = END / w;
  outer.animate({ transform: ["translateX(0)", `translateX(${dx}px)`] }, { duration, easing: "cubic-bezier(.5,0,.7,1)", fill: "forwards" });
  const fall = pic.animate(
    [
      { transform: "translateY(0) scale(.85)", opacity: 0 },
      { transform: "translateY(-14px) scale(1)", opacity: 1, offset: 0.2, easing: "cubic-bezier(.45,0,.3,1)" },
      { transform: `translateY(${dy}px) scale(${end}) rotate(14deg)`, opacity: 1, offset: 0.96 },
      { transform: `translateY(${dy}px) scale(${end * 0.5}) rotate(14deg)`, opacity: 0 },
    ],
    { duration, fill: "forwards" },
  );
  fall.onfinish = () => {
    outer.remove();
    target.animate({ scale: ["1", "1.18", "0.96", "1"] }, { duration: 420, easing: "ease-out" });
  };
  fall.oncancel = () => outer.remove();
}
