(function () {
  'use strict';

  /* Theme toggle */
  var themeBtn = document.querySelector('[data-theme-toggle]');
  if (themeBtn) {
    var syncThemeLabel = function (theme) {
      themeBtn.setAttribute(
        'aria-label',
        theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'
      );
    };

    syncThemeLabel(document.documentElement.dataset.theme || 'light');

    themeBtn.addEventListener('click', function () {
      var next =
        document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* Storage unavailable */
      }
      syncThemeLabel(next);
    });
  }

  /* Mobile navigation drawer */
  var menuBtn = document.querySelector('[data-menu-toggle]');
  var mobileNav = document.getElementById('mobile-nav');
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener('click', function () {
      var expanded = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!expanded));
      mobileNav.hidden = expanded;
    });
  }
})();
