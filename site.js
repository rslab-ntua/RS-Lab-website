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

// Homepage headline: types itself out letter by letter on load.
// Every letter is laid out from the start (just invisible), so nothing below the headline moves.
(function () {
  var h = document.querySelector('.hero h1.type-on');
  if (!h) return;
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) { h.classList.add('typing'); return; }

  h.setAttribute('aria-label', h.textContent.replace(/\s+/g, ' ').trim());
  var chars = [];
  (function wrap(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (n) {
      if (n.nodeType === 3) {
        var frag = document.createDocumentFragment();
        n.textContent.split('').forEach(function (c) {
          var s = document.createElement('span');
          s.className = 'ch';
          s.setAttribute('aria-hidden', 'true');
          s.textContent = c;
          frag.appendChild(s);
          chars.push(s);
        });
        n.parentNode.replaceChild(frag, n);
      } else if (n.nodeType === 1) {
        wrap(n);
      }
    });
  })(h);

  h.classList.add('typing');

  var i = 0;
  function step() {
    var c = chars[i];
    if (i > 0) chars[i - 1].classList.remove('cur');
    c.classList.add('on', 'cur');
    i++;
    if (i < chars.length) {
      setTimeout(step, /[,.]/.test(c.textContent) ? 320 : 55 + Math.random() * 45);
    } else {
      h.classList.add('typed');
      setTimeout(function () { h.classList.add('caret-off'); }, 3000);
    }
  }
  setTimeout(step, 350);
})();
