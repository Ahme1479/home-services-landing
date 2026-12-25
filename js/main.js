/**
 * أسطى — front-end interactions.
 * Renders demo content from window.SITE_CONFIG, wires up navigation,
 * service pre-selection, form validation and the WhatsApp hand-off.
 */
(function ($) {
  "use strict";

  var cfg = window.SITE_CONFIG;
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- Digit & phone helpers ---------------- */

  var ARABIC_DIGITS = { "٠": "0", "١": "1", "٢": "2", "٣": "3", "٤": "4", "٥": "5", "٦": "6", "٧": "7", "٨": "8", "٩": "9",
    "۰": "0", "۱": "1", "۲": "2", "۳": "3", "۴": "4", "۵": "5", "۶": "6", "۷": "7", "۸": "8", "۹": "9" };

  function normalizeDigits(str) {
    return String(str || "").replace(/[٠-٩۰-۹]/g, function (d) { return ARABIC_DIGITS[d]; });
  }

  // Accepts 05XXXXXXXX, 5XXXXXXXX, 9665XXXXXXXX, +9665XXXXXXXX, with spaces/dashes.
  function normalizePhone(raw) {
    var s = normalizeDigits(raw).replace(/[\s\-().]/g, "");
    s = s.replace(/^\+/, "");
    if (s.indexOf("00966") === 0) s = s.slice(5);
    else if (s.indexOf("966") === 0 && s.length === 12) s = s.slice(3);
    if (s.indexOf("0") === 0 && s.length === 10) s = s.slice(1);
    return s;
  }

  function isValidSaudiMobile(raw) {
    var s = normalizePhone(raw);
    return /^5\d{8}$/.test(s);
  }

  /* ---------------- WhatsApp helpers ---------------- */

  function buildWaUrl(message) {
    var num = (cfg.whatsappNumber || "").replace(/\D/g, "");
    var base = num ? "https://wa.me/" + num + "?text=" : "https://wa.me/?text=";
    return base + encodeURIComponent(message);
  }

  /* ---------------- Responsive image helper ---------------- */

  // Builds a responsive <img> for a base name in assets/img/ with pre-generated
  // -{width}.webp variants (see assets/img/*.webp). width/height stay at a
  // fixed 4:3 ratio purely so the browser can reserve layout space (no CLS);
  // actual rendered size is controlled by CSS.
  function buildResponsiveImg(opts) {
    var widths = opts.widths;
    var srcset = widths
      .map(function (w) { return "assets/img/" + opts.name + "-" + w + ".webp " + w + "w"; })
      .join(", ");
    var fallback = "assets/img/" + opts.name + "-" + widths[widths.length - 1] + ".webp";
    return (
      '<img class="' + (opts.cls || "") + '" ' +
      'src="' + fallback + '" ' +
      'srcset="' + srcset + '" ' +
      'sizes="' + opts.sizes + '" ' +
      'width="4" height="3" ' +
      'alt="' + opts.alt + '" ' +
      'loading="' + (opts.loading || "lazy") + '" decoding="async"' +
      (opts.fetchpriority ? ' fetchpriority="' + opts.fetchpriority + '"' : "") +
      " />"
    );
  }

  function renderMedia() {
    $("#heroPhotoWrap").html(
      buildResponsiveImg({
        name: cfg.media.hero.name,
        widths: cfg.media.hero.widths,
        alt: cfg.media.hero.alt,
        cls: "hero__photo",
        sizes: "(min-width: 900px) 500px, 100vw",
        loading: "eager",
        fetchpriority: "high",
      })
    );

    $("#techCtaMedia").html(
      buildResponsiveImg({
        name: cfg.media.technicianJoin.name,
        widths: cfg.media.technicianJoin.widths,
        alt: cfg.media.technicianJoin.alt,
        cls: "tech-cta__photo",
        sizes: "(min-width: 860px) 480px, 100vw",
      })
    );
  }

  /* ---------------- Render demo data ---------------- */

  function renderContactInfo() {
    $("#heroCity").text("خدمة فنية في " + cfg.city);
    $("#heroHours").text(cfg.hours);

    $("#headerCallNum").text(cfg.phone);
    $("#mobileNavCallNum").text(cfg.phone);

    $("#bookingPhone").text(cfg.phone);
    $("#bookingHours").text(cfg.hours);
    $("#bookingDistricts").text(cfg.districts.join("، "));

    $("#footerTagline").text(cfg.brand.tagline);
    $("#footerPhone").text(cfg.phone);
    $("#footerEmail").text(cfg.email);
    $("#footerMailLink").attr("href", "mailto:" + cfg.email);
    $("#footerHours").text(cfg.hours);
    $("#footerYear").text(new Date().getFullYear());

    var chips = $("#footerDistricts");
    cfg.districts.forEach(function (d) { chips.append($("<span>").text(d)); });

    $("#technicianJoin").attr("href", buildWaUrl(cfg.messages.technician));
  }

  function renderServices() {
    var grid = $("#servicesGrid");
    var frag = $(document.createDocumentFragment());
    cfg.services.forEach(function (svc) {
      var photo = buildResponsiveImg({
        name: svc.image,
        widths: cfg.serviceImageWidths,
        alt: svc.imageAlt,
        cls: "service-card__photo",
        sizes: "(min-width: 1100px) 260px, (min-width: 600px) 45vw, calc(100vw - 2rem)",
      });
      var card = $(
        '<button type="button" class="service-card" style="--card-accent: var(--color-' + svc.accent + ')" ' +
        'data-service-id="' + svc.id + '" data-service-name="' + svc.name + '" aria-pressed="false">' +
          '<span class="service-card__photo-wrap">' + photo + "</span>" +
          '<span class="service-card__badge"><svg class="icon" aria-hidden="true"><use href="#icon-check"></use></svg>تم الاختيار</span>' +
          '<span class="service-card__body">' +
            '<span class="service-card__icon"><svg class="icon" aria-hidden="true"><use href="#' + svc.icon + '"></use></svg></span>' +
            "<h3>" + svc.name + "</h3>" +
            "<p>" + svc.description + "</p>" +
          "</span>" +
        "</button>"
      );
      frag.append(card);
    });
    grid.append(frag);
  }

  function renderSteps() {
    var list = $("#howSteps");
    var frag = $(document.createDocumentFragment());
    cfg.steps.forEach(function (step) {
      var li = $(
        '<li class="how__step">' +
          '<span class="how__step-top">' +
            '<span class="how__step-num"></span>' +
            '<svg class="icon how__step-icon" aria-hidden="true"><use href="#' + step.icon + '"></use></svg>' +
          "</span>" +
          "<h3>" + step.title + "</h3>" +
          "<p>" + step.text + "</p>" +
        "</li>"
      );
      frag.append(li);
    });
    list.append(frag);
  }

  function renderTrust() {
    var grid = $("#trustGrid");
    var frag = $(document.createDocumentFragment());
    cfg.trust.forEach(function (item) {
      var row = $(
        '<div class="trust-item">' +
          '<span class="trust-item__icon"><svg class="icon" aria-hidden="true"><use href="#' + item.icon + '"></use></svg></span>' +
          "<p>" + item.text + "</p>" +
        "</div>"
      );
      frag.append(row);
    });
    grid.append(frag);
  }

  function renderSelectOptions() {
    var districtSelect = $("#f-district");
    cfg.districts.forEach(function (d) {
      districtSelect.append($("<option>").val(d).text(d));
    });

    var serviceSelect = $("#f-service");
    cfg.services.forEach(function (s) {
      serviceSelect.append($("<option>").val(s.name).text(s.name));
    });
  }

  /* ---------------- Header & navigation ---------------- */

  function initHeaderScroll() {
    var header = $("#siteHeader");
    function update() { header.toggleClass("is-scrolled", window.scrollY > 8); }
    $(window).on("scroll", update);
    update();
  }

  function initMobileNav() {
    var toggle = $("#navToggle");
    var panel = $("#mobileNav");

    toggle.on("click", function () {
      var expanded = toggle.attr("aria-expanded") === "true";
      toggle.attr("aria-expanded", String(!expanded));
      if (expanded) {
        panel.slideUp(reduceMotion ? 0 : 180, function () { panel.attr("hidden", true); });
      } else {
        panel.removeAttr("hidden").hide().slideDown(reduceMotion ? 0 : 180);
      }
    });

    panel.on("click", "a", function () {
      toggle.attr("aria-expanded", "false");
      panel.slideUp(reduceMotion ? 0 : 180, function () { panel.attr("hidden", true); });
    });
  }

  function smoothScrollTo(targetSelector) {
    var $target = $(targetSelector);
    if (!$target.length) return;
    var headerH = $("#siteHeader").outerHeight() || 0;
    var top = $target.offset().top - headerH - 12;
    if (reduceMotion) {
      window.scrollTo(0, top);
    } else {
      $("html, body").animate({ scrollTop: top }, 450);
    }
  }

  function initSmoothScroll() {
    $(document).on("click", ".js-scroll-to, .main-nav a, .mobile-nav a[href^='#']", function (e) {
      var href = $(this).attr("href") || $(this).data("target");
      if (!href || href.charAt(0) !== "#") return;
      var target = $(href);
      if (!target.length) return;
      e.preventDefault();
      smoothScrollTo(href);
      history.replaceState(null, "", href);
    });
  }

  /* ---------------- Service pre-selection ---------------- */

  function initServiceCards() {
    $("#servicesGrid").on("click", ".service-card", function () {
      var $card = $(this);
      var name = $card.data("service-name");

      $(".service-card").removeClass("is-selected").attr("aria-pressed", "false");
      $card.addClass("is-selected").attr("aria-pressed", "true");

      $("#f-service").val(name).trigger("change");
      clearFieldError("service");

      smoothScrollTo("#booking");

      var $select = $("#f-service");
      $select.css("transition", "box-shadow .3s ease").css("box-shadow", "0 0 0 4px rgba(246,180,14,.4)");
      setTimeout(function () { $select.css("box-shadow", ""); }, 900);
    });
  }

  /* ---------------- Sticky mobile CTA ---------------- */

  function initStickyCta() {
    var sticky = document.getElementById("stickyCta");
    var hero = document.getElementById("hero");
    var booking = document.getElementById("booking");
    if (!sticky || !("IntersectionObserver" in window)) return;

    var pastHero = false;
    var onBooking = false;

    function update() {
      var $sticky = $(sticky);
      if (!pastHero || onBooking) $sticky.addClass("is-hidden");
      else $sticky.removeClass("is-hidden");
    }

    var heroObs = new IntersectionObserver(function (entries) {
      pastHero = entries[0].boundingClientRect.top < 0;
      update();
    }, { threshold: 0 });
    heroObs.observe(hero);

    var bookingObs = new IntersectionObserver(function (entries) {
      onBooking = entries[0].isIntersecting;
      update();
    }, { threshold: 0.15 });
    bookingObs.observe(booking);
  }

  /* ---------------- Form validation & submit ---------------- */

  var validators = {
    name: function (v) {
      v = v.trim();
      return v.length >= 2 ? "" : "يرجى إدخال الاسم الكامل (حرفين على الأقل).";
    },
    phone: function (v) {
      return isValidSaudiMobile(v) ? "" : "يرجى إدخال رقم جوال سعودي صحيح، مثل 0555123456.";
    },
    district: function (v) {
      return v ? "" : "يرجى اختيار الحي.";
    },
    service: function (v) {
      return v ? "" : "يرجى اختيار نوع الخدمة.";
    },
    description: function (v) {
      v = v.trim();
      return v.length >= 10 ? "" : "يرجى وصف المشكلة بشكل أوضح (10 أحرف على الأقل).";
    },
  };

  function clearFieldError(name) {
    $("#f-" + name).closest(".field").removeClass("has-error");
    $("#err-" + name).text("");
  }

  function setFieldError(name, msg) {
    $("#f-" + name).closest(".field").addClass("has-error");
    $("#err-" + name).text(msg);
  }

  function validateField(name) {
    var val = $("#f-" + name).val() || "";
    var msg = validators[name](val);
    if (msg) setFieldError(name, msg);
    else clearFieldError(name);
    return !msg;
  }

  function initFormValidationUX() {
    Object.keys(validators).forEach(function (name) {
      $("#f-" + name).on("blur change", function () { validateField(name); });
    });
    $("#f-phone").on("input", function () {
      this.value = normalizeDigits(this.value).replace(/[^\d+\s\-()]/g, "");
    });
  }

  function showStatus(message, isError) {
    var box = $("#formStatus");
    box.toggleClass("is-error", !!isError);
    $("#formStatusText").text(message);
    box.removeAttr("hidden");
  }

  function initBookingForm() {
    $("#bookingForm").on("submit", function (e) {
      e.preventDefault();

      var fields = ["name", "phone", "district", "service", "description"];
      var ok = true;
      var firstInvalid = null;
      fields.forEach(function (name) {
        var valid = validateField(name);
        if (!valid) {
          ok = false;
          if (!firstInvalid) firstInvalid = name;
        }
      });

      if (!ok) {
        showStatus("يرجى تصحيح الحقول المظلّلة قبل الإرسال.", true);
        $("#f-" + firstInvalid).trigger("focus");
        return;
      }

      var data = {
        name: $("#f-name").val().trim(),
        phone: normalizePhone($("#f-phone").val()),
        district: $("#f-district").val(),
        service: $("#f-service").val(),
        description: $("#f-description").val().trim(),
      };

      var message = cfg.messages.booking(data);
      var url = buildWaUrl(message);

      $("#whatsappFallback").attr("href", url);
      showStatus("تم تجهيز طلبك. إذا لم يفتح واتساب تلقائياً خلال ثوانٍ، اضغط الزر أدناه.", false);

      window.open(url, "_blank", "noopener");
    });
  }

  /* ---------------- Init ---------------- */

  $(function () {
    renderContactInfo();
    renderMedia();
    renderServices();
    renderSteps();
    renderTrust();
    renderSelectOptions();

    initHeaderScroll();
    initMobileNav();
    initSmoothScroll();
    initServiceCards();
    initStickyCta();
    initFormValidationUX();
    initBookingForm();
  });
})(window.jQuery);
