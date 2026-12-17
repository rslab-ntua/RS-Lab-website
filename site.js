// Main menu: dropdowns on desktop, collapsible panel on small screens.
(function () {
  var nav = document.querySelector('.nav');
  if (!nav) return;
  var toggle = nav.querySelector('.nav-toggle');
  var subButtons = nav.querySelectorAll('.has-sub > .menu-link');

  function closeAll(except) {
    subButtons.forEach(function (b) {
      if (b !== except) {
        b.setAttribute('aria-expanded', 'false');
        b.parentElement.classList.remove('is-open');
      }
    });
  }

  subButtons.forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = btn.getAttribute('aria-expanded') === 'true';
      closeAll(btn);
      btn.setAttribute('aria-expanded', String(!open));
      btn.parentElement.classList.toggle('is-open', !open);
    });
  });

  if (toggle) {
    toggle.addEventListener('click', function () {
      var open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      document.body.classList.toggle('menu-open', !open);
      if (open) closeAll();
    });
  }

  document.addEventListener('click', function (e) {
    if (!nav.contains(e.target)) closeAll();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      var openBtn = nav.querySelector('.has-sub.is-open > .menu-link');
      closeAll();
      if (openBtn) openBtn.focus();
    }
  });

  var y = document.getElementById('y');
  if (y) y.textContent = new Date().getFullYear();
})();
