// clip loops: load when they scroll into view, play only while on screen. reduced motion: stills only.
(function(){
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hero = document.querySelector('.hero-vid');
  if (hero && still) { hero.removeAttribute('autoplay'); hero.pause(); }
  const vids = document.querySelectorAll('video[data-lazy]');
  if (still || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) {
      if (v.dataset.lazy) { v.src = v.dataset.lazy; delete v.dataset.lazy; }
      v.play().catch(() => {});
    } else if (!v.paused) v.pause();
  }), {rootMargin: '120px'});
  vids.forEach(v => io.observe(v));
})();
