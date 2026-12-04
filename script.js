// Перед публикацией укажите актуальные контакты кандидата.
const CONTACTS = {
  email: "EMAIL_PLACEHOLDER",
  phone: "PHONE_PLACEHOLDER"
};

const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');
menuToggle?.addEventListener('click', () => {
  const opened = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(opened));
});
mainNav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const emailButton = document.getElementById('emailButton');
if (CONTACTS.email && CONTACTS.email !== 'EMAIL_PLACEHOLDER') {
  emailButton.href = `mailto:${CONTACTS.email}?subject=${encodeURIComponent('Предложение о сотрудничестве')}`;
} else {
  emailButton.addEventListener('click', event => {
    event.preventDefault();
    alert('Контактный адрес электронной почты ещё не добавлен. Укажите его в файле script.js.');
  });
}

document.getElementById('year').textContent = new Date().getFullYear();
const progress = document.getElementById('progress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));
} else {
  document.querySelectorAll('.reveal').forEach(el => el.classList.add('is-visible'));
}
