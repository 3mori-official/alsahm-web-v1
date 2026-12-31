/* ==========================================================================
   السهم سوفت — تفاعل الواجهة
   الميجا منيو (هوفر + كيبورد + إسكيب)، الدرج على الموبايل، الأكورديون،
   نموذج التواصل على واتساب، والفيديو. من غير أي مكتبات خارجية.
   ========================================================================== */
(function () {
  "use strict";

  var header = document.getElementById("siteHeader");
  var WA_NUMBER = "966554635042";
  var mq = window.matchMedia("(min-width: 1025px)");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ----------------------------------------------------------------------
     1) ظل الهيدر عند التمرير
     ---------------------------------------------------------------------- */
  function onScroll() {
    if (!header) return;
    if (window.scrollY > 4) header.setAttribute("data-scrolled", "true");
    else header.removeAttribute("data-scrolled", "true");
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ----------------------------------------------------------------------
     2) الشريط العلوي — يُقفل ويتفضل مقفول في نفس الجلسة
     ---------------------------------------------------------------------- */
  var topBar = document.getElementById("topBar");
  var topBarClose = document.getElementById("topBarClose");
  try {
    if (topBar && sessionStorage.getItem("alsahm-topbar") === "closed") topBar.hidden = true;
  } catch (e) {}
  if (topBar && topBarClose) {
    topBarClose.addEventListener("click", function () {
      topBar.hidden = true;
      try { sessionStorage.setItem("alsahm-topbar", "closed"); } catch (e) {}
    });
  }

  /* ----------------------------------------------------------------------
     3) الميجا منيو
     ---------------------------------------------------------------------- */
  /* المؤشر ممكن يكون واقف فوق زر المنيو وقت تحميل الصفحة (بعد كليك على لينك مثلاً)،
     فبنمنع القائمة إنها تتفتح لوحدها لحد ما المستخدم يحرّك المؤشر بنفسه. */
  var menuArmedAt = Date.now() + 450;

  var triggers = Array.prototype.slice.call(document.querySelectorAll("[data-menu-trigger]"));
  var panels = {};
  var openKey = null;
  var closeTimer = null;

  triggers.forEach(function (t) {
    var key = t.getAttribute("data-menu-trigger");
    var p = document.querySelector('[data-menu-panel="' + key + '"]');
    if (p) panels[key] = p;
  });

  function setState(key, open) {
    var t = document.querySelector('[data-menu-trigger="' + key + '"]');
    var p = panels[key];
    if (t) t.setAttribute("aria-expanded", open ? "true" : "false");
    if (p) {
      p.setAttribute("data-open", open ? "true" : "false");
      p.setAttribute("aria-hidden", open ? "false" : "true");
    }
  }

  function closeAll(except) {
    Object.keys(panels).forEach(function (k) {
      if (k === except) return;
      setState(k, false);
    });
    if (!except) openKey = null;
  }

  function openMenu(key) {
    if (closeTimer) { clearTimeout(closeTimer); closeTimer = null; }
    if (openKey === key) return;
    closeAll(key);
    openKey = key;
    setState(key, true);
    document.dispatchEvent(new CustomEvent("alsahm:menu", { detail: { open: true } }));
  }

  function closeMenu() {
    if (!openKey) return;
    setState(openKey, false);
    openKey = null;
    document.dispatchEvent(new CustomEvent("alsahm:menu", { detail: { open: false } }));
  }

  function scheduleClose() {
    if (closeTimer) clearTimeout(closeTimer);
    closeTimer = setTimeout(function () { closeAll(); }, 120);
  }

  triggers.forEach(function (t) {
    var key = t.getAttribute("data-menu-trigger");
    if (!panels[key]) return;
    var item = t.closest(".nav-item") || t;

    t.addEventListener("click", function (e) {
      if (t.tagName === "A" && t.getAttribute("href")) return; /* زر المنتجات بينقل لصفحة المنتجات */
      e.preventDefault();
      if (t.getAttribute("aria-expanded") === "true" && openKey === key) closeAll();
      else openMenu(key);
    });

    item.addEventListener("pointerenter", function (e) {
      if (e.pointerType === "touch") return;
      if (Date.now() < menuArmedAt) return; /* القائمة ما تتفتحش لوحدها لحظة تحميل الصفحة */
      if (mq.matches) openMenu(key);
    });
    item.addEventListener("pointermove", function (e) {
      if (e.pointerType === "touch") return;
      if (Date.now() < menuArmedAt) return;
      if (mq.matches && openKey !== key) openMenu(key);
    }, { once: true });
    item.addEventListener("pointerleave", function (e) {
      if (e.pointerType === "touch") return;
      scheduleClose();
    });

    item.addEventListener("focusin", function () {
      if (mq.matches) openMenu(key);
    });
    item.addEventListener("focusout", function (e) {
      if (!item.contains(e.relatedTarget)) scheduleClose();
    });
  });

  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (openKey) {
      var t = document.querySelector('[data-menu-trigger="' + openKey + '"]');
      closeAll();
      if (t) t.focus();
    }
    closeMobile();
    closeChatTeaser();
  });

  document.addEventListener("click", function (e) {
    if (!openKey) return;
    if (e.target.closest("[data-menu-trigger]") || e.target.closest(".mega")) return;
    closeAll();
  });

  mq.addEventListener("change", function () {
    closeAll();
    if (mq.matches) closeMobile();
  });

  /* ----------------------------------------------------------------------
     4) درج الموبايل
     ---------------------------------------------------------------------- */
  var mnav = document.getElementById("mobileNav");
  var scrim = document.getElementById("mobileScrim");
  var openBtn = document.getElementById("menuOpen");
  var closeBtn = document.getElementById("menuClose");
  var lastFocus = null;

  function openMobile() {
    if (!mnav) return;
    lastFocus = document.activeElement;
    mnav.setAttribute("data-open", "true");
    mnav.setAttribute("aria-hidden", "false");
    if (scrim) scrim.setAttribute("data-open", "true");
    document.documentElement.style.overflow = "hidden";
    if (openBtn) openBtn.setAttribute("aria-expanded", "true");
    if (closeBtn) closeBtn.focus();
  }

  function closeMobile() {
    if (!mnav || mnav.getAttribute("data-open") !== "true") return;
    mnav.setAttribute("data-open", "false");
    mnav.setAttribute("aria-hidden", "true");
    if (scrim) scrim.setAttribute("data-open", "false");
    document.documentElement.style.overflow = "";
    if (openBtn) openBtn.setAttribute("aria-expanded", "false");
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (openBtn) openBtn.addEventListener("click", openMobile);
  if (closeBtn) closeBtn.addEventListener("click", closeMobile);
  if (scrim) scrim.addEventListener("click", closeMobile);

  Array.prototype.forEach.call(document.querySelectorAll("[data-acc]"), function (btn) {
    var target = document.getElementById(btn.getAttribute("aria-controls"));
    if (!target) return;
    btn.addEventListener("click", function () {
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
      target.style.display = isOpen ? "none" : "block";
    });
  });

  /* ----------------------------------------------------------------------
     5) أكورديون الأسئلة الشائعة
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll(".acc-trigger"), function (btn) {
    btn.addEventListener("click", function () {
      var item = btn.closest(".acc-item");
      if (!item) return;
      var isOpen = item.getAttribute("data-open") === "true";
      var group = item.parentElement;
      if (group) {
        Array.prototype.forEach.call(group.children, function (sib) {
          if (sib !== item && sib.classList && sib.classList.contains("acc-item")) {
            sib.setAttribute("data-open", "false");
            var b = sib.querySelector(".acc-trigger");
            if (b) b.setAttribute("aria-expanded", "false");
          }
        });
      }
      item.setAttribute("data-open", isOpen ? "false" : "true");
      btn.setAttribute("aria-expanded", isOpen ? "false" : "true");
    });
  });

  /* ----------------------------------------------------------------------
     6) فوتر الموبايل — الأعمدة تفتح وتقفل
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll(".footer-col"), function (col) {
    var head = col.querySelector("h5");
    if (!head) return;
    head.setAttribute("role", "button");
    head.setAttribute("tabindex", "0");
    head.setAttribute("aria-expanded", "false");
    function toggle() {
      if (window.innerWidth > 768) return;
      var open = col.getAttribute("data-open") === "true";
      col.setAttribute("data-open", open ? "false" : "true");
      head.setAttribute("aria-expanded", open ? "false" : "true");
    }
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
  });

  /* ----------------------------------------------------------------------
     7) الظهور التدريجي عند التمرير
     ---------------------------------------------------------------------- */
  var reveals = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add("is-in");
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ----------------------------------------------------------------------
     8) نموذج التواصل — يجهّز رسالة واتساب
     ---------------------------------------------------------------------- */
  var form = document.getElementById("contactForm");
  if (form) {
    var status = document.getElementById("formStatus");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      function get(id) {
        var el = document.getElementById(id);
        return el ? el.value.trim() : "";
      }
      var name = get("full-name");
      var phone = get("phone");
      var email = get("email");
      var company = get("company");
      var pkg = get("package");
      var details = get("details");
      var agree = document.getElementById("privacy");

      var problems = [];
      if (name.length < 2) problems.push("الاسم الكامل");
      if (!/^(\+?966|0)?5\d{8}$/.test(phone.replace(/[\s-]/g, ""))) problems.push("رقم جوال سعودي صحيح");
      if (!details) problems.push("تفاصيل الطلب");
      if (agree && !agree.checked) problems.push("الموافقة على سياسة الخصوصية");

      if (problems.length) {
        if (status) {
          status.textContent = "محتاج ناقص: " + problems.join("، ");
          status.className = "mt-3 text-sm font-bold text-red-600";
        }
        return;
      }

      var lines = ["طلب من موقع السهم سوفت", "الاسم: " + name, "الجوال: " + phone];
      if (email) lines.push("البريد: " + email);
      if (company) lines.push("النشاط: " + company);
      if (pkg) lines.push("الباقة المهتم بها: " + pkg);
      lines.push("التفاصيل: " + details);

      var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(lines.join("\n"));
      if (status) {
        status.textContent = "بنجهّز رسالتك على واتساب… لو ما فتحتش، اضغط زر واتساب تحت.";
        status.className = "mt-3 text-sm font-bold text-brand";
      }
      window.open(url, "_blank", "noopener");
    });
  }

  /* ----------------------------------------------------------------------
     9) الفيديو التعريفي — كافر: غلاف محلي وزر تشغيل، والفيديو مايتحمّلش غير بالضغط
     ---------------------------------------------------------------------- */
  var videoBox = document.getElementById("videoBox");
  var videoPlay = document.getElementById("videoPlay");
  if (videoBox && videoPlay) {
    var videoFallback = document.getElementById("videoFallback");
    var videoId = videoBox.getAttribute("data-video-id");
    var YT_WATCH = "https://www.youtube.com/watch?v=" + encodeURIComponent(videoId || "");
    var FAIL_KEY = "alsahm-video-embed-failed";
    var facadeHTML = videoBox.innerHTML;
    var started = false;
    var watchdog = null;

    var failKeyOn = function () {
      try { return sessionStorage.getItem(FAIL_KEY) === "1"; } catch (e) { return false; }
    };
    var rememberFail = function () {
      try { sessionStorage.setItem(FAIL_KEY, "1"); } catch (e) {}
    };
    var showFallbackLink = function () { if (videoFallback) videoFallback.hidden = false; };
    var openYouTube = function () {
      var w = null;
      try { w = window.open(YT_WATCH, "_blank", "noopener"); } catch (e) {}
      if (!w) {
        // المتصفح منع التاب الجديد — نظهر اللينك بدل ما نسيبه من غير مخرج
        showFallbackLink();
        if (videoFallback) videoFallback.focus();
      }
    };

    // الغلاف + زر واضح "شاهد على يوتيوب" (بعد فشل الإمبيدد)
    var toYouTubeState = function () {
      videoBox.innerHTML = facadeHTML;
      showFallbackLink();
      var btn = document.getElementById("videoPlay");
      if (btn) {
        btn.setAttribute("aria-label", "شاهد الفيديو على يوتيوب");
        btn.addEventListener("click", openYouTube);
      }
      started = true;
    };

    var startVideo = function () {
      if (started) return;
      started = true;

      // ملف محلي (file:) يوتيوب بيرفض الإمبيدد فيه، وكمان لو الإمبيدد فشل قبل كده
      if (!videoId || location.protocol === "file:" || failKeyOn()) {
        openYouTube();
        return;
      }

      var params = "autoplay=1&rel=0&playsinline=1&modestbranding=1&enablejsapi=1";
      if (location.protocol === "http:" || location.protocol === "https:") {
        params += "&origin=" + encodeURIComponent(location.origin);
      }

      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(videoId) + "?" + params;
      iframe.title = "السهم سوفت — مين إحنا باختصار؟";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
      iframe.allowFullscreen = true;
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");

      videoBox.innerHTML = "";
      videoBox.appendChild(iframe);

      var loaded = false;
      var cleanup = function () {
        window.removeEventListener("message", onMessage);
        if (watchdog) { clearTimeout(watchdog); watchdog = null; }
      };
      var fail = function () {
        cleanup();
        rememberFail();
        toYouTubeState();
      };
      var onMessage = function (ev) {
        if (ev.origin !== "https://www.youtube.com" && ev.origin !== "https://www.youtube-nocookie.com") return;
        var data;
        try { data = typeof ev.data === "string" ? JSON.parse(ev.data) : ev.data; } catch (e) { return; }
        if (!data || !data.event) return;
        // أي رسالة من الـ API معناها المشغل عايش — نلغي المؤقت
        if (watchdog) { clearTimeout(watchdog); watchdog = null; }
        if (data.event === "onError") fail();
      };
      window.addEventListener("message", onMessage);

      var ping = function () {
        try { iframe.contentWindow.postMessage(JSON.stringify({ event: "listening", id: "videoBox" }), "*"); } catch (e) {}
      };
      iframe.addEventListener("load", function () {
        loaded = true;
        ping();
        setTimeout(ping, 600);
        setTimeout(ping, 1500);
        setTimeout(ping, 3000);
      });

      // 8 ثواني: الفولباك بس لو الإطار ما اتحمّلش خالص.
      // لو اتحمّل وساكت أو لسه بيحمّل — بنسيبه في مكانه من غير ما نكسره.
      watchdog = setTimeout(function () {
        watchdog = null;
        if (!loaded) fail();
      }, 8000);
    };

    videoPlay.addEventListener("click", startVideo);
  }

  /* ----------------------------------------------------------------------
     10) اختيار الباقة من رابط الصفحة (contact.html?package=pos)
     ---------------------------------------------------------------------- */
  var pkgSelect = document.getElementById("package");
  if (pkgSelect && window.location.search) {
    var params = new URLSearchParams(window.location.search);
    var wanted = params.get("package");
    var map = {
      pos: "باقة المبيعات ونقاط البيع",
      inventory: "باقة المبيعات والمخزون",
      erp: "الباقة الشاملة",
      custom: "حلول مخصصة",
      hardware: "أخرى",
      partner: "أخرى"
    };
    if (wanted && map[wanted]) {
      Array.prototype.forEach.call(pkgSelect.options, function (opt) {
        if (opt.value === map[wanted]) pkgSelect.value = opt.value;
      });
      if (wanted === "hardware" || wanted === "partner") {
        var d = document.getElementById("details");
        if (d && !d.value) d.value = wanted === "hardware"
          ? "محتاج عرض سعر للأجهزة والملحقات."
          : "محتاج تفاصيل برنامج الشركاء للمحاسبين.";
      }
    }
  }

  /* ----------------------------------------------------------------------
     11) سنة الحقوق
     ---------------------------------------------------------------------- */
  Array.prototype.forEach.call(document.querySelectorAll("[data-year]"), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ----------------------------------------------------------------------
     12) الشات — إغلاق التيزر من هنا (منطق المحادثة في chat.js)
     ---------------------------------------------------------------------- */
  var teaser = document.getElementById("chatTeaser");
  function closeChatTeaser() {
    if (!teaser) return;
    teaser.setAttribute("data-show", "false");
    var widget = document.getElementById("chatWidget");
    if (widget) widget.setAttribute("data-seen", "true");
    try { sessionStorage.setItem("alsahm-chat-teaser", "dismissed"); } catch (e) {}
  }
  window.alsahmCloseChatTeaser = closeChatTeaser;
})();

