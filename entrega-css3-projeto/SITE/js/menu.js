document.addEventListener('DOMContentLoaded', function(){
  const toggle = document.getElementById('menuToggle');
  const navLinks = document.querySelector('.nav-links');

  toggle.addEventListener('click', function(e){
    e.stopPropagation();
    const isOpen = navLinks.classList.toggle('show');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile menu when clicking outside
  document.addEventListener('click', function(e){
    if (!e.target.closest('.navbar')) {
      navLinks.classList.remove('show');
      toggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Basic submenu keyboard support
  const dropdowns = document.querySelectorAll('.dropdown');
  dropdowns.forEach(d => {
    const link = d.querySelector('a');
    link.addEventListener('keydown', (ev) => {
      if (ev.key === 'Enter' || ev.key === ' ') {
        ev.preventDefault();
        d.classList.toggle('open');
      }
    });
  });
});
