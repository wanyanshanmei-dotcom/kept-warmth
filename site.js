const players = [...document.querySelectorAll('main audio, main video[controls]')];
for (const player of players) {
  player.addEventListener('play', () => {
    for (const other of players) if (other !== player) other.pause();
  });
}

const filmGallery = document.querySelector('[data-film-gallery]');
if (filmGallery) {
  const picker = filmGallery.querySelector('.film-picker');
  const tabs = [...picker.querySelectorAll('[role="tab"]')];
  const panels = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));

  function selectFilm(index, updateHash = false) {
    tabs.forEach((tab, i) => {
      const selected = i === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      panels[i].hidden = !selected;
      if (!selected) panels[i].querySelector('video').pause();
    });
    if (updateHash) history.replaceState(history.state, '', '#' + panels[index].id);
  }

  function showLinkedFilm() {
    const index = panels.findIndex(panel => '#' + panel.id === location.hash);
    if (index !== -1) selectFilm(index);
  }

  tabs.forEach((tab, index) => {
    panels[index].setAttribute('role', 'tabpanel');
    panels[index].setAttribute('aria-labelledby', tab.id);
    tab.addEventListener('click', () => selectFilm(index, true));
    tab.addEventListener('keydown', event => {
      const choices = {
        ArrowLeft: (index + tabs.length - 1) % tabs.length,
        ArrowRight: (index + 1) % tabs.length,
        Home: 0,
        End: tabs.length - 1,
      };
      const choice = choices[event.key];
      if (choice === undefined) return;
      event.preventDefault();
      selectFilm(choice, true);
      tabs[choice].focus();
    });
  });
  selectFilm(0);
  showLinkedFilm();
  window.addEventListener('hashchange', showLinkedFilm);
  filmGallery.classList.add('has-picker');
  picker.hidden = false;
}

const background = document.querySelector('.opening-film');
const backgroundToggle = document.querySelector('.opening-film-toggle');
if (background && backgroundToggle) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let wantsPlayback = !reducedMotion.matches && !navigator.connection?.saveData;
  let inView = false;

  function syncBackground() {
    if (!wantsPlayback || !inView || document.hidden) {
      background.pause();
      return;
    }
    if (!background.hasAttribute('src')) background.src = background.dataset.src;
    background.play().catch(error => {
      if (error.name !== 'AbortError') wantsPlayback = false;
    });
  }

  background.addEventListener('play', () => {
    backgroundToggle.textContent = 'Pause background';
  });
  background.addEventListener('pause', () => {
    backgroundToggle.textContent = 'Play background';
  });
  backgroundToggle.addEventListener('click', () => {
    wantsPlayback = !wantsPlayback;
    syncBackground();
  });
  reducedMotion.addEventListener('change', event => {
    if (event.matches) wantsPlayback = false;
    syncBackground();
  });
  document.addEventListener('visibilitychange', syncBackground);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting;
    syncBackground();
  }, {threshold: 0.15}).observe(background);
  backgroundToggle.hidden = false;
}

const warmthCanvas = document.querySelector('.warmth-canvas');
if (warmthCanvas) {
  async function mountWarmthPreview() {
    const slider = document.querySelector('.warmth-slider');
    const output = document.querySelector('.warmth-count');
    const photo = new Image();
    photo.src = warmthCanvas.dataset.photo;
    await photo.decode();

    const count = Number(slider.max);
    const { create, draw } = window.WarmthVoronoi;
    const portrait = create(photo, count);
    const order = portrait.seeds.map(([x, y], region) => ({x, y, region}))
      .sort((a, b) => a.x - b.x || a.y - b.y)
      .map(seed => seed.region);
    let pendingFrame = null;

    function render() {
      pendingFrame = null;
      const lit = Number(slider.value);
      draw(warmthCanvas, portrait, order.slice(0, lit));
      output.value = `${lit} / ${count} areas lit`;
      slider.setAttribute('aria-valuetext', output.value);
    }

    slider.addEventListener('input', () => {
      if (pendingFrame === null) pendingFrame = requestAnimationFrame(render);
    });

    render();
    document.querySelector('.warmth-poster').hidden = true;
    warmthCanvas.hidden = false;
    document.querySelector('.warmth-portrait-caption').hidden = false;
  }

  mountWarmthPreview().catch(error => console.warn('The interactive preview is unavailable.', error));
}