/* ----------------------------------------------------------------------
   13) فيديو سكشن المحاسبة: تشغيل عند الظهور + أزرار تشغيل وصوت
   ---------------------------------------------------------------------- */
(function () {
  var v = document.getElementById("promoVideo");
  if (!v) return;
  var playBtn = document.getElementById("promoPlay");
  var muteBtn = document.getElementById("promoMute");
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var userPaused = false;

  function syncPlay() {
    if (playBtn) playBtn.setAttribute("data-state", v.paused ? "paused" : "playing");
  }
  function syncMute() {
    if (muteBtn) muteBtn.setAttribute("data-state", v.muted ? "muted" : "unmuted");
  }

  if (playBtn) {
    playBtn.addEventListener("click", function () {
      if (v.paused) {
        userPaused = false;
        var pr = v.play();
        if (pr && pr.catch) pr.catch(function () {});
      } else {
        userPaused = true;
        v.pause();
      }
      syncPlay();
    });
  }
  if (muteBtn) {
    muteBtn.addEventListener("click", function () {
      v.muted = !v.muted;
      if (!v.muted && v.paused) {
        var pr2 = v.play();
        if (pr2 && pr2.catch) pr2.catch(function () {});
      }
      syncMute();
    });
  }
  v.addEventListener("play", syncPlay);
  v.addEventListener("pause", syncPlay);

  if (!reduced && "IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          if (v.paused && !userPaused) {
            var pr3 = v.play();
            if (pr3 && pr3.catch) pr3.catch(function () {});
          }
        } else if (!v.paused) {
          v.pause();
        }
      });
    }, { threshold: 0.5 });
    io.observe(v);
  }

  syncPlay();
  syncMute();
})();


