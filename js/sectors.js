/* Sector tabs (الأنشطة): horizontal strip + arrows + draggable scroll bar */
(function () {
  var strip = document.getElementById('sctStrip');
  var tabs = [].slice.call(document.querySelectorAll('[data-sct-tab]'));
  var panels = [].slice.call(document.querySelectorAll('[data-sct-panel]'));
  if (!strip || !tabs.length) return;

  var prev = document.querySelector('[data-sct-prev]');
  var next = document.querySelector('[data-sct-next]');
  var track = document.getElementById('sctScroll');
  var thumb = document.getElementById('sctThumb');
  var rtl = (document.documentElement.getAttribute('dir') || 'rtl') !== 'ltr';

  function show(id, focus) {
    tabs.forEach(function (t) {
      var on = t.getAttribute('data-sct-tab') === id;
      t.setAttribute('aria-selected', on ? 'true' : 'false');
      t.tabIndex = on ? 0 : -1;
      t.classList.toggle('is-active', on);
      if (on) {
        if (focus) t.focus();
        keepInView(t);
      }
    });
    panels.forEach(function (p) {
      p.hidden = p.getAttribute('data-sct-panel') !== id;
    });
  }

  function keepInView(el) {
    var r = el.getBoundingClientRect(), s = strip.getBoundingClientRect();
    if (r.left < s.left) strip.scrollLeft -= (s.left - r.left) + 16;
    else if (r.right > s.right) strip.scrollLeft += (r.right - s.right) + 16;
  }

  function page(dir) {
    var step = Math.max(220, strip.clientWidth * 0.8);
    strip.scrollBy({ left: (rtl ? -dir : dir) * step, behavior: 'smooth' });
  }

  /* ---- scroll position helpers (works for both LTR and RTL) ---- */
  function maxScroll() {
    return Math.max(0, strip.scrollWidth - strip.clientWidth);
  }
  function progress() {
    var m = maxScroll();
    if (!m) return 0;
    return Math.min(1, Math.max(0, Math.abs(strip.scrollLeft) / m));
  }
  function setProgress(p) {
    var v = Math.min(1, Math.max(0, p)) * maxScroll();
    strip.scrollLeft = rtl ? -v : v;
  }

  function updateBar() {
    if (!track || !thumb) return;
    var m = maxScroll();
    if (m <= 1) {
      track.classList.add('is-off');
      return;
    }
    track.classList.remove('is-off');
    var tw = track.clientWidth;
    var thw = Math.max(56, tw * strip.clientWidth / strip.scrollWidth);
    thumb.style.width = thw + 'px';
    thumb.style.insetInlineStart = (progress() * (tw - thw)) + 'px';
  }

  function edges() {
    var max = strip.scrollWidth - strip.clientWidth - 14;
    var pos = Math.abs(strip.scrollLeft);
    if (prev) {
      prev.disabled = pos <= 14;
      prev.setAttribute('aria-disabled', pos <= 14 ? 'true' : 'false');
    }
    if (next) {
      next.disabled = pos >= max;
      next.setAttribute('aria-disabled', pos >= max ? 'true' : 'false');
    }
    updateBar();
  }

  if (prev) prev.addEventListener('click', function () { page(-1); });
  if (next) next.addEventListener('click', function () { page(1); });
  strip.addEventListener('scroll', edges, { passive: true });
  window.addEventListener('resize', edges);
  if ('ResizeObserver' in window) {
    new ResizeObserver(edges).observe(strip);
  }

  /* ---- draggable scroll bar ---- */
  if (track && thumb) {
    var drag = null;

    function moveTo(clientX, offset) {
      var r = track.getBoundingClientRect();
      var thw = thumb.offsetWidth;
      var tw = track.clientWidth;
      var x = rtl ? (r.right - clientX) : (clientX - r.left);
      setProgress((x - offset) / Math.max(1, tw - thw));
    }

    track.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      if (track.classList.contains('is-off')) return;
      var onThumb = thumb.contains(e.target);
      var offset;
      if (onThumb) {
        var tr = thumb.getBoundingClientRect();
        offset = rtl ? (tr.right - e.clientX) : (e.clientX - tr.left);
      } else {
        offset = thumb.offsetWidth / 2;
        moveTo(e.clientX, offset);
      }
      drag = { offset: offset };
      track.setPointerCapture(e.pointerId);
      track.classList.add('is-dragging');
      e.preventDefault();
    });
    track.addEventListener('pointermove', function (e) {
      if (drag) moveTo(e.clientX, drag.offset);
    });
    var end = function () {
      drag = null;
      track.classList.remove('is-dragging');
    };
    track.addEventListener('pointerup', end);
    track.addEventListener('pointercancel', end);
  }

  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () {
      show(t.getAttribute('data-sct-tab'), false);
    });
    t.addEventListener('keydown', function (e) {
      var n = -1;
      if (e.key === 'ArrowLeft') n = (i + (rtl ? 1 : -1) + tabs.length) % tabs.length;
      if (e.key === 'ArrowRight') n = (i + (rtl ? -1 : 1) + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (e.key === 'PageDown') { e.preventDefault(); page(1); return; }
      if (e.key === 'PageUp') { e.preventDefault(); page(-1); return; }
      if (n > -1) {
        e.preventDefault();
        show(tabs[n].getAttribute('data-sct-tab'), true);
      }
    });
  });

  edges();
})();
