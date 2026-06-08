// ── SCROLL REVEAL ──
const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('vis');
  });
}, { threshold: 0.12 });
document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

// ── FORM VALIDATION & SUBMIT ──
const form       = document.getElementById('contactForm');
const successMsg = document.getElementById('successMsg');
const sendBtn    = document.getElementById('sendBtn');

form.addEventListener('submit', async function(e) {
  e.preventDefault();
  clearErrors();

  const name = document.getElementById('fname').value.trim();
  const email = document.getElementById('femail').value.trim();
  const subject = document.getElementById('fsubject').value.trim();
  const message = document.getElementById('fmessage').value.trim();

  let valid = true;
  if (!name) { showError('fnameErr', 'Please enter your name'); valid = false; }
  if (!email || !isValidEmail(email)) { showError('femailErr', 'Please enter a valid email'); valid = false; }
  if (!subject) { showError('fsubjectErr', 'Please enter a subject'); valid = false; }
  if (!message || message.length < 10) { showError('fmessageErr', 'Message must be at least 10 characters'); valid = false; }
  if (!valid) return;

  sendBtn.textContent = 'sending...';
  sendBtn.disabled = true;

  try {
    const response = await fetch(form.action, {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });
    if (response.ok) {
      form.reset();
      successMsg.classList.add('show');
      setTimeout(() => successMsg.classList.remove('show'), 5000);
    } else {
      alert('Oops! Something went wrong. Please try again.');
    }
  } catch (err) {
    alert('Network error. Please try again.');
  } finally {
    sendBtn.textContent = 'send_message()';
    sendBtn.disabled = false;
  }
});
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showError(id, msg) {
  const el = document.getElementById(id);
  if (el) { el.textContent = msg; el.style.display = 'block'; }
}

function clearErrors() {
  document.querySelectorAll('.field-err').forEach(e => {
    e.textContent = '';
    e.style.display = 'none';
  });
  successMsg.classList.remove('show');
}