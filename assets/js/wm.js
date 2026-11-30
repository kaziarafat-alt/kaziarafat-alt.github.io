/* Wordmarks: match the knock-out colour to the section background, then play on view */
(() => {
  const bgOf = el => { for (let e = el; e; e = e.parentElement) { const c = getComputedStyle(e).backgroundColor; if (c && c !== 'rgba(0, 0, 0, 0)' && c !== 'transparent') return c; } return '#F5F1EA'; };
  const all = [...document.querySelectorAll('.wm')];
  all.forEach(w => w.style.setProperty('--wmbg', bgOf(w)));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .3 });
  all.forEach(w => io.observe(w));
})();
