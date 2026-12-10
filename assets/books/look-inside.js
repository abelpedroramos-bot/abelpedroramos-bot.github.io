/* Look inside viewer for /books/ - vanilla JS, no dependencies. Added 10 Dec 2026 (preview branch books-lookinside-20261210). */
(function () {
  var dlg = document.getElementById('li-dialog');
  if (!dlg) return;
  var thumbs = Array.prototype.slice.call(document.querySelectorAll('.li-strip .li-thumb[data-li-index]'));
  if (!thumbs.length) return;
  var img = document.getElementById('li-img');
  var cap = document.getElementById('li-dialog-caption');
  var counter = document.getElementById('li-counter');
  var btnClose = document.getElementById('li-close');
  var btnPrev = document.getElementById('li-prev');
  var btnNext = document.getElementById('li-next');
  var current = 0;
  var opener = null;
  var pages = thumbs.map(function (t) {
    var im = t.querySelector('img');
    return { src: im.getAttribute('data-full') || im.getAttribute('src'), alt: im.getAttribute('alt') || '' };
  });

  function show(i) {
    current = (i + pages.length) % pages.length;
    img.src = pages[current].src;
    img.alt = pages[current].alt;
    cap.textContent = pages[current].alt;
    counter.textContent = (current + 1) + ' / ' + pages.length;
  }
  function open(i, from) {
    opener = from || null;
    show(i);
    if (typeof dlg.showModal === 'function') { dlg.showModal(); } else { dlg.setAttribute('open', ''); }
    document.documentElement.classList.add('li-lock');
    btnClose.focus();
  }
  function close() {
    if (dlg.open && typeof dlg.close === 'function') { dlg.close(); } else { dlg.removeAttribute('open'); }
  }
  thumbs.forEach(function (t) {
    t.addEventListener('click', function () { open(parseInt(t.getAttribute('data-li-index'), 10) || 0, t); });
  });
  btnClose.addEventListener('click', close);
  btnPrev.addEventListener('click', function () { show(current - 1); });
  btnNext.addEventListener('click', function () { show(current + 1); });
  dlg.addEventListener('keydown', function (ev) {
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); show(current - 1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); show(current + 1); }
  });
  /* click on the dark backdrop closes */
  dlg.addEventListener('click', function (ev) { if (ev.target === dlg) close(); });
  dlg.addEventListener('close', function () {
    document.documentElement.classList.remove('li-lock');
    if (opener) { opener.focus(); opener = null; }
  });
  /* basic swipe on touch screens */
  var x0 = null;
  dlg.addEventListener('touchstart', function (ev) { x0 = ev.changedTouches[0].clientX; }, { passive: true });
  dlg.addEventListener('touchend', function (ev) {
    if (x0 === null) return;
    var dx = ev.changedTouches[0].clientX - x0; x0 = null;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  }, { passive: true });
})();
