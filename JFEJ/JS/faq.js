document.addEventListener('DOMContentLoaded', () => {
  const searchInput = document.getElementById('faqSearch');
  const categoryButtons = [...document.querySelectorAll('.cat-btn')];
  const faqItems = [...document.querySelectorAll('.faq-item')];
  const emptyState = document.getElementById('emptyState');
  const themeToggle = document.getElementById('themeToggle');
  const copyDemoBtn = document.getElementById('copyDemoBtn');
  const copyStatus = document.getElementById('copyStatus');
  let activeCategory = 'all';

  faqItems.forEach((item) => {
    const button = item.querySelector('.faq-question');
    button.addEventListener('click', () => {
      const isOpen = item.classList.toggle('open');
      button.setAttribute('aria-expanded', String(isOpen));
    });
  });

  const filterFaq = () => {
    const query = searchInput.value.trim().toLocaleLowerCase('fr');
    let visibleCount = 0;
    faqItems.forEach((item) => {
      const matchesCategory = activeCategory === 'all' || item.dataset.category === activeCategory;
      const matchesQuery = !query || item.textContent.toLocaleLowerCase('fr').includes(query);
      item.hidden = !(matchesCategory && matchesQuery);
      if (!item.hidden) visibleCount += 1;
    });
    emptyState.classList.toggle('visible', visibleCount === 0);
  };

  searchInput.addEventListener('input', filterFaq);
  categoryButtons.forEach((button) => {
    button.addEventListener('click', () => {
      activeCategory = button.dataset.category;
      categoryButtons.forEach((categoryButton) => {
        const active = categoryButton === button;
        categoryButton.classList.toggle('active', active);
        categoryButton.setAttribute('aria-pressed', String(active));
      });
      filterFaq();
    });
  });

  document.getElementById('expandAll').addEventListener('click', () => {
    faqItems.filter((item) => !item.hidden).forEach((item) => {
      item.classList.add('open');
      item.querySelector('.faq-question').setAttribute('aria-expanded', 'true');
    });
  });
  document.getElementById('collapseAll').addEventListener('click', () => {
    faqItems.forEach((item) => {
      item.classList.remove('open');
      item.querySelector('.faq-question').setAttribute('aria-expanded', 'false');
    });
  });

  const applyTheme = (isDark) => {
  document.documentElement.classList.toggle('dark-mode', isDark); // couleurs
  document.body.classList.toggle('dark-mode', isDark);
  themeToggle.textContent = isDark ? '☀️ Mode clair' : '🌙 Mode sombre';
  themeToggle.setAttribute('aria-pressed', String(isDark));
};
  applyTheme(localStorage.getItem('JFEJ-theme') === 'dark');
  themeToggle.addEventListener('click', () => {
    const nextDark = !document.body.classList.contains('dark-mode');
    localStorage.setItem('JFEJ-theme', nextDark ? 'dark' : 'light');
    applyTheme(nextDark);
  });

  copyDemoBtn.addEventListener('click', async () => {
    const credentials = 'E-mail : eleve@jfej.fr\nMot de passe : jfej2026';
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(credentials);
      copyStatus.textContent = 'Copié !';
    } catch {
      copyStatus.textContent = 'Copie indisponible : sélectionne les identifiants manuellement.';
    }
    window.setTimeout(() => { copyStatus.textContent = ''; }, 3000);
  });
});
