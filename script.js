const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = $('#menuToggle');
  const navLinks = $('#navLinks');

  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      const open = navLinks.classList.toggle('hidden') === false;
      navLinks.classList.toggle('flex', open);
      menuToggle.setAttribute('aria-expanded', String(open));
    });

    $$('a', navLinks).forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.add('hidden');
        navLinks.classList.remove('flex');
        menuToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Filter proyek
  const projectTabs = $$('.project-tab');
  const projectCards = $$('.project-card');
  const activeClass = ['bg-gradient-to-r', 'from-indigo-500', 'to-sky-400', 'text-white'];
  const idleClass = ['border', 'border-white/10', 'bg-white/5', 'text-slate-400'];

  projectTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      projectTabs.forEach(t => {
        t.classList.remove(...activeClass);
        t.classList.add(...idleClass);
      });
      tab.classList.remove(...idleClass);
      tab.classList.add(...activeClass);

      const filter = tab.dataset.projectFilter;
      projectCards.forEach(card => {
        card.hidden = !(filter === 'all' || card.dataset.category === filter);
      });
    });
  });

  // Toast
  const toast = $('#toastNotification');
  const toastMsg = $('#toastMsg');

  const showToast = message => {
    if (!toast || !toastMsg) return;
    toastMsg.textContent = message;
    toast.classList.remove('translate-y-4', 'opacity-0');
    toast.classList.add('translate-y-0', 'opacity-100');
    clearTimeout(showToast.timer);
    showToast.timer = setTimeout(() => {
      toast.classList.add('translate-y-4', 'opacity-0');
      toast.classList.remove('translate-y-0', 'opacity-100');
    }, 2600);
  };

  $('#copyEmailBtn')?.addEventListener('click', async () => {
    const email = $('#emailText')?.textContent.trim();
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      showToast('Email berhasil disalin!');
    } catch {
      showToast(email);
    }
  });

  $('#contactForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const name = $('#name')?.value.trim();
    const email = $('#email')?.value.trim();
    const message = $('#message')?.value.trim();
    const subject = encodeURIComponent(`Pesan dari ${name || 'Pengunjung'}`);
    const body = encodeURIComponent(`Nama: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:alfisyahrinramadan547@gmail.com?subject=${subject}&body=${body}`;
  });

  $('#newsletterForm')?.addEventListener('submit', event => {
    event.preventDefault();
    showToast('Terima kasih! Email kamu sudah tercatat.');
    event.target.reset();
  });
});
