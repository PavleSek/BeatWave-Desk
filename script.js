// ===== EDIT YOUR SETTINGS HERE =====
const CONFIG = {
  owner: 'PavleSek',
  repo: 'BeatWave-Desk',
  releasesUrl: '',
  version: '',
  screenshots: {
    hero: 'assets/images/Home_screen.png',
    0: 'assets/images/Home_screen.png',
    1: 'assets/images/Platlist_screen.png',
    2: 'assets/images/Statistics_screen.png',
    3: 'assets/images/Miniplayer_screen.png'
  }
};
// ===================================

const owner = CONFIG.owner || (location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : '');
const repoUrl = owner ? `https://github.com/${owner}/${CONFIG.repo}` : '';
const urls = { repo: repoUrl, download: CONFIG.releasesUrl || (repoUrl && repoUrl + '/releases/latest') };
document.querySelectorAll('[data-link]').forEach(a => { if (urls[a.dataset.link]) a.href = urls[a.dataset.link]; });
if (CONFIG.version) document.getElementById('version').textContent = CONFIG.version;
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-shot]').forEach(figure => {
  const src = CONFIG.screenshots[figure.dataset.shot];
  if (!src) return;
  const img = new Image();
  img.alt = 'BeatWave Desk: ' + (figure.querySelector('figcaption')?.textContent || 'main window');
  img.loading = 'lazy';
  img.onload = () => {
    const frame = figure.querySelector('.frame');
    frame.querySelector('span')?.remove();
    frame.classList.add('filled');
  };
  img.onerror = () => img.remove();
  img.src = src;
  figure.querySelector('.frame').append(img);
});

const menu = document.getElementById('menu'), links = document.getElementById('links');
const setMenu = open => { menu.setAttribute('aria-expanded', open); links.classList.toggle('open', open); };
menu.onclick = () => setMenu(menu.getAttribute('aria-expanded') !== 'true');
links.onclick = e => { if (e.target.closest('a')) setMenu(false); };
addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

// Stop the wave animation while the hero is off screen.
const hero = document.querySelector('.hero');
if ('IntersectionObserver' in window)
  new IntersectionObserver(([e]) => hero.classList.toggle('paused', !e.isIntersecting)).observe(hero);
