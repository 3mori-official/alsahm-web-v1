/* Hover preview for the products mega menu (desktop only).
   Content is taken from each product page's description. */
(function () {
  var mega = document.getElementById('menu-products');
  if (!mega) return;

  var mq = window.matchMedia('(min-width: 1025px)');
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
      /* لو مفيش مكان على الجنب، نحطها تحت القائمة */
      left = Math.max(12, Math.min(r.left, vw - w - 12));
      top = r.bottom + 12;
    }
    pv.style.left = left + 'px';
    pv.style.top = top + 'px';
  }

  function show(a) {
    var key = a.getAttribute('href');
    var d = DATA[key];
    if (!d) return;
    current = a;
    var svg = a.querySelector('.mrow__ico svg');
    elIco.innerHTML = '';
    if (svg) elIco.appendChild(svg.cloneNode(true));
    elTitle.textContent = a.querySelector('.mrow__t').textContent;
    elDesc.textContent = d.desc;
    elTags.innerHTML = '';
    d.tags.forEach(function (t) {
      var li = document.createElement('li');
      li.textContent = t;
      elTags.appendChild(li);
    });
    pv.classList.add('is-on');
    place();
  }

  function hide() {
    current = null;
    pv.classList.remove('is-on');
  }

  function rowOf(target) {
    var a = target && target.closest ? target.closest('a.mrow') : null;
    return a && mega.contains(a) ? a : null;
  }

  mega.addEventListener('mouseover', function (e) {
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
})();
