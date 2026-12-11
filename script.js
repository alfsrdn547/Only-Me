document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menuToggle');
  const navLinks = document.getElementById('navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      menuToggle.setAttribute('aria-expanded', String(navLinks.classList.contains('open')));
    });

    navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const filterTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.dataset.filter;

      skillCards.forEach(card => {
        const isVisible = filterValue === 'all' || card.dataset.category === filterValue;
        card.hidden = !isVisible;
      });
    });
  });

  const projectTabs = document.querySelectorAll('.project-tab');
  const projectCards = document.querySelectorAll('.project-card');

  projectTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      projectTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.dataset.projectFilter;
      projectCards.forEach(card => {
        card.hidden = !(filterValue === 'all' || card.dataset.category === filterValue);
      });
    });
  });

  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMsg');

  function showToast(message) {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    window.setTimeout(() => toast.classList.remove('show'), 2800);
  }

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = document.getElementById('emailText')?.textContent.trim();
      if (!email) return;

      try {
        await navigator.clipboard.writeText(email);
        showToast('Email berhasil disalin!');
      } catch {
        showToast(email);
      }
    });
  }

  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', event => {
      event.preventDefault();

      const name = document.getElementById('name')?.value.trim();
      const email = document.getElementById('email')?.value.trim();
      const message = document.getElementById('message')?.value.trim();
      const subject = encodeURIComponent(`Pesan dari ${name || 'Pengunjung'}`);
      const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:alfisyahrinramadan547@gmail.com?subject=${subject}&body=${body}`;
    });
  }
});