/* ==========================================================================
   Victor's Pizza Co. — main.js
   ========================================================================== */

/* ---------- Footer year ---------- */
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();


/* ---------- Mobile navigation ---------- */
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuToggle && nav) {
  const setNavOpen = (open) => {
    nav.classList.toggle('open', open);
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
    menuToggle.textContent = open ? '✕' : '☰';
  };

  menuToggle.addEventListener('click', () => {
    setNavOpen(!nav.classList.contains('open'));
  });

  // Close the menu after tapping a link
  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setNavOpen(false));
  });

  // Close with the Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setNavOpen(false);
  });

  // Reset if the window is resized back to desktop width
  window.addEventListener('resize', () => {
    if (window.innerWidth > 800) setNavOpen(false);
  });
}


/* ---------- Theme music player ---------- */
document.querySelectorAll('[data-player]').forEach((player) => {
  const audio  = player.querySelector('audio');
  const toggle = player.querySelector('.tp-toggle');
  const icon   = player.querySelector('.tp-icon');
  const seek   = player.querySelector('.tp-seek');
  const time   = player.querySelector('.tp-time');
  let scrubbing = false;

  const formatTime = (seconds) => {
    if (!isFinite(seconds)) return '0:00';
    const m = Math.floor(seconds / 60);
    const s = String(Math.floor(seconds % 60)).padStart(2, '0');
    return `${m}:${s}`;
  };

  // Sync the playhead, filled track, and timer with the audio
  const paint = () => {
    const pct = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
    if (!scrubbing) seek.value = pct;
    seek.style.setProperty('--progress', pct + '%');
    time.textContent = formatTime(audio.currentTime);
  };

  const setPlaying = (playing) => {
    icon.textContent = playing ? '❚❚' : '▶';
    toggle.setAttribute('aria-label', playing ? 'Pause theme music' : 'Play theme music');
  };

  toggle.addEventListener('click', () => {
    if (audio.paused) {
      audio.play().catch(() => setPlaying(false));
    } else {
      audio.pause();
    }
  });

  audio.addEventListener('play', () => setPlaying(true));
  audio.addEventListener('pause', () => setPlaying(false));
  audio.addEventListener('timeupdate', paint);
  audio.addEventListener('loadedmetadata', paint);
  audio.addEventListener('ended', () => {
    audio.currentTime = 0;
    setPlaying(false);
    paint();
  });

  // Scrubbing
  seek.addEventListener('pointerdown', () => { scrubbing = true; });
  seek.addEventListener('pointerup', () => { scrubbing = false; });
  seek.addEventListener('input', () => {
    if (!audio.duration) return;
    audio.currentTime = (seek.value / 100) * audio.duration;
    seek.style.setProperty('--progress', seek.value + '%');
    time.textContent = formatTime(audio.currentTime);
  });
});