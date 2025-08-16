const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
const yearEl = document.getElementById('year');
const form = document.getElementById('register');
const msg = document.querySelector('.form-msg');

// Year
yearEl.textContent = new Date().getFullYear();

// Mobile nav
navToggle.addEventListener('click', () => {
  navLinks.classList.toggle('open');
});

// Close nav on link
navLinks.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => navLinks.classList.remove('open'));
});

// Autofill event when clicking CTA
Array.from(document.querySelectorAll('[data-event]')).forEach(btn => {
  btn.addEventListener('click', () => {
    const select = form.querySelector('select[name="event"]');
    select.value = btn.dataset.event;
  });
});

// Fake form submit (local demo). Replace with real endpoint if needed.
form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const data = Object.fromEntries(new FormData(form).entries());
  msg.style.color = '#b4fbb4';
  msg.textContent = 'Submitting…';
  try {
    await new Promise(r => setTimeout(r, 600));
    localStorage.setItem('techopedia:lastRegistration', JSON.stringify({ ...data, ts: Date.now() }));
    msg.textContent = 'Registered! Check your email for confirmation.';
    form.reset();
  } catch (err) {
    console.error(err);
    msg.style.color = '#ffb4c4';
    msg.textContent = 'Something went wrong. Please try again.';
  }
});

// Parallax-ish gradient background on canvas
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let w = 0, h = 0, t = 0;
function resize() {
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  w = canvas.width = Math.floor(innerWidth * dpr);
  h = canvas.height = Math.floor(innerHeight * dpr);
  canvas.style.width = innerWidth + 'px';
  canvas.style.height = innerHeight + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
resize();
window.addEventListener('resize', resize);

const sparks = Array.from({ length: 80 }, () => ({
  x: Math.random() * innerWidth,
  y: Math.random() * innerHeight,
  r: 1 + Math.random() * 2,
  s: .2 + Math.random() * .6,
  h: 200 + Math.random() * 160,
}));

function loop() {
  t += 0.016;
  ctx.clearRect(0, 0, innerWidth, innerHeight);

  const grd = ctx.createRadialGradient(
    innerWidth * 0.75 + Math.sin(t * .2) * 80,
    innerHeight * 0.15 + Math.cos(t * .3) * 40,
    60,
    innerWidth * 0.5,
    innerHeight * 0.8,
    Math.max(innerWidth, innerHeight)
  );
  grd.addColorStop(0, 'rgba(124,58,237,0.18)');
  grd.addColorStop(0.5, 'rgba(0,194,255,0.12)');
  grd.addColorStop(1, 'rgba(10,11,28,0.0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, innerWidth, innerHeight);

  sparks.forEach(p => {
    p.x += Math.sin(t * 0.7 + p.h) * p.s;
    p.y -= p.s * 0.6;
    if (p.y < -10) { p.y = innerHeight + 10; p.x = Math.random() * innerWidth; }
    ctx.beginPath();
    ctx.fillStyle = `hsla(${p.h}, 80%, 65%, .5)`;
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  });

  requestAnimationFrame(loop);
}
loop();