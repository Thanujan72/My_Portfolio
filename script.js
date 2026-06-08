// ── TYPING EFFECT ──
const phrases = [
  "MERN Stack Developer",
  "Full Stack Engineer",
  "React UI Specialist",
  "Node.js Backend Dev",
  "Building the web, one commit at a time"
];

let pi = 0, ci = 0, del = false;
const el = document.getElementById('typed');

function type() {
  const w = phrases[pi];
  if (del) ci--; else ci++;
  el.innerHTML = w.substring(0, ci) + '<span class="cursor">_</span>';
  let t = del ? 45 : 105;
  if (!del && ci === w.length) { t = 2200; del = true; }
  else if (del && ci === 0) { del = false; pi = (pi + 1) % phrases.length; t = 350; }
  setTimeout(type, t);
}
setTimeout(type, 900);

// ── SCROLL REVEAL + SKILL BARS ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('vis');
      e.target.querySelectorAll('.bar-fill').forEach(b => {
        setTimeout(() => b.style.width = b.dataset.l + '%', 200);
      });
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

// ── NAV ACTIVE HIGHLIGHT ON SCROLL ──
const secs = document.querySelectorAll('section[id]');
const links = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  let cur = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 120) cur = s.id; });
  links.forEach(a => {
    a.style.color = a.getAttribute('href') === '#' + cur ? 'var(--cyan)' : '';
  });
}, { passive: true });