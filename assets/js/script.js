document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const offcanvas = document.getElementById('offcanvasMenu');
  const menuClose = document.getElementById('menuClose');
  const backdrop = document.getElementById('backdrop');

  // Sticky header background on scroll
  const handleScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', handleScroll, { passive: true });

  // Offcanvas menu
  const toggleMenu = (open) => {
    offcanvas.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    offcanvas.setAttribute('aria-hidden', String(!open));
  };
  menuToggle.addEventListener('click', () => toggleMenu(true));
  menuClose.addEventListener('click', () => toggleMenu(false));
  backdrop.addEventListener('click', () => toggleMenu(false));

  // Close overlays on Escape key
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      toggleMenu(false);
    }
  });
});