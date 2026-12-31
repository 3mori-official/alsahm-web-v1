/* ==========================================================================
   السهم سوفت — فيديو صفحة المنتج (product-lite.js)
   الكوفر ظاهر كصورة، والفيديو مايتحمّلش غير لما الزائر يدوس على زر التشغيل
   (نفس فكرة كافر الفيديو في pages.css) عشان الصفحة تفضل سريعة.
   معرّف فيديو اليوتيوب موجود في pos-lite.html على العنصر data-yt.
   ========================================================================== */
(function () {
  'use strict';

  var fig = document.querySelector('[data-yt]');
  if (!fig) return;

  var facade = fig.querySelector('.video-facade');
  if (!facade) return;

  var id = (fig.getAttribute('data-yt') || '').trim();
  var title = fig.getAttribute('data-yt-title') || 'فيديو المنتج';

  function play() {
    if (!id) return;
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    frame.title = title;
    frame.loading = 'eager';
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.setAttribute('frameborder', '0');
    fig.classList.add('is-playing');
    facade.setAttribute('aria-hidden', 'true');
    facade.setAttribute('tabindex', '-1');
    facade.style.display = 'none';
    fig.appendChild(frame);
  }

  facade.addEventListener('click', play);
})();
