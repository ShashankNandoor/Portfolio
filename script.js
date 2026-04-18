/* =============================================
   script.js — Portfolio JS
   ============================================= */

// ── Custom Cursor ──────────────────────────────
const dot  = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');
let mx = 0, my = 0, rx = 0, ry = 0;

document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });

(function animateCursor() {
  rx += (mx - rx) * 0.14;
  ry += (my - ry) * 0.14;
  if (dot)  { dot.style.left = mx + 'px'; dot.style.top = my + 'px'; }
  if (ring) { ring.style.left = rx + 'px'; ring.style.top = ry + 'px'; }
  requestAnimationFrame(animateCursor);
})();

// Hide cursor when mouse leaves window
document.addEventListener('mouseleave', () => {
  if (dot)  dot.style.opacity = '0';
  if (ring) ring.style.opacity = '0';
});
document.addEventListener('mouseenter', () => {
  if (dot)  dot.style.opacity = '1';
  if (ring) ring.style.opacity = '1';
});


// ── Navbar scroll effect ───────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
  updateActiveNav();
}, { passive: true });


// ── Mobile nav toggle ──────────────────────────
const navToggle = document.getElementById('navToggle');
const navLinks  = document.getElementById('navLinks');

navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.classList.toggle('open', isOpen);
  navToggle.setAttribute('aria-expanded', isOpen);
});

// Close mobile nav on link click
navLinks.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    navLinks.classList.remove('open');
    navToggle.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  });
});


// ── Active nav highlight ───────────────────────
const sections = document.querySelectorAll('section[id]');
const navItems = document.querySelectorAll('.nav-link');

function updateActiveNav() {
  let current = '';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
  });
  navItems.forEach(link => {
    link.classList.toggle('active', link.getAttribute('href') === '#' + current);
  });
}
updateActiveNav();


// ── Typing effect ──────────────────────────────
const phrases = [
  'whoami',
  'Shashank Nandoor',
  'Problem Solver',
  'Student @ VVCE',
  'Arduino Tinkerer',
];
let pIdx = 0, cIdx = 0, deleting = false;
const typingEl = document.getElementById('typingText');

function type() {
  if (!typingEl) return;
  const phrase = phrases[pIdx];
  if (!deleting) {
    typingEl.textContent = phrase.slice(0, ++cIdx);
    if (cIdx === phrase.length) { deleting = true; setTimeout(type, 1800); return; }
  } else {
    typingEl.textContent = phrase.slice(0, --cIdx);
    if (cIdx === 0) {
      deleting = false;
      pIdx = (pIdx + 1) % phrases.length;
      setTimeout(type, 400);
      return;
    }
  }
  setTimeout(type, deleting ? 55 : 90);
}
setTimeout(type, 800);


// ── Scroll reveal ──────────────────────────────
const revealEls = document.querySelectorAll('.reveal-up, .reveal-fade');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// Hero elements reveal on load
window.addEventListener('load', () => {
  document.querySelectorAll('.hero .reveal-up, .hero .reveal-fade').forEach((el, i) => {
    setTimeout(() => el.classList.add('visible'), 200 + i * 150);
  });
});


// ── Smooth scroll for anchor links ────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = target.getBoundingClientRect().top + window.scrollY - 70;
    window.scrollTo({ top: offset, behavior: 'smooth' });
  });
});


// ── Contact form validation & submit ──────────
const form       = document.getElementById('contactForm');
const nameInput  = document.getElementById('formName');
const emailInput = document.getElementById('formEmail');
const msgInput   = document.getElementById('formMessage');
const nameErr    = document.getElementById('nameError');
const emailErr   = document.getElementById('emailError');
const msgErr     = document.getElementById('messageError');
const submitBtn  = document.getElementById('formSubmit');
const btnLoader  = document.getElementById('btnLoader');
const successMsg = document.getElementById('formSuccess');

function validate() {
  let valid = true;

  // Name
  if (!nameInput.value.trim()) {
    nameErr.textContent = '// name is required';
    nameInput.classList.add('error');
    valid = false;
  } else {
    nameErr.textContent = '';
    nameInput.classList.remove('error');
  }

  // Email
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailInput.value.trim()) {
    emailErr.textContent = '// email is required';
    emailInput.classList.add('error');
    valid = false;
  } else if (!emailRe.test(emailInput.value.trim())) {
    emailErr.textContent = '// invalid email format';
    emailInput.classList.add('error');
    valid = false;
  } else {
    emailErr.textContent = '';
    emailInput.classList.remove('error');
  }

  // Message
  if (!msgInput.value.trim()) {
    msgErr.textContent = '// message cannot be empty';
    msgInput.classList.add('error');
    valid = false;
  } else if (msgInput.value.trim().length < 10) {
    msgErr.textContent = '// message too short (min 10 chars)';
    msgInput.classList.add('error');
    valid = false;
  } else {
    msgErr.textContent = '';
    msgInput.classList.remove('error');
  }

  return valid;
}

// Live validation
[nameInput, emailInput, msgInput].forEach(input => {
  input.addEventListener('input', () => {
    if (input.classList.contains('error')) validate();
  });
});

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate()) return;

  // Show loader
  submitBtn.disabled = true;
  btnLoader.classList.add('active');
  submitBtn.querySelector('.btn-text').textContent = 'sending...';

  // Simulate send (replace with real endpoint / mailto fallback)
  await new Promise(r => setTimeout(r, 1800));

  // Build mailto fallback
  const subject = encodeURIComponent('Portfolio Contact from ' + nameInput.value.trim());
  const body = encodeURIComponent(
    `Name: ${nameInput.value.trim()}\nEmail: ${emailInput.value.trim()}\n\n${msgInput.value.trim()}`
  );
  window.location.href = `mailto:nandoorshashank@gmail.com?subject=${subject}&body=${body}`;

  // Reset
  btnLoader.classList.remove('active');
  submitBtn.querySelector('.btn-text').textContent = 'send_message()';
  submitBtn.disabled = false;
  successMsg.classList.add('show');
  successMsg.removeAttribute('aria-hidden');
  form.reset();

  setTimeout(() => {
    successMsg.classList.remove('show');
    successMsg.setAttribute('aria-hidden', 'true');
  }, 5000);
});


// ── Stat counter animation ─────────────────────
const statCards = document.querySelectorAll('.stat-card');

const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target.querySelector('.stat-value');
    if (!el) return;
    const raw = el.textContent.trim();
    const num = parseFloat(raw);
    if (isNaN(num)) return;

    const isDecimal = raw.includes('.');
    const duration  = 1200;
    const start     = performance.now();

    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      const current  = num * eased;
      el.textContent = isDecimal ? current.toFixed(1) : Math.round(current);
      if (progress < 1) requestAnimationFrame(tick);
      else el.textContent = raw;
    }
    requestAnimationFrame(tick);
    counterObserver.unobserve(entry.target);
  });
}, { threshold: 0.5 });

statCards.forEach(c => counterObserver.observe(c));
