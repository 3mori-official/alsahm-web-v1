/* ==========================================================================
   السهم سوفت — حركة صفحة الهبوط (landing.js)
   كل شيء هنا تحسين تدريجي: لو الملف ما اشتغلش، الصفحة تفضل كاملة ومقروءة.
   - ضوء يتبع المؤشر + ميل خفيف لإطار النظام (فأرة فقط، بلا لمس)
   - ظهور متدرج للأقسام
   - أرقام تعد عند دخولها الشاشة
   - لحظة واحدة: الفاتورة «تُرسل» وتتحول حالتها أمام الزائر
   كل التحديثات transform/opacity، ومجموعة في requestAnimationFrame واحد.
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var motionQuery = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
  var fineQuery = window.matchMedia ? window.matchMedia('(hover: hover) and (pointer: fine)') : null;

  function reduced() { return !!(motionQuery && motionQuery.matches); }
  function motionOn() { return root.classList.contains('lp-motion') && !reduced(); }

  /* ---------------------------------------------------------------- 1) الظهور */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lp-rv]'));
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || !motionOn()) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    items.forEach(function (el) {
      var d = el.getAttribute('data-lp-rv');
      if (d && /^\d+$/.test(d)) el.style.setProperty('--d', d + 'ms');
    });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('in');
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------------------------------------------------------------- 2) العدادات */
  function formatNumber(n, dec) {
    if (dec > 0) return n.toFixed(dec);
    return Math.round(n).toLocaleString('en-US');
  }

  function runCounter(el) {
    var target = parseFloat(el.getAttribute('data-lp-count'));
    if (isNaN(target)) return;
    var dec = parseInt(el.getAttribute('data-lp-dec') || '0', 10);
    if (!motionOn()) { el.textContent = formatNumber(target, dec); return; }
    var dur = 1150, t0 = 0;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min((ts - t0) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = formatNumber(target * eased, dec);
      if (p < 1) window.requestAnimationFrame(step);
      else el.textContent = formatNumber(target, dec);
    }
    el.textContent = formatNumber(0, dec);
    window.requestAnimationFrame(step);
  }

  function initCounters() {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-lp-count]'));
    if (!items.length) return;
    if (!('IntersectionObserver' in window) || !motionOn()) {
      items.forEach(runCounter);
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        runCounter(en.target);
        io.unobserve(en.target);
      });
    }, { threshold: 0.5 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ------------------------------------------------- 3) لحظة إرسال الفاتورة */
  function initStage() {
    var stage = document.querySelector('.lp-stage');
    var frame = stage && stage.querySelector('.lp-frame');
    if (!frame) return;
    var status = frame.querySelector('.lp-status');

    function play() {
      frame.classList.add('is-playing');
      if (!motionOn()) {
        if (status) status.setAttribute('data-state', 'ok');
        return;
      }
      window.setTimeout(function () {
        if (status) status.setAttribute('data-state', 'ok');
      }, 1150);
    }

    // بلا حركة (أو بلا مراقب تقاطع): الحالة النهائية تظهر فورًا وكاملة
    if (!motionOn()) {
      frame.classList.add('is-playing');
      if (status) status.setAttribute('data-state', 'ok');
      return;
    }
    if (!('IntersectionObserver' in window)) { play(); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        play();
        io.disconnect();
      });
    }, { threshold: 0.12 });
    io.observe(frame);
  }

  /* ------------------------------------------- 4) ضوء المؤشر وميل الإطار */
  function initPointer() {
    var hero = document.querySelector('.lp-hero');
    var frame = document.querySelector('.lp-stage .lp-frame');
    var targets = [];
    if (hero) targets.push({ el: hero, frame: frame });
    var avail = document.querySelector('.avail__box');
    if (avail) targets.push({ el: avail, frame: null });
    if (!targets.length) return;

    targets.forEach(function (t) {
      var el = t.el, frameEl = t.frame;
      var raf = 0, mx = 50, my = 18, px = 0, py = 0, live = false;
      var autoRaf = 0, autoOn = false, visible = false, touched = false, t0 = 0, last = 0;

      function apply() {
        raf = 0;
        el.style.setProperty('--mx', mx.toFixed(2) + '%');
        el.style.setProperty('--my', my.toFixed(2) + '%');
        if (frameEl) {
          frameEl.style.setProperty('--px', px.toFixed(3));
          frameEl.style.setProperty('--py', py.toFixed(3));
        }
      }
      function queue() { if (!raf) raf = window.requestAnimationFrame(apply); }
      function markLive() { if (!live) { live = true; el.classList.add('is-live'); } }

      function onPoint(clientX, clientY) {
        var r = el.getBoundingClientRect();
        if (!r.width || !r.height) return;
        var x = (clientX - r.left) / r.width;
        var y = (clientY - r.top) / r.height;
        mx = Math.max(0, Math.min(100, x * 100));
        my = Math.max(0, Math.min(100, y * 100));
        px = (x - 0.5) * 2;
        py = (y - 0.5) * 2;
        markLive();
        queue();
      }

      function fromPointer(e) {
        touched = true;
        stopAuto();
        onPoint(e.clientX, e.clientY);
      }
      function fromTouch(e) {
        var tp = e.touches && e.touches[0];
        if (!tp) return;
        touched = true;
        stopAuto();
        onPoint(tp.clientX, tp.clientY);
      }

      el.addEventListener('pointermove', fromPointer, { passive: true });
      el.addEventListener('pointerdown', fromPointer, { passive: true });
      el.addEventListener('touchmove', fromTouch, { passive: true });
      el.addEventListener('touchstart', fromTouch, { passive: true });
      el.addEventListener('pointerleave', function () {
        if (touched) return;
        px = 0; py = 0;
        queue();
      }, { passive: true });

      // حركة تلقائية هادية (مسارات بطيئة) لما العنصر في الشاشة ومحدش لامسه
      function tick(ts) {
        if (!autoOn) return;
        if (ts - last < 33) { autoRaf = window.requestAnimationFrame(tick); return; }
        last = ts;
        if (!t0) t0 = ts;
        var s = (ts - t0) / 1000;
        mx = 50 + 28 * Math.sin(s * 0.42);
        my = 34 + 20 * Math.cos(s * 0.31);
        px = Math.sin(s * 0.42) * 0.5;
        py = Math.cos(s * 0.31) * 0.32;
        markLive();
        apply();
        autoRaf = window.requestAnimationFrame(tick);
      }
      function startAuto() {
        if (autoOn || touched || !visible || reduced()) return;
        autoOn = true; t0 = 0; last = 0;
        autoRaf = window.requestAnimationFrame(tick);
      }
      function stopAuto() {
        if (!autoOn) return;
        autoOn = false;
        if (autoRaf) window.cancelAnimationFrame(autoRaf);
        autoRaf = 0;
      }

      if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            visible = en.isIntersecting;
            if (visible) startAuto(); else stopAuto();
          });
        }, { threshold: 0.15 });
        io.observe(el);
      } else {
        visible = true;
        startAuto();
      }
    });
  }

  /* ------------------------------------------------------------ 5) التشغيل */
  function boot() {
    initReveal();
    initCounters();
    initStage();
    initPointer();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();

  // لو المستخدم غيّر إعداد الحركة أثناء التصفح
  if (motionQuery && motionQuery.addEventListener) {
    motionQuery.addEventListener('change', function () {
      if (reduced()) root.classList.remove('lp-motion');
      else root.classList.add('lp-motion');
    });
  }
})();
