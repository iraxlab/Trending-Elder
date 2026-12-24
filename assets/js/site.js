// Trending Elder handoff site: menu, copy buttons, post filter. No dependencies.
(function () {
  // Mobile menu
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.querySelector('.site-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.textContent = open ? 'Close' : 'Menu';
    });
  }

  // Copy buttons: copy the text of the block named in data-copy (or the nearest .prompt)
  function copyText(text, btn) {
    var done = function () {
      var old = btn.getAttribute('data-label') || btn.textContent;
      btn.setAttribute('data-label', old);
      btn.textContent = 'Copied';
      btn.classList.add('done');
      setTimeout(function () { btn.textContent = old; btn.classList.remove('done'); }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  }
  function fallback(text) {
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'absolute'; ta.style.left = '-9999px';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }
  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = btn.getAttribute('data-copy');
      var el = target ? document.getElementById(target) : btn.closest('.prompt').querySelector('pre, .prompt-text');
      if (el) copyText(el.innerText.trim(), btn);
    });
  });

  // Filter for long libraries (posts, hooks, outfits, environments)
  var input = document.querySelector('.filter input');
  if (input) {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-filter-item]'));
    var count = document.querySelector('.filter .count');
    var update = function () {
      var q = input.value.trim().toLowerCase();
      var shown = 0;
      items.forEach(function (it) {
        var hit = !q || it.textContent.toLowerCase().indexOf(q) !== -1;
        it.classList.toggle('hidden', !hit);
        if (hit) shown++;
      });
      if (count) count.textContent = shown + ' of ' + items.length + ' shown';
    };
    input.addEventListener('input', update);
    update();
  }
})();

// Back links: go back to the page you came from when there is one on this site,
// otherwise follow the link to the section page.
document.querySelectorAll('.backlink a').forEach(function (a) {
  a.addEventListener('click', function (e) {
    var ref = document.referrer;
    var same = ref && (ref.indexOf(location.origin) === 0 || (location.protocol === 'file:' && ref.indexOf('file:') === 0));
    if (same && history.length > 1) { e.preventDefault(); history.back(); }
  });
});
