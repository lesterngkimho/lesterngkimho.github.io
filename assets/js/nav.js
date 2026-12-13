// Mobile menu. Below 900px the main nav is hidden behind the hamburger button and opened on tap.
// On wider screens the button is hidden by CSS and the full list is always visible, so this only
// has to reset the open state when the window grows past the breakpoint.
(function () {
  var header = document.querySelector('.site-header');
  var btn = document.querySelector('[data-nav-toggle]');
  if (!header || !btn) return;
  var wide = window.matchMedia('(min-width: 900px)');

  function setOpen(open) {
    header.classList.toggle('nav-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  function isOpen() {
    return header.classList.contains('nav-open');
  }

  btn.addEventListener('click', function () {
    setOpen(!isOpen());
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) {
      setOpen(false);
      btn.focus();
    }
  });

  document.addEventListener('click', function (e) {
    if (isOpen() && !header.contains(e.target)) setOpen(false);
  });

  wide.addEventListener('change', function () {
    setOpen(false);
  });
})();
