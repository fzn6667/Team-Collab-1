document.addEventListener('DOMContentLoaded', () => {
  // 1. Navbar Active Pill Switching
  const navItems = document.querySelectorAll('.nav-item');

  navItems.forEach((item) => {
    item.addEventListener('click', () => {
      navItems.forEach((link) => link.classList.remove('active'));
      item.classList.add('active');
    });
  });

  // 2. Language Toggle (EN / اردو) for Hero Section
  const langToggleBtn = document.getElementById('langToggle');
  let currentLang = 'en';

  langToggleBtn.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'ur' : 'en';

    const translatableElements = document.querySelectorAll('[data-en][data-ur]');
    translatableElements.forEach((el) => {
      el.textContent = el.getAttribute(`data-${currentLang}`);
    });
  });
});