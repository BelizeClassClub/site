// Page behavior: scroll reveals, counters, word-by-word statement, header state, carousel drag, copy e-mail.
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Reveal on scroll */
const reveal = (el: Element) => el.classList.add('in');
if (reduce) {
  document.querySelectorAll('.reveal').forEach(reveal);
} else {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { reveal(e.target); io.unobserve(e.target); }
    }),
    { threshold: 0.18, rootMargin: '0px 0px -8% 0px' },
  );
  document.querySelectorAll('.reveal').forEach(el => io.observe(el));
}

/* Count-up numbers (the final value is in the HTML, so no-JS shows it too) */
const countUp = (el: HTMLElement) => {
  const to = Number(el.dataset.count);
  const t0 = performance.now();
  const step = (now: number) => {
    const p = Math.min(1, (now - t0) / 1400);
    el.textContent = String(Math.round(to * (1 - Math.pow(1 - p, 3))));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};
if (!reduce) {
  const cio = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) { countUp(e.target as HTMLElement); cio.unobserve(e.target); }
    }),
    { threshold: 0.6 },
  );
  document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => { el.textContent = '0'; cio.observe(el); });
}

/* Statement that lights up word by word while scrolling */
const statements = reduce ? [] : [...document.querySelectorAll<HTMLElement>('[data-words]')].map(el => {
  const words = (el.textContent ?? '').trim().split(/\s+/);
  el.replaceChildren(...words.flatMap((w, i) => {
    const s = document.createElement('span');
    s.className = 'w';
    s.textContent = w;
    return i ? [document.createTextNode(' '), s] : [s];
  }));
  return { el, spans: [...el.querySelectorAll<HTMLElement>('.w')] };
});

/* Scroll-linked state: solid header after the hero, progress bar, rotating watermark, statement words */
const header = document.querySelector<HTMLElement>('[data-header]');
const progress = document.querySelector<HTMLElement>('[data-progress]');
const hero = document.querySelector<HTMLElement>('[data-hero]');
const spinners = [...document.querySelectorAll<HTMLElement>('[data-spin]')];
let ticking = false;
const onScroll = () => {
  ticking = false;
  const y = scrollY;
  const vh = innerHeight;
  header?.classList.toggle('scrolled', y > Math.max(30, (hero?.offsetHeight ?? 0) - 80));
  if (progress) progress.style.transform = `scaleX(${y / Math.max(1, document.documentElement.scrollHeight - vh)})`;
  for (const el of spinners) {
    const r = el.getBoundingClientRect();
    el.style.setProperty('--p', ((vh - r.top) / (vh + r.height)).toFixed(3));
  }
  for (const { el, spans } of statements) {
    const r = el.getBoundingClientRect();
    const lit = Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (r.height + vh * 0.3))) * spans.length;
    spans.forEach((s, i) => { s.style.opacity = String(Math.min(1, Math.max(0.16, lit - i + 0.16))); });
  }
};
addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
addEventListener('resize', onScroll);
onScroll();

/* Carousel: arrows, progress bar, and mouse drag with fling (touch keeps native swipe) */
document.querySelectorAll<HTMLElement>('[data-scroll]').forEach(btn => btn.addEventListener('click', () => {
  const track = document.getElementById(btn.dataset.target ?? '');
  const card = track?.firstElementChild as HTMLElement | null;
  if (!track || !card) return;
  track.scrollBy({ left: Number(btn.dataset.scroll) * (card.offsetWidth + 16), behavior: reduce ? 'auto' : 'smooth' });
}));

document.querySelectorAll<HTMLElement>('[data-drag]').forEach(track => {
  const bar = document.getElementById(track.dataset.bar ?? '')?.firstElementChild as HTMLElement | null;
  const updateBar = () => {
    if (!bar) return;
    const max = track.scrollWidth - track.clientWidth;
    const size = Math.min(100, (track.clientWidth / track.scrollWidth) * 100);
    bar.style.setProperty('--size', `${size}%`);
    bar.style.setProperty('--pos', `${max > 0 ? (track.scrollLeft / max) * (100 - size) : 0}%`);
  };
  track.addEventListener('scroll', updateBar, { passive: true });
  addEventListener('resize', updateBar);
  updateBar();

  let down = false, moved = false, startX = 0, startLeft = 0, lastX = 0, lastT = 0, v = 0;
  track.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; v = 0;
    startX = lastX = e.clientX; startLeft = track.scrollLeft; lastT = performance.now();
  });
  addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; track.classList.add('dragging'); }
    if (!moved) return;
    track.scrollLeft = startLeft - dx;
    const now = performance.now();
    v = (e.clientX - lastX) / Math.max(1, now - lastT);
    lastX = e.clientX; lastT = now;
  });
  addEventListener('pointerup', () => {
    if (!down) return;
    down = false;
    if (!moved) return;
    track.classList.remove('dragging');
    if (Math.abs(v) > 0.2) track.scrollBy({ left: -v * 320, behavior: reduce ? 'auto' : 'smooth' });
  });
  // A drag must not count as a click on whatever is under the cursor.
  track.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
  track.addEventListener('dragstart', e => e.preventDefault());
});

/* Copy e-mail */
document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach(btn => btn.addEventListener('click', async () => {
  try { await navigator.clipboard.writeText(btn.dataset.copy ?? ''); } catch { return; }
  const old = btn.textContent;
  btn.textContent = 'Copiado!';
  setTimeout(() => { btn.textContent = old; }, 1600);
}));
