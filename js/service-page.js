/* ==========================================================================
   السهم سوفت — صفحة الخدمة (قالب واحد لكل الخدمات)
   بتقرأ المعرّف من الرابط: service.html?id=desktop
   وبتعرض بيانات الخدمة من js/services.js. مفيش محتوى مكتوب هنا.
   ========================================================================== */
(function () {
  'use strict';

  var list = window.ALSAHM_SERVICES || [];
  var icons = window.ALSAHM_SERVICE_ICONS || {};

  function qs(name) {
    var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(window.location.search);
    return m ? decodeURIComponent(m[1].replace(/\+/g, ' ')) : '';
  }

  function el(id) { return document.getElementById(id); }

  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }

  function icon(name, cls) {
    var svg = icons[name] || icons.check || '';
    return '<span class="' + cls + '">' + svg + '</span>';
  }

  function notFound() {
    document.title = 'الخدمة غير موجودة | السهم سوفت';
    var t = el('svcTitle'); if (t) t.textContent = 'الخدمة غير موجودة';
    var tag = el('svcTagline');
    if (tag) tag.textContent = 'يمكن الرابط قديم أو الخدمة اتغيّر اسمها. تقدر تشوف كل الخدمات من الرئيسية.';
    var crumb = el('svcCrumb');
    if (crumb) crumb.innerHTML = '<a href="index.html">الرئيسية</a> <span class="pg-crumb__sep" aria-hidden="true">/</span> <a href="index.html#services">الخدمات</a>';
    Array.prototype.forEach.call(document.querySelectorAll('[data-svc-body]'), function (x) { x.hidden = true; });
    // في حالة الخطأ مفيش أيقونة ولا قائمة جانبية، فبنخفيها بدل ما تفضل مربعات فاضية
    var ic = el('svcIcon'); if (ic) ic.hidden = true;
    var eyebrow = document.querySelector('.svc-head-row .eyebrow'); if (eyebrow) eyebrow.hidden = true;
    var side = document.querySelector('.phe__card'); if (side) side.hidden = true;
    // الزرار الأساسي يبقى "كل الخدمات" بدل "اطلب الخدمة" (مفيش خدمة نطلبها)
    var primary = document.querySelector('.phe__ctas a.btn-primary');
    if (primary) { primary.textContent = 'كل الخدمات'; primary.setAttribute('href', 'index.html#services'); }
  }

  function render(svc) {
    document.title = svc.title + ' | خدمات السهم سوفت';

    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', svc.summary);
    var canon = document.querySelector('link[rel="canonical"]');
    if (canon) canon.setAttribute('href', 'https://alsahmsoft.com/service.html?id=' + encodeURIComponent(svc.id));

    var crumb = el('svcCrumb');
    if (crumb) crumb.innerHTML = '<a href="index.html">الرئيسية</a> <span class="pg-crumb__sep" aria-hidden="true">/</span> <a href="index.html#services">الخدمات</a> <span class="pg-crumb__sep" aria-hidden="true">/</span> <span aria-current="page">' + esc(svc.title) + '</span>';

    var t = el('svcTitle'); if (t) t.textContent = svc.title;
    var tag = el('svcTagline'); if (tag) tag.textContent = svc.tagline;

    var ic = el('svcIcon'); if (ic) ic.innerHTML = icons[svc.icon] || '';

    var quick = el('svcQuick');
    if (quick) quick.innerHTML = (svc.quick || []).map(function (q) { return '<li>' + esc(q) + '</li>'; }).join('');

    var intro = el('svcIntro');
    if (intro) intro.innerHTML = (svc.intro || []).map(function (p) { return '<p class="svc-intro__p">' + esc(p) + '</p>'; }).join('');

    var feats = el('svcFeats');
    if (feats) {
      feats.innerHTML = (svc.features || []).map(function (f) {
        return '<article class="svc-feat">' +
          '<span class="svc-feat__ic" aria-hidden="true">' + (icons.check || '') + '</span>' +
          '<h3 class="svc-feat__t">' + esc(f.title) + '</h3>' +
          '<p class="svc-feat__d">' + esc(f.text) + '</p>' +
          '</article>';
      }).join('');
    }

    var note = el('svcNote');
    if (note) {
      if (svc.note) { note.textContent = svc.note; note.hidden = false; }
      else { note.hidden = true; }
    }

    var others = el('svcOthers');
    if (others) {
      others.innerHTML = list.filter(function (s) { return s.id !== svc.id; }).map(function (s) {
        return '<a class="svc-other" href="service.html?id=' + encodeURIComponent(s.id) + '">' +
          icon(s.icon, 'svc-other__ic') +
          '<span class="svc-other__t">' + esc(s.title) + '</span>' +
          '<svg class="svc-other__ar" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 18l-6-6 6-6"/></svg>' +
          '</a>';
      }).join('');
    }

    var wa = el('svcWa');
    if (wa) {
      wa.setAttribute('href', 'https://wa.me/966554635042?text=' + encodeURIComponent('السلام عليكم، عايز أعرف أكتر عن خدمة: ' + svc.title));
    }

    var ld = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: svc.title,
          description: svc.summary,
          serviceType: svc.title,
          areaServed: 'SA',
          provider: { '@type': 'Organization', name: 'السهم سوفت', url: 'https://alsahmsoft.com/' },
          url: 'https://alsahmsoft.com/service.html?id=' + encodeURIComponent(svc.id)
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'الرئيسية', item: 'https://alsahmsoft.com/' },
            { '@type': 'ListItem', position: 2, name: 'الخدمات', item: 'https://alsahmsoft.com/index.html#services' },
            { '@type': 'ListItem', position: 3, name: svc.title, item: 'https://alsahmsoft.com/service.html?id=' + encodeURIComponent(svc.id) }
          ]
        }
      ]
    };
    var script = document.createElement('script');
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);
  }

  function start() {
    var id = qs('id');
    var svc = null;
    for (var i = 0; i < list.length; i++) if (list[i].id === id) { svc = list[i]; break; }
    if (!svc) { notFound(); return; }
    render(svc);
    document.documentElement.classList.add('svc-ready');
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
