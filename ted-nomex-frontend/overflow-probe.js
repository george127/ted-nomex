// overflow-probe.js — paste into DevTools Console at 643px
(function () {
  const W = window.innerWidth;
  const out = [...document.querySelectorAll("*")]
    .filter(el => el.scrollWidth > W + 1)
    .sort((a, b) => b.scrollWidth - a.scrollWidth)
    .slice(0, 10)
    .map(el => ({
      width: el.scrollWidth,
      tag: el.tagName,
      cls: (el.className || el.id || "").toString().slice(0, 70),
      rect: Math.round(el.getBoundingClientRect().width),
    }));
  console.group(`Overflowing elements at ${W}px`);
  out.forEach(o => console.log(`${o.width}px  ${o.tag}  .${o.cls}  (visual: ${o.rect}px)`));
  console.groupEnd();
  return out;
})();