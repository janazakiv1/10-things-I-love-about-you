import { useEffect } from 'react';

export const AR = /[\u0600-\u06FF]/;
const COLORS = ['#E8B8C0', '#F4DDE2', '#B9957B', '#963F4B'];

/** Palette-only SVG placeholder, used until a real photo `src` is set. */
export function placeholder(i, w = 800, h = 1000) {
  const c = COLORS[i % COLORS.length];
  const d = c === '#963F4B' ? '#F4DDE2' : '#684638';
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'><rect width='100%' height='100%' fill='${c}'/><circle cx='${w * .5}' cy='${h * .42}' r='${Math.min(w, h) * .14}' fill='none' stroke='${d}' stroke-width='3'/><text x='50%' y='${h * .66}' text-anchor='middle' font-family='Courier New,monospace' font-size='${w * .045}' fill='${d}'>YOUR PHOTO HERE</text></svg>`;
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
}

/** Fades elements with the `.reveal` class in as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: .12 });
    document.querySelectorAll('.reveal').forEach((el, i) => { el.style.transitionDelay = (i % 3) * 80 + 'ms'; io.observe(el); });
    return () => io.disconnect();
  }, []);
}

/** Any element whose own text is Arabic becomes RTL with joined-letter styling (see [lang="ar"] in styles.css). */
export function useArabicSupport() {
  useEffect(() => {
    const root = document.getElementById('root');
    const mark = () => root.querySelectorAll('*').forEach(el => {
      const own = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.textContent).join('');
      const ar = AR.test(own);
      if (ar && el.lang !== 'ar') { el.lang = 'ar'; el.dir = 'rtl'; }
      else if (!ar && el.lang === 'ar') { el.removeAttribute('lang'); el.removeAttribute('dir'); }
    });
    let f;
    const mo = new MutationObserver(() => { cancelAnimationFrame(f); f = requestAnimationFrame(mark); });
    mo.observe(root, { childList: true, subtree: true, characterData: true });
    mark();
    return () => mo.disconnect();
  }, []);
}
