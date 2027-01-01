(() => {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Process loop: five steps on a ring, a dot travels round and lights each one
  (() => {
    const loop = document.getElementById('loop');
    const dot = document.getElementById('loopDot');
    if (!loop || !dot) return;
    const names = ['Scope', 'Build', 'Evaluate', 'Deploy', 'Demo'];
    const C = 160, R = 115, nodes = [];
    names.forEach((n, i) => {
      const a = -Math.PI / 2 + i * 2 * Math.PI / names.length;
      const el = document.createElement('div');
      el.className = 'loop-node';
      el.style.left = ((C + Math.cos(a) * R) / 320 * 100) + '%';
      el.style.top = ((C + Math.sin(a) * R) / 320 * 100) + '%';
      el.innerHTML = `<small>0${i + 1}</small><b>${n}</b>`;
      loop.appendChild(el);
      nodes.push({ a, el });
    });
    const PERIOD = 9000, TAU = Math.PI * 2, t0 = performance.now();
    const frame = (now) => {
      const a = -Math.PI / 2 + ((now - t0) % PERIOD) / PERIOD * TAU;
      dot.setAttribute('cx', (C + Math.cos(a) * R).toFixed(1));
      dot.setAttribute('cy', (C + Math.sin(a) * R).toFixed(1));
      nodes.forEach(n => {
        const d = (((a - n.a) % TAU) + TAU) % TAU;
        n.el.classList.toggle('on', d < 0.9);
      });
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  })();

  // Reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el, i) => {
      el.style.transitionDelay = (el.closest('.hero') ? i * 70 : 0) + 'ms';
      io.observe(el);
    });
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  // Scroll: active nav link
  const sections = [...document.querySelectorAll('main > section[id]')];

  const topbar = document.querySelector('.topbar');
  const navLinks = [...document.querySelectorAll('.nav a')];
  function onScroll() {
    const y = window.scrollY;
    topbar.classList.toggle('scrolled', y > 10);
    const max = document.documentElement.scrollHeight - window.innerHeight;

    const mid = window.innerHeight * 0.4;
    let active = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= mid) active = i; });
    if (max - y < 40) active = sections.length - 1;
    const activeId = sections[active] && sections[active].id;
    navLinks.forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + activeId));
  }
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(() => { onScroll(); ticking = false; }); }
  }, { passive: true });
  window.addEventListener('resize', onScroll);
  onScroll();
})();

/* projects slider */
(() => {
  const track = document.getElementById('projects-track');
  const prev = document.getElementById('projPrev');
  const next = document.getElementById('projNext');
  if (!track || !prev || !next) return;
  const step = () => {
    const card = track.querySelector('.project');
    return card ? card.getBoundingClientRect().width + 24 : track.clientWidth;
  };
  const update = () => {
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
  };
  prev.addEventListener('click', () => track.scrollBy({ left: -step() }));
  next.addEventListener('click', () => track.scrollBy({ left: step() }));
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();