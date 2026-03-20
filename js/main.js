// Scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('in'), i * 80);
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.07 });
document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Active nav
const secs = document.querySelectorAll('section[id]');
const nls = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
  let current = '';
  secs.forEach(s => { if (window.scrollY >= s.offsetTop - 90) current = s.id; });
  nls.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + current));
}, { passive: true });

// Contact form
const form = document.getElementById('contact-form');
const fstatus = document.getElementById('form-status');
form.addEventListener('submit', async function(e) {
  e.preventDefault();
  const btn = form.querySelector('button');
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.6';
  try {
    const data = Object.fromEntries(new FormData(form));
    const res = await fetch('/api/contact', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: { 'Content-Type': 'application/json' }
    });
    if (res.ok) {
      fstatus.textContent = 'Sent — I will be in touch soon.';
      fstatus.style.color = 'var(--slate)';
      form.reset();
    } else {
      fstatus.textContent = 'Something went wrong. Email me at ralmg24@gmail.com';
      fstatus.style.color = '#a06050';
    }
  } catch (err) {
    fstatus.textContent = 'Network error. Email me at ralmg24@gmail.com';
    fstatus.style.color = '#a06050';
  }
  btn.textContent = 'Send message';
  btn.style.opacity = '1';
});