{
  // antes e depois: a foto segue o dedo, o mouse ou as setas do teclado
  const q = document.getElementById('comparador'), r = document.getElementById('comparar'), fila = document.getElementById('fila');
  let mexeu = false, ini = null;
  const mover = v => { r.value = v; q.style.setProperty('--p', v + '%'); };
  const seguir = e => { const b = q.getBoundingClientRect(); mover(Math.min(100, Math.max(0, (e.clientX - b.left) / b.width * 100))); };
  r.addEventListener('input', () => { mexeu = true; mover(r.value); });
  q.addEventListener('pointerdown', e => { if (e.button) return; mexeu = true; ini = e.clientX; if (e.pointerType === 'mouse') { q.setPointerCapture(e.pointerId); seguir(e); } });
  q.addEventListener('pointermove', e => { if (ini !== null && (e.pointerType === 'mouse' || Math.abs(e.clientX - ini) > 3)) { ini = -1e4; seguir(e); } });
  q.addEventListener('pointerup', e => { if (ini !== null) seguir(e); ini = null; });
  q.addEventListener('pointercancel', () => { ini = null; });
  // ao aparecer, a comparação e a fila se mexem uma vez para mostrar que dá para arrastar
  if (matchMedia('(prefers-reduced-motion:no-preference)').matches) {
    const demo = () => { const t0 = performance.now(), f = t => { if (mexeu) return; const k = Math.min(1, Math.max(0, (t - t0) / 1800)); mover(50 - 24 * Math.sin(k * 2 * Math.PI)); if (k < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); };
    const o = new IntersectionObserver(es => es.forEach(e => { if (!e.isIntersecting) return; o.unobserve(e.target); if (e.target === q) demo(); else if (!fila.scrollLeft) fila.scrollTo({ left: 212, behavior: 'smooth' }); }), { threshold: .5 });
    o.observe(q); o.observe(fila);
  }
}
