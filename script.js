// Portfolio d'Adnane Aarab
const EMAIL = 'adnane1aarab@gmail.com';
const $ = (id) => document.getElementById(id);

// Menu mobile
const menuBtn = $('menuBtn');
const nav = $('nav');
function setMenu(open) {
  nav.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', open);
  menuBtn.textContent = open ? 'Fermer' : 'Menu';
}
menuBtn.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && nav.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
});

// Rubrique en cours dans le menu
const navLinks = [...nav.querySelectorAll('a')];
function markCurrent() {
  const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;
  let current = null;
  navLinks.forEach((link) => {
    if (document.querySelector(link.hash).getBoundingClientRect().top < 160) current = link;
  });
  if (atEnd) current = navLinks[navLinks.length - 1];
  navLinks.forEach((link) => {
    if (link === current) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}
addEventListener('scroll', markCurrent, { passive: true });
markCurrent();

// Projets : filtres et ouverture
const filters = document.querySelectorAll('[data-filter]');
const projects = document.querySelectorAll('[data-category]');
filters.forEach((btn) => btn.addEventListener('click', () => {
  filters.forEach((b) => b.setAttribute('aria-pressed', b === btn));
  projects.forEach((p) => {
    p.hidden = btn.dataset.filter !== 'all' && p.dataset.category !== btn.dataset.filter;
  });
}));
projects.forEach((p) => p.addEventListener('toggle', () => {
  p.querySelector('.see').textContent = p.open ? 'Fermer' : 'Voir le projet';
}));

// Copier l'email
let toastTimer;
function showToast(text) {
  $('toast').textContent = text;
  $('toast').classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => $('toast').classList.remove('show'), 3500);
}
$('copyEmailBtn').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    showToast('Email copié');
  } catch {
    showToast('Copie impossible. Mon email : ' + EMAIL);
  }
});

// Formulaire : prépare un vrai email dans la messagerie du visiteur
const form = $('contactForm');
const rules = {
  name: (v) => v !== '',
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v),
  message: (v) => v !== '',
};
function check(id) {
  const ok = rules[id]($(id).value.trim());
  $(id).setAttribute('aria-invalid', !ok);
  $(id + 'Error').hidden = ok;
  return ok;
}
Object.keys(rules).forEach((id) => $(id).addEventListener('input', () => {
  if ($(id).getAttribute('aria-invalid') === 'true') check(id);
}));
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const wrong = Object.keys(rules).filter((id) => !check(id));
  if (wrong.length) { $('formStatus').hidden = true; $(wrong[0]).focus(); return; }

  const name = $('name').value.trim();
  const subject = encodeURIComponent('Message de ' + name + ' via le portfolio');
  const body = encodeURIComponent($('message').value.trim() + '\n\n' + name + '\n' + $('email').value.trim());
  $('gmailLink').href = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=${subject}&body=${body}`;
  $('formStatus').hidden = false;
  location.href = `mailto:${EMAIL}?subject=${subject}&body=${body}`;
});
