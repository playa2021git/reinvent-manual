// The chapter cards below the introduction are the source of the tour.
(() => {
  const journey = document.querySelector('.journey');
  const cover = journey.querySelector('.cover');
  const landscape = cover.querySelector('.landscape');
  const tour = cover.querySelector('.tour');
  const stops = tour.querySelector('.stops');
  const back = tour.querySelector('.back');
  const forward = tour.querySelector('.forward');
  const play = tour.querySelector('.play');
  const motion = document.querySelector('#motion');
  const photo = document.querySelector('.photo');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const root = document.documentElement;
  const cards = [...document.querySelectorAll('.step-card')];
  const pages = [cover.querySelector('.cover-copy')];
  const plates = [landscape.firstElementChild];
  const labels = ['表紙', ...cards.map(card => card.querySelector('h3').textContent)];
  let active = 0, timer, frame, paused = false;
  try { paused = localStorage.getItem('reinvent-motion') === 'off'; } catch {}

  const pad = n => String(n).padStart(2,'0');
  const action = (node, label, glyph) => {
    node.title = label;
    node.setAttribute('aria-label', label);
    node.textContent = glyph;
  };
  const buttons = labels.map((label, index) => {
    const dot = document.createElement('button');
    action(dot, index ? 'STEP ' + pad(index) + '　' + label : label, index ? pad(index) : '✦');
    dot.addEventListener('click', () => go(index));
    stops.append(dot);
    return dot;
  });
  for (const [i, card] of cards.entries()) {
    const plate = new Image();
    plate.alt = '';
    plate.fetchPriority = 'low';
    plate.src = card.querySelector('img').src;
    landscape.append(plate);
    plates.push(plate);
    const page = document.createElement('div');
    page.className = 'cover-copy chapter';
    page.hidden = true;
    page.innerHTML = '<p class="course"><span></span>STEP ' + pad(i+1) +
      '</p><h2></h2><div class="launch"><button>この手順を開く <span>↗</span></button></div>';
    const title = page.querySelector('h2');
    title.textContent = labels[i+1];
    title.after(card.querySelector('p').cloneNode(true));
    page.querySelector('button').addEventListener('click', () => showStep(i));
    pages.push(page);
    tour.before(page);
  }
  // Keep a stable accessible name even when the opening heading is hidden.
  cover.setAttribute('aria-label', '再発明プロジェクトの紹介');
  cover.removeAttribute('aria-labelledby');
  function select(n) {
    const focusInside = pages[active].contains(document.activeElement);
    plates[active].classList.remove('current');
    pages[active].hidden = true;
    buttons[active].removeAttribute('aria-current');
    active = n;
    plates[n].classList.add('current');
    plates[0].setAttribute('aria-hidden', String(n !== 0));
    pages[n].hidden = false;
    buttons[n].setAttribute('aria-current','step');
    cover.classList.toggle('in-step', n > 0);
    back.disabled = !n;
    action(forward, n === cards.length ? '手順一覧へ' : '次の場面へ', n === cards.length ? '↓' : '→');
    if (focusInside) buttons[n].focus({preventScroll:true});
    if (n === cards.length) stop();
  }
  function trackLength() {
    return journey.offsetHeight - cover.offsetHeight;
  }
  function go(n) {
    if (n > cards.length) {
      document.querySelector('#steps').scrollIntoView({behavior:'instant'});
      return;
    }
    const length = trackLength();
    if (length > 0) {
      window.scrollTo({top: n * length / cards.length, behavior:'instant'});
    }
    select(n);
    queue();
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    action(play,'自動再生','▶');
  }
  document.querySelector(".brand").addEventListener("click", () => select(0));
  back.addEventListener('click', () => go(active-1));
  forward.addEventListener('click', () => go(active+1));
  play.addEventListener('click', () => {
    if (timer) return stop();
    if (active === cards.length) go(0);
    action(play,'再生を止める','Ⅱ');
    timer = setInterval(() => go(active+1), 5400);
  });
  // No wheel or swipe capture. Interacting with the lesson ends autoplay.
  const interrupt = e => { if (timer && !play.contains(e.target)) stop(); };
  for (const type of ['click','keydown','wheel','touchstart']) {
    document.addEventListener(type, interrupt, {passive:true});
  }
  document.addEventListener('visibilitychange',stop);

  function draw() {
    frame = 0;
    const rect = cover.getBoundingClientRect();
    const length = trackLength();
    const phase = length > 0 ? Math.min(1, Math.max(0,scrollY / length)) * cards.length : active;
    const n = Math.round(phase);
    if (n !== active) select(n);
    if (rect.bottom < innerHeight * .8 && timer) stop();
    if (root.classList.contains('still')) return;
    if (rect.bottom > 0) {
      const turn = Math.sin((phase - n) * Math.PI);
      cover.style.setProperty('--zoom', 1.01 + Math.abs(turn) * .095);
    }
    const box = photo.getBoundingClientRect();
    if (box.bottom > 0 && box.top < innerHeight) {
      photo.style.setProperty('--shift', (7 - 14 * box.bottom / (innerHeight + box.height))+'%');
    }
  }
  function queue() { if (!frame) frame = requestAnimationFrame(draw); }
  function setMotion() {
    stop();
    const still = paused || reduce.matches;
    const length = trackLength();
    const priorY = scrollY;
    const below = priorY > length;
    root.classList.toggle('still',still);
    journey.classList.toggle('travel',!still);
    motion.hidden = reduce.matches;
    play.hidden = still;
    action(motion, still ? '動きを再開する' : '動きを止める', still ? '▶' : 'Ⅱ');
    cover.removeAttribute('style');
    photo.removeAttribute('style');
    const distance = trackLength();
    if (length !== distance) {
      window.scrollTo({top:below ? priorY + distance - length : active * distance / cards.length, behavior:'instant'});
    }
    queue();
  }
  motion.addEventListener('click', () => {
    paused = !paused;
    try { localStorage.setItem('reinvent-motion',paused ? 'off' : 'on'); } catch {}
    setMotion();
  });
  window.addEventListener('scroll',queue,{passive:true});
  window.addEventListener('resize',queue);
  reduce.addEventListener('change',setMotion);
  tour.hidden = false;
  select(0);
  setMotion();
})();