/* ==========================================================================
   إحساس الهوفر/الضغط على الناف بار في كل الأجهزة
   - أول لمسة بتحوّل الجهاز لوضع اللمس (is-touch) فالهوفر المعلّق بيتوقف
   - الضغط بيضيف is-press وبيرجع الحالة بعد رفع الإصبع
   ========================================================================== */
(function () {
  "use strict";
  var root = document.documentElement;
  var SEL = ".nav-item__btn,.mnav-acc-btn,.mnav-link,.mnav-close,.hamburger,.mobile-bar .btn";
  var current = null, timer = null;

  function markTouch() { root.classList.add("is-touch"); }
  document.addEventListener("touchstart", markTouch, { passive: true, once: true });
  if (window.matchMedia && window.matchMedia("(hover: none) and (pointer: coarse)").matches) markTouch();

  function clearPress() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (current) { current.classList.remove("is-press"); current = null; }
  }
  document.addEventListener("pointerdown", function (e) {
    var el = e.target && e.target.closest ? e.target.closest(SEL) : null;
    if (!el) return;
    clearPress();
    current = el.classList.contains("nav-item__btn") ? (el.closest(".nav-item") || el) : el;
    current.classList.add("is-press");
    timer = setTimeout(clearPress, 900);
  }, { passive: true });
  document.addEventListener("pointerup", clearPress, { passive: true });
  document.addEventListener("pointercancel", clearPress, { passive: true });
  window.addEventListener("blur", clearPress);
})();
