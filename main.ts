const calm: boolean = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function add(tag: string, cls: string, parent: Element): HTMLElement {
  const el = document.createElement(tag);
  el.className = cls;
  parent.appendChild(el);
  return el;
}

// sparkles
const spots: [number, number, string][] = [[2, 55, "#fb6a55"], [70, 16, "#fbbf24"], [92, 72, "#a3e635"], [4, 92, "#22d3ee"], [48, 12, "#a855f7"]];
for (const [x, y, colour] of spots) {
  const star = add("i", "star", document.body);
  star.style.cssText = `left:${x}vw;top:${y}vh;background:${colour}`;
}

// tape on project cards
document.querySelectorAll("article").forEach((card) => add("i", "tape", card));

// wavy lines between sections
document.querySelectorAll("main section:not(:last-child)").forEach((s) => add("div", "wave", s));

if (!calm) {
  // reveal on scroll
  const seen = new IntersectionObserver((entries) => {
    for (const e of entries) if (e.isIntersecting) e.target.classList.remove("hide");
  });
  document.querySelectorAll("article, .tools li, .stats p").forEach((el) => {
    el.classList.add("hide");
    seen.observe(el);
  });

  // cursor ring
  const ring = add("div", "ring", document.body);
  window.addEventListener("pointermove", (e: PointerEvent) => {
    ring.style.transform = `translate(${e.clientX - 18}px, ${e.clientY - 18}px)`;
    ring.style.opacity = "1";
  });
}
