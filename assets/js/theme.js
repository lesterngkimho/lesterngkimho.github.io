// Light/dark switcher. The saved choice is applied early by an inline script in each page's <head>,
// so the page never flashes the wrong theme. Without a saved choice, the system setting is used.
// A page can have more than one toggle (the header one, and a copy inside the mobile menu);
// all of them stay in sync.
(function () {
  var btns = document.querySelectorAll('[data-theme-toggle]');
  if (!btns.length) return;
  var root = document.documentElement;
  var mq = window.matchMedia('(prefers-color-scheme: dark)');

  function current() {
    return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light');
  }

  function render() {
    var now = current();
    var next = now === 'dark' ? 'light' : 'dark';
    Array.prototype.forEach.call(btns, function (btn) {
      btn.textContent = 'theme: ' + now;
      btn.setAttribute('aria-label', 'Switch to ' + next + ' theme');
    });
  }

  Array.prototype.forEach.call(btns, function (btn) {
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      render();
    });
  });

  mq.addEventListener('change', render);
  render();
})();
