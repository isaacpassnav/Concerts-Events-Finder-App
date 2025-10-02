export function setupNavbar() {
  const toggler = document.querySelector('.navbar-toggler');
  const collapse = document.querySelector('.navbar-collapse');
  const navLinks = Array.from(document.querySelectorAll('.nav-link'));

  try {
    const raw = window.location.pathname.split('/').pop();
    const current = raw === '' ? 'index.html' : raw;

    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      const linkFile = href.split('/').pop() || '';
      if (linkFile === current || (linkFile === '' && current === 'index.html')) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });
  } catch (err) {
    console.debug('Navbar highlight: ', err);
  }

  if (toggler && collapse) {
    // Ensure proper aria attributes exist
    if (!toggler.hasAttribute('aria-expanded')) toggler.setAttribute('aria-expanded', 'false');
    if (!collapse.hasAttribute('aria-hidden')) collapse.setAttribute('aria-hidden', 'true');

    const openMenu = () => {
      collapse.classList.add('show');
      toggler.setAttribute('aria-expanded', 'true');
      collapse.setAttribute('aria-hidden', 'false');
    };
    const closeMenu = () => {
      collapse.classList.remove('show');
      toggler.setAttribute('aria-expanded', 'false');
      collapse.setAttribute('aria-hidden', 'true');
    };
    const toggleMenu = () => {
      if (collapse.classList.contains('show')) closeMenu();
      else openMenu();
    };

    // Toggle on button click
    toggler.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleMenu();
    });

    // Close menu when a nav-link is clicked (mobile)
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        // Only close if it's currently open (mobile)
        if (collapse.classList.contains('show')) closeMenu();
      });
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && collapse.classList.contains('show')) {
        closeMenu();
        toggler.focus();
      }
    });

    // Close when clicking outside navbar collapse
    document.addEventListener('click', (e) => {
      if (!collapse.contains(e.target) && !toggler.contains(e.target) && collapse.classList.contains('show')) {
        closeMenu();
      }
    });

    // Prevent clicks inside collapse from bubbling to document (so outside click doesn't close immediately)
    collapse.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }
}
