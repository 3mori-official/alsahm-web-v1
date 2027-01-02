<<<<<<< HEAD
/* Products mega menu: the purple detail panel inside the menu shows the
   hovered system's description and features (desktop only). */
(function () {
  var mega = document.getElementById('menu-products');
  var panel = document.getElementById('megaDetail');
  if (!mega || !panel) return;

=======
/* Product details and hover preview for the products mega menu (desktop only). */
(function () {
  var mega = document.getElementById('menu-products');
  if (!mega) return;
  var panel = document.getElementById('megaDetail');
  var mq = window.matchMedia('(min-width: 1025px)');
>>>>>>> 6f15ea785a82c356774423fea8a556b7cb01c853
  var DATA = {
  "pos-lite.html": {
    "desc": "كاشير على جهاز واحد: تفتح وردية، تبيع باللمس، تطبع الإيصال، وتقفل الوردية على رقم واحد واضح. من غير أقسام مش هتستخدمها، ومن غير أسبوع تدريب.",
    "tags": [
      "كاشير باللمس",
      "ورديات",
      "طباعة الإيصال"
    ]
  },
  "inventory-system.html": {
    "desc": "الصنف اللي في الرف هو اللي في البرنامج. تدخل الأصناف وتحدد الحد الأدنى، وتعمل جرد بالماسح بدل الأوراق، وتشوف اللي خلص واللي راكد — على مستودع واحد أو أكتر.",
    "tags": [
      "حد أدنى للصنف",
      "جرد بالماسح",
      "أكتر من مستودع"
    ]
  },
  "sales-lite.html": {
    "desc": "عرض سعر، أمر بيع، فاتورة، ومتابعة تحصيل — في نظام واحد خفيف لشركة بتشتغل بالأوردر مش بالرف. تعرف كل عميل عليه كام، وكل عرض سعر وصل لفين.",
    "tags": [
      "عروض الأسعار",
      "أوامر البيع",
      "متابعة التحصيل"
    ]
  },
  "restaurants.html": {
    "desc": "الطلب بيتكتب على التابلت، وبيطلع في المطبخ في نفس اللحظة، والفاتورة بتتحسب على الطاولة. تقدر تتابع الطاولات والمطبخ والصالة من شاشة واحدة، وتعرف الطبق اللي بيكسب واللي بيوقف الشغل.",
    "tags": [
      "طلب من التابلت",
      "شاشة المطبخ",
      "متابعة الطاولات"
    ]
  },
  "salons.html": {
    "desc": "المواعيد على شاشة واحدة، وكل كرسي عارف شغله، والعميلة تطلع وهي محسوبة. الملف بيحفظ تاريخ العميلة والخدمات والمواد المستخدمة، والموظفة بتشوف جدولها لوحدها.",
    "tags": [
      "مواعيد الكراسي",
      "تاريخ العميلة",
      "جدول الموظفة"
    ]
  },
  "vet-clinics.html": {
    "desc": "ملف لكل حيوان ومالك، وروشتة بتتحول لفاتورة، وأدوية بلوط وتواريخ صلاحية. تعرف العميل رجع امتى، وإيه اللي اتصرف له، واللقاح اللي جاي في ميعاده.",
    "tags": [
      "ملف لكل حيوان",
      "روشتة لفاتورة",
      "تذكير باللقاحات"
    ]
  },
  "optics.html": {
    "desc": "قياس النظر بيتسجل بأرقامه، والطلب بيتحول لأمر للمعمل، والنظارة بتتسلم بضمان. تعرف كل طلب واصل فين، والعدسة اللي اتصرفت، والعميل اللي مستني.",
    "tags": [
      "قياس النظر",
      "أمر للمعمل",
      "متابعة الضمان"
    ]
  },
  "laundry.html": {
    "desc": "كل قطعة عليها رقم، والعميل يستلم بتذكرته. تسجل الاستلام بالقطعة، وتتابع اللي في الغسيل والكي، وتعرف الطلب اللي جاهز واللي متأخر من غير ما تدور في أكياس.",
    "tags": [
      "تذكرة للعميل",
      "قطع مرقمة",
      "متابعة الغسيل والكي"
    ]
  },
  "gyms.html": {
    "desc": "عضويات بتتجدد في ميعادها، وحضور بيتسجل عند الدخول، ومدرب عارف جدوله. تعرف مين اشتراكه قرب يخلص، ومين داخل النادي النهاردة، وإيراد الشهر من العضويات والخدمات.",
    "tags": [
      "تجديد العضويات",
      "تسجيل الحضور",
      "جدول المدربين"
    ]
  },
  "manufacturing.html": {
    "desc": "المنتج النهائي بيتحسب من مكوناته، وأمر الإنتاج بيخصم المواد الخام ويضيف الجاهز للمخزن. تعرف تكلفة كل دفعة، والهالك، والمرحلة اللي وقّفت الشغل.",
    "tags": [
      "تكلفة الدفعة",
      "أمر الإنتاج",
      "تتبع الهالك"
    ]
  },
  "real-estate.html": {
    "desc": "العقار والوحدة والعقد والمستحق في مكان واحد. تعرف كل وحدة فاضية ولا مؤجرة، والإيجار جاي امتى، والصيانة مفتوحة على مين — من غير ما ترجع للأوراق.",
    "tags": [
      "الوحدات والعقود",
      "المستحقات",
      "أوامر الصيانة"
    ]
  },
  "contracting.html": {
    "desc": "من عرض السعر للمستخلص الختامي. بنود ومقايسات، أوامر شراء وخامات على الموقع، مقاولين باطن، مستخلصات وضمان محتجز — وتكلفة فعلية لكل مشروع تظهر وانت لسه شغال.",
    "tags": [
      "بنود ومقايسات",
      "مستخلصات وضمان",
      "تكلفة المشروع الفعلية"
    ]
  },
  "contracting-projects.html": {
    "desc": "متابعة تنفيذ المشروع يوم بيوم: المراحل ونسبها، والمهام ومين مسؤول عنها، ويوميات الموقع والملاحظات. النظام خفيف، بيدخل في التنفيذ مش في المستخلصات والحسابات.",
    "tags": [
      "مراحل ونسب التنفيذ",
      "مهام ومسؤوليات",
      "يوميات الموقع"
    ]
  },
  "custom.html": {
    "desc": "لو شغلك فيه خطوة مالهاش حل في الأنظمة الجاهزة، بنبني لك النظام على إجراءاتك انت: الشاشات اللي بتحتاجها، والتقارير اللي بتطلع بها، والربط مع اللي شغال عندك.",
    "tags": [
      "شاشات حسب إجراءاتك",
      "تقارير مخصصة",
      "ربط مع أنظمتك"
    ]
  }
};

  var CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m4 12.5 5 5L20 6.5"/></svg>';
<<<<<<< HEAD
  var current = null;

=======
  var pv = document.createElement('aside');
  pv.className = 'pp';
  pv.setAttribute('aria-hidden', 'true');
  pv.innerHTML =
    '<div class="pp__head"><span class="pp__ico"></span><h4 class="pp__title"></h4></div>' +
    '<p class="pp__desc"></p><ul class="pp__tags"></ul>';
  document.body.appendChild(pv);

  var elIco = pv.querySelector('.pp__ico');
  var elTitle = pv.querySelector('.pp__title');
  var elDesc = pv.querySelector('.pp__desc');
  var elTags = pv.querySelector('.pp__tags');
  var current = null;

  function place() {
    var r = mega.getBoundingClientRect();
    var w = pv.offsetWidth;
    var vw = document.documentElement.clientWidth;
    var left = r.left - 16 - w;
    var top = r.top;
    if (left < 12) {
      left = Math.max(12, Math.min(r.left, vw - w - 12));
      top = r.bottom + 12;
    }
    pv.style.left = left + 'px';
    pv.style.top = top + 'px';
  }

  function rowOf(target) {
>>>>>>> 6f15ea785a82c356774423fea8a556b7cb01c853
  function rowOf(target) {
    var a = target && target.closest ? target.closest('a.mrow') : null;
    return a && mega.contains(a) ? a : null;
  }

  function renderHint() {
<<<<<<< HEAD
    panel.innerHTML = '<p class="md__hint">حرّك المؤشر على أي نظام عشان تشوف مميزاته ونبذة عنه.</p>';
=======
    if (panel) panel.innerHTML = '<p class="md__hint">حرّك المؤشر على أي نظام عشان تشوف مميزاته ونبذة عنه.</p>';
>>>>>>> 6f15ea785a82c356774423fea8a556b7cb01c853
  }

  function show(a) {
    var d = DATA[a.getAttribute('href')];
    if (!d) return;
    current = a;
    var svg = a.querySelector('.mrow__ico svg');
    var title = a.querySelector('.mrow__t').textContent;
<<<<<<< HEAD
    var feats = d.tags.map(function (t) { return '<li>' + CHECK + '<span></span></li>'; });
    panel.innerHTML =
      '<div class="md__head"><span class="md__ico"></span><h4 class="md__title"></h4></div>' +
      '<p class="md__desc"></p>' +
      '<h5 class="md__sub">أهم المميزات</h5>' +
      '<ul class="md__feats">' + feats.join('') + '</ul>';
    panel.querySelector('.md__ico').appendChild(svg.cloneNode(true));
    panel.querySelector('.md__title').textContent = title;
    panel.querySelector('.md__desc').textContent = d.desc;
    var spans = panel.querySelectorAll('.md__feats span');
    d.tags.forEach(function (t, i) { spans[i].textContent = t; });
=======

    elIco.innerHTML = '';
    if (svg) elIco.appendChild(svg.cloneNode(true));
    elTitle.textContent = title;
    elDesc.textContent = d.desc;
    elTags.innerHTML = '';
    d.tags.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      elTags.appendChild(li);
    });
    pv.classList.add('is-on');
    pv.setAttribute('aria-hidden', 'false');
    place();

    if (panel) {
      var feats = d.tags.map(function () { return '<li>' + CHECK + '<span></span></li>'; });
      panel.innerHTML =
        '<div class="md__head"><span class="md__ico"></span><h4 class="md__title"></h4></div>' +
        '<p class="md__desc"></p>' +
        '<h5 class="md__sub">أهم المميزات</h5>' +
        '<ul class="md__feats">' + feats.join('') + '</ul>';
      panel.querySelector('.md__ico').appendChild(svg.cloneNode(true));
      panel.querySelector('.md__title').textContent = title;
      panel.querySelector('.md__desc').textContent = d.desc;
      var spans = panel.querySelectorAll('.md__feats span');
      d.tags.forEach(function (t, i) { spans[i].textContent = t; });
    }
  }

  function hide() {
    current = null;
    pv.classList.remove('is-on');
    pv.setAttribute('aria-hidden', 'true');
>>>>>>> 6f15ea785a82c356774423fea8a556b7cb01c853
  }

  renderHint();

  mega.addEventListener('mouseover', function (e) {
<<<<<<< HEAD
    var a = rowOf(e.target);
    if (a && a !== current && window.matchMedia('(min-width: 1025px)').matches) show(a);
  });
  mega.addEventListener('focusin', function (e) {
    var a = rowOf(e.target);
    if (a && a !== current) show(a);
  });
  mega.addEventListener('mouseleave', function () { /* keep last item visible */ });
=======
    if (!mq.matches) return;
    var a = rowOf(e.target);
    if (a && a !== current) show(a);
  });
  mega.addEventListener('mouseleave', hide);
  mega.addEventListener('focusin', function (e) {
    if (!mq.matches) return;
    var a = rowOf(e.target);
    if (a) show(a);
  });
  mega.addEventListener('focusout', hide);

  window.addEventListener('resize', function () {
    if (!mq.matches) hide();
    else if (current) place();
  });
  window.addEventListener('scroll', function () {
    if (current) place();
  }, { passive: true });
>>>>>>> 6f15ea785a82c356774423fea8a556b7cb01c853
})();
