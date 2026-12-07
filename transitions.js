/* Fallback: só atua em navegadores que ainda não têm transição entre páginas. */
(function () {
  if ('onpagereveal' in window || 'CSSViewTransitionRule' in window) return;
  var root = document.documentElement;
  root.classList.add('vt-fallback');
  window.addEventListener('pageshow', function () { root.classList.remove('vt-leaving'); });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var u = new URL(a.href, location.href);
    if (u.origin !== location.origin || u.pathname === location.pathname) return;
    if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    e.preventDefault();
    root.classList.add('vt-leaving');
    setTimeout(function () { location.href = a.href; }, 280);
  });
})();
