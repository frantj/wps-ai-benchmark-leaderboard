// Shared by every page: the section menus in the main nav, and links that
// point at a section of a page.
(function () {
  // Pages are drawn after load, so a link to /page#section arrives before the
  // heading is on screen and the browser's own jump to it is lost. The
  // heading can be found earlier than that, in the undrawn page source, and
  // content above it (tables, charts) keeps arriving after it is drawn. So
  // for a few seconds keep putting the heading at the top, looking it up
  // afresh each time, and stop as soon as the reader scrolls for themselves.
  var following = 0;
  function stopFollowing() { following++; }
  ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (type) {
    window.addEventListener(type, stopFollowing, { passive: true });
  });
  function scrollToHash() {
    var id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    var mine = ++following;
    var tries = 0;
    (function go() {
      if (mine !== following) return;
      var el = document.getElementById(id);
      if (el && el.getClientRects().length && Math.abs(el.getBoundingClientRect().top) > 2) el.scrollIntoView();
      if (++tries < 40) setTimeout(go, 100);
    })();
  }
  // A section in a tab that is not open yet (Methodology) appears a moment
  // after the link is followed, so same-page links need the same wait.
  window.addEventListener('hashchange', scrollToHash);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', scrollToHash);
  else scrollToHash();

  // Keep an open menu inside the screen: a menu under a link near the right
  // edge (most of them, on a phone) would otherwise be cut off.
  function fit(item) {
    var menu = item.querySelector('.nav-menu');
    if (!menu) return;
    menu.style.left = '';
    var rect = menu.getBoundingClientRect();
    if (!rect.width) return;
    var over = rect.right - (document.documentElement.clientWidth - 8);
    if (over > 0) menu.style.left = Math.round(-14 - Math.min(over, rect.left - 8)) + 'px';
  }
  function setOpen(item, open) {
    item.classList.toggle('open', open);
    var caret = item.querySelector('.nav-caret');
    if (caret) caret.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) fit(item);
  }
  function closeAll(except) {
    Array.prototype.forEach.call(document.querySelectorAll('.nav-item.open'), function (item) {
      if (item !== except) setOpen(item, false);
    });
  }

  // The arrow beside a nav link opens its menu. This is the only way in on a
  // touch screen, where there is no hover. Listeners sit on the document
  // because the header is redrawn when the page boots.
  document.addEventListener('click', function (e) {
    var caret = e.target.closest ? e.target.closest('.nav-caret') : null;
    var item = caret ? caret.parentNode : null;
    closeAll(item);
    if (item) setOpen(item, !item.classList.contains('open'));
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeAll(null);
  });
  function fitFromEvent(e) {
    var item = e.target.closest ? e.target.closest('.nav-item') : null;
    if (item) fit(item);
  }
  document.addEventListener('mouseover', fitFromEvent);
  document.addEventListener('focusin', fitFromEvent);
})();
