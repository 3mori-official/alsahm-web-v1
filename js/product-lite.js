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

/* الفيديو جوه بانل الهيرو نفسه (صفحة المنتج): الكوفر بيتشال ويحل محله المشغّل */
(function () {
  'use strict';
  var cover = document.querySelector('.svc-reel__cover[data-yt-inline]');
  if (!cover) return;
  var id = (cover.getAttribute('data-yt-inline') || '').trim();
  var title = cover.getAttribute('data-yt-title') || 'فيديو المنتج';
  var screen = cover.parentNode;
  cover.addEventListener('click', function () {
    if (!id || id.indexOf('REPLACE_ME') === 0) {
      var note = document.createElement('span');
      note.className = 'svc-reel__soon';
      note.textContent = 'الفيديو هيتحط هنا — ابعتلنا معرّف يوتيوب';
      cover.parentNode.appendChild(note);
      cover.setAttribute('aria-hidden', 'true');
      cover.style.pointerEvents = 'none';
      cover.style.opacity = '0';
      return;
    }
    var frame = document.createElement('iframe');
    frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) +
      '?autoplay=1&rel=0&modestbranding=1&playsinline=1';
    frame.title = title;
    frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
    frame.allowFullscreen = true;
    frame.setAttribute('frameborder', '0');
    screen.appendChild(frame);
    cover.classList.add('is-hidden');
  });
})();
