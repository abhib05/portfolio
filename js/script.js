// Rubik's cube backdrop
(function buildRubiksCube() {
  const scene = document.getElementById('cubeScene');
  if (!scene) return;
  const colors = ['#ffffff', '#ffd500', '#b71234', '#ff5800', '#0051ba', '#009b48'];
  const faces = ['front', 'back', 'right', 'left', 'top', 'bottom'];
  const cube = document.createElement('div');
  cube.className = 'rubiks-cube';
  faces.forEach(face => {
    const faceEl = document.createElement('div');
    faceEl.className = `cube-face face-${face}`;
    for (let i = 0; i < 9; i++) {
      const sticker = document.createElement('div');
      sticker.className = 'sticker';
      sticker.style.background = colors[Math.floor(Math.random() * colors.length)];
      faceEl.appendChild(sticker);
    }
    cube.appendChild(faceEl);
  });
  scene.appendChild(cube);
})();

// Nav scroll state
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 10);
});

// Mobile nav toggle
const navToggle = document.getElementById('navToggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});
navLinks.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      io.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
revealEls.forEach(el => io.observe(el));
