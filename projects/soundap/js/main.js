/*  main  */

$(function () {
  "use strict";

  /*  вызовы  */
  initBurgerMenu();
  initFixedNavbar();
  initSmoothScroll();
  initPhoneFields();
  initModals();
  initForms();
  initSlider();
  initProtectMenuText();
  initCursorGlow();
  initScrollReveal();
  initReadingProgress();

  /*  тяжёлые модули  */
  $(window).on("load", function () {
    initRellax();
    initCircleOnS();
  });

  /*  пересчёт круга при ресайзе  */
  let resizeTimer;
  $(window).on("resize", function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      if (typeof updateCirclePosition === "function") {
        updateCirclePosition();
      }
    }, 150);
  });

  /*  появление секций  */
  function initScrollReveal() {
    // Выбираем все секции и футер
    const sections = document.querySelectorAll("section, footer");

    if (!("IntersectionObserver" in window)) {
      sections.forEach((s) => s.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin: "0px 0px -100px 0px",
        threshold: 0.1,
      },
    );

    sections.forEach((s, i) => {
      // i === 0 — это секция .main (Hero)
      // i === 1 — это секция .video-fullscreen (Видео)
      // Мы оставляем их сразу видимыми, без эффекта
      if (i === 0 || i === 1) {
        s.classList.add("revealed");
        return;
      }

      // Для всех остальных (начиная с о SAP) включаем эффект
      s.classList.add("will-reveal");
      observer.observe(s);
    });
  }

  /*  бургер-меню  */
  function initBurgerMenu() {
    const $burger = $(".burger-menu");
    const $nav = $(".header-nav");
    const $body = $("body");

    if (!$burger.length || !$nav.length) return;

    $burger.attr({ "aria-expanded": "false", "aria-controls": "header-nav" });
    $nav.attr({ id: "header-nav", "aria-hidden": "true" });

    const closeMenu = () => {
      $burger.removeClass("active").attr("aria-expanded", "false");
      $nav.removeClass("active").attr("aria-hidden", "true");
      $body.removeClass("menu-open");
    };

    $burger.on("click", function (e) {
      e.stopPropagation();
      const open = !$burger.hasClass("active");
      $burger.toggleClass("active", open).attr("aria-expanded", String(open));
      $nav.toggleClass("active", open).attr("aria-hidden", String(!open));
      $body.toggleClass("menu-open", open);
    });

    $nav.find(".header-nav-link").on("click", closeMenu);

    $(document).on("click", function (e) {
      if (
        $nav.hasClass("active") &&
        !$nav.is(e.target) &&
        $nav.has(e.target).length === 0 &&
        !$burger.is(e.target) &&
        $burger.has(e.target).length === 0
      ) {
        closeMenu();
      }
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape") closeMenu();
    });

    $(window).on("resize", function () {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  /*  плавная прокрутка  */
  function initSmoothScroll() {
    const $navbar = $(".nav");

    const scrollTo = (top) => {
      $("html, body").animate({ scrollTop: top }, 500);
    };

    const closeMenu = () => {
      $(".burger-menu").removeClass("active");
      $(".header-nav").removeClass("active");
      $("body").removeClass("menu-open");
    };

    $('a[href^="#"]:not([href="#"])').on("click", function (e) {
      const $target = $($(this).attr("href"));
      if (!$target.length) return;
      e.preventDefault();
      const offset = $navbar.outerHeight() || 100;
      scrollTo($target.offset().top - offset);
      closeMenu();
    });

    $(".phone-link, .header-phone-link").on("click", function (e) {
      const $req = $(".request-section");
      if (!$req.length) return;
      e.preventDefault();
      const offset = $navbar.outerHeight() || 100;
      scrollTo($req.offset().top - offset);
      closeMenu();
    });
  }
  // фиксированный навбра
  function initFixedNavbar() {
    const $navbar = $(".nav");
    if (!$navbar.length) return;

    let ticking = false;

    const onScroll = () => {
      const fixed = window.scrollY > 100;
      $navbar.toggleClass("fixed", fixed);
      ticking = false;
    };

    $(window).on("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(onScroll);
        ticking = true;
      }
    });
  }
  /*  телефонные поля  */
  function initPhoneFields() {
    const countries = [
      { code: "RU", name: "Россия", dial: "+7", flag: "🇷🇺" },
      { code: "KZ", name: "Казахстан", dial: "+7", flag: "🇰🇿" },
      { code: "BY", name: "Беларусь", dial: "+375", flag: "🇧🇾" },
      { code: "UA", name: "Украина", dial: "+380", flag: "🇺🇦" },
      { code: "US", name: "США", dial: "+1", flag: "🇺🇸" },
      { code: "GB", name: "Великобритания", dial: "+44", flag: "🇬🇧" },
      { code: "DE", name: "Германия", dial: "+49", flag: "🇩🇪" },
      { code: "FR", name: "Франция", dial: "+33", flag: "🇫🇷" },
      { code: "IT", name: "Италия", dial: "+39", flag: "🇮🇹" },
      { code: "ES", name: "Испания", dial: "+34", flag: "🇪🇸" },
    ];

    $(".phone-input-wrapper").each(function () {
      const $wrap = $(this);
      const $sel = $wrap.find(".country-selector");
      const $flag = $wrap.find(".country-flag");
      const $code = $wrap.find(".country-code");
      const $dd = $wrap.find(".country-dropdown");
      const $input = $wrap.find(".phone-input");

      if (
        !$sel.length ||
        !$flag.length ||
        !$code.length ||
        !$dd.length ||
        !$input.length
      )
        return;

      let current = countries[0];

      const setCountry = (c) => {
        current = c;
        $flag.text(c.flag);
        $code.text(c.dial);
        $input.attr(
          "placeholder",
          c.code === "RU" || c.code === "KZ"
            ? "(000) 000-00-00"
            : "Введите номер",
        );
      };

      const closeDropdown = () => {
        $sel.removeClass("active");
        $dd.removeClass("active");
      };

      $dd.empty();
      countries.forEach((c) => {
        const $opt = $(`
        <div class="country-option">
          <div class="country-flag">${c.flag}</div>
          <span class="country-name">${c.name}</span>
          <span class="country-code">${c.dial}</span>
        </div>
      `);
        $opt.on("click", (e) => {
          e.stopPropagation();
          setCountry(c);
          closeDropdown();
          $input.trigger("focus");
        });
        $dd.append($opt);
      });

      $sel.on("click", function (e) {
        e.stopPropagation();
        if ($dd.hasClass("active")) {
          closeDropdown();
        } else {
          $sel.addClass("active");
          $dd.addClass("active");
        }
      });

      $input.on("input", function () {
        const el = this;
        const pos = el.selectionStart;
        const oldLen = el.value.length;
        let v = el.value.replace(/\D/g, "");
        let out;

        if (current.code === "RU" || current.code === "KZ") {
          out = "";
          if (v.length > 0) out = "(" + v.substring(0, 3);
          if (v.length > 3) out += ") " + v.substring(3, 6);
          if (v.length > 6) out += "-" + v.substring(6, 8);
          if (v.length > 8) out += "-" + v.substring(8, 10);
        } else {
          out = v;
        }

        if (out !== el.value) {
          el.value = out;
          const newPos = Math.max(0, pos + (out.length - oldLen));
          try {
            el.setSelectionRange(newPos, newPos);
          } catch (_) {}
        }
      });

      setCountry(current);
    });

    $(document).on("click", function (e) {
      $(".country-selector.active").each(function () {
        const $sel = $(this);
        const $dd = $sel.siblings(".country-dropdown");
        if (
          !$sel.is(e.target) &&
          $sel.has(e.target).length === 0 &&
          !$dd.is(e.target) &&
          $dd.has(e.target).length === 0
        ) {
          $sel.removeClass("active");
          $dd.removeClass("active");
        }
      });
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape") {
        $(".country-selector.active").removeClass("active");
        $(".country-dropdown.active").removeClass("active");
      }
    });
  }

  /*  модалки  */
  function openModal($modal) {
    if (!$modal.length) return;
    $modal.css("display", "flex");
    $("body").css("overflow", "hidden");
    requestAnimationFrame(() => $modal.css("opacity", "1"));
  }

  function closeModal($modal) {
    if (!$modal.length) return;
    $modal.css("opacity", "0");
    setTimeout(() => {
      $modal.css("display", "none");
      $("body").css("overflow", "");
    }, 300);
  }

  function initModals() {
    $(document).on("click", "[data-modal]", function (e) {
      e.preventDefault();
      const modalId = $(this).data("modal");
      if (!modalId) return;
      const $modal = $("#" + modalId);
      if ($modal.length) openModal($modal);
    });

    $(document).on("click", ".close-btn, .close-modal-btn", function (e) {
      e.preventDefault();
      closeModal($(this).closest(".modal-overlay"));
    });

    $(".modal-overlay").on("click", function (e) {
      if (e.target === this) closeModal($(this));
    });

    $(document).on("keydown", function (e) {
      if (e.key !== "Escape") return;
      $('.modal-overlay[style*="display: flex"]').each(function () {
        closeModal($(this));
      });
      const $success = $("#successModal");
      if ($success.css("display") === "flex") closeSuccessModal();
    });

    $(".modal-overlay").css({ display: "none", opacity: "0" });
    $("#successModal").css({ display: "none", opacity: "0" });
  }

  /*  модалка успеха  */
  let successTimer = null;

  function openSuccessModal() {
    const $success = $("#successModal");
    if (!$success.length) {
      console.error("Модальное окно #successModal не найдено в HTML!");
      return;
    }

    // Принудительно задаем стили через JS, чтобы никакой CSS не мешал
    $success.css({
      display: "flex",
      opacity: "1",
      visibility: "visible",
      "z-index": "999999",
    });

    $("body").css("overflow", "hidden");

    clearTimeout(successTimer);
    successTimer = setTimeout(closeSuccessModal, 5000);
  }

  function closeSuccessModal() {
    const $success = $("#successModal");
    if (!$success.length) return;
    clearTimeout(successTimer);
    $success.css({
      opacity: "0",
      visibility: "hidden",
    });
    setTimeout(() => {
      $success.css("display", "none");
      $("body").css("overflow", "");
    }, 300);
  }

  /*  валидация  */
  const validators = {
    name: (v) => {
      const val = (v || "").trim();
      if (!val) return "Введите имя";
      if (val.length < 2) return "Минимум 2 символа";
      if (!/^[А-Яа-яЁёA-Za-z\s\-]+$/.test(val)) return "Только буквы";
      return "";
    },
    phone: (v) => {
      const digits = (v || "").replace(/\D/g, "");
      if (!digits) return "Введите телефон";
      if (digits.length < 10) return "Минимум 10 цифр";
      if (digits.length > 15) return "Слишком длинный номер";
      return "";
    },
    email: (v) => {
      const val = (v || "").trim();
      if (!val) return "";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val))
        return "Некорректный e-mail";
      return "";
    },
    privacy: (v) => (v ? "" : "Подтвердите согласие"),
  };

  function getRuleFor($field) {
    const id = ($field.attr("id") || "").toLowerCase();
    const type = $field.attr("type");
    if (id.includes("name")) return validators.name;
    if (id.includes("phone")) return validators.phone;
    if (id.includes("email")) return validators.email;
    if (type === "checkbox" && id.includes("privacy"))
      return validators.privacy;
    return null;
  }

  function ensureWrapper($field) {
    if ($field.attr("type") === "checkbox") return $field.parent();
    if ($field.parent().hasClass("field-wrap")) return $field.parent();
    $field.wrap('<div class="field-wrap"></div>');
    return $field.parent();
  }

  function setFieldError($field, message) {
    const $wrap = ensureWrapper($field);
    if (message) {
      $field.addClass("is-invalid").removeClass("is-valid");
      $wrap.attr("data-error", message);
    } else {
      $field.removeClass("is-invalid").addClass("is-valid");
      $wrap.attr("data-error", "");
    }
  }

  function validateField($field) {
    const rule = getRuleFor($field);
    if (!rule) return "";
    const isCheckbox = $field.attr("type") === "checkbox";
    const value = isCheckbox ? $field.is(":checked") : $field.val();
    const error = rule(value);
    setFieldError($field, error);
    return error;
  }

  function validateForm($form) {
    let firstError = null;
    $form.find("input, textarea, select").each(function () {
      const $field = $(this);
      if ($field.attr("type") === "hidden") return;
      const error = validateField($field);
      if (error && !firstError) firstError = $field;
    });
    if (firstError) firstError.trigger("focus");
    return !firstError;
  }

  function resetValidation($form) {
    $form.find(".is-invalid, .is-valid").removeClass("is-invalid is-valid");
    $form.find(".field-wrap").attr("data-error", "");
  }

  /*  отправка формы  */
  function submitForm($form, $btn) {
    const original = $btn.text();
    $btn.prop("disabled", true).text("ОТПРАВКА...");

    const formName =
      $form.attr("id") === "acoustic-request-form"
        ? "Заявка на расчёт акустики"
        : "Обратная связь (футер)";
    const formData = $form.serializeArray();
    formData.push({ name: "subject", value: "Новая заявка с сайта SOUNDAP" });
    formData.push({ name: "from_name", value: "SOUNDAP" });
    formData.push({ name: "form_name", value: formName });

    const userEmail = $form.find('input[type="email"]').val();
    if (userEmail) formData.push({ name: "replyto", value: userEmail });

    $.ajax({
      url: "/api/send.php",
      method: "POST",
      data: $.param(formData),
      dataType: "json",
      success: function (res) {
        console.log("Ответ от сервера:", res); // Выведет ответ в консоль

        if (res && res.success) {
          openSuccessModal();
          $form[0].reset();
          resetValidation($form);
        } else {
          alert(
            "Ошибка: " + (res && res.error ? res.error : "попробуйте позже"),
          );
        }
        $btn.prop("disabled", false).text(original);
      },
      error: function (xhr, status, error) {
        console.error("Ошибка AJAX:", status, error);
        alert("Ошибка сети. Проверьте соединение или консоль.");
        $btn.prop("disabled", false).text(original);
      },
    });
  }

  /*  формы  */
  function initForms() {
    $("#acoustic-request-form, #feedback-form")
      .find("input:not([type=hidden]):not([type=checkbox])")
      .each(function () {
        ensureWrapper($(this));
      });

    $("#acoustic-request-form").on("submit", function (e) {
      e.preventDefault();
      if (!validateForm($(this))) return;
      submitForm($(this), $(this).find(".submit-btn-split"));
    });

    $("#feedback-form").on("submit", function (e) {
      e.preventDefault();
      if (!validateForm($(this))) return;
      submitForm($(this), $(this).find(".submit-btn-footer"));
    });

    $("#acoustic-request-form, #feedback-form")
      .on("blur", "input", function () {
        validateField($(this));
      })
      .on("input", "input", function () {
        const $f = $(this);
        if (!$f.hasClass("is-invalid")) return;
        clearTimeout($f.data("vt"));
        $f.data(
          "vt",
          setTimeout(() => validateField($f), 300),
        );
      });

    $("#acoustic-request-form, #feedback-form").on(
      "change",
      'input[type="checkbox"]',
      function () {
        validateField($(this));
      },
    );

    $(document).on(
      "click",
      "#closeSuccessModalBtn, #successModalCloseBtn",
      function (e) {
        e.preventDefault();
        closeSuccessModal();
      },
    );

    $("#successModal").on("click", function (e) {
      if (e.target === this) closeSuccessModal();
    });
  }

  /*  слайдер  */
  function initSlider() {
    $(".slider-container").each(function () {
      const $container = $(this);
      const $track = $container.find(".slider");
      const $slides = $container.find(".slide");
      const $prev = $container.find(".prev-btn");
      const $next = $container.find(".next-btn");
      const $counter = $container.find(".current-slide");
      const $total = $container.find(".total-slides");
      const $dots = $container.find(".slider-pagination");

      if (!$track.length || !$slides.length) return;

      let current = 0;
      const total = $slides.length;
      if ($total.length) $total.text(total);

      $dots.empty();
      for (let i = 0; i < total; i++) {
        const $dot = $('<div class="pagination-dot"></div>');
        if (i === 0) $dot.addClass("active");
        $dot.on("click", () => go(i));
        $dots.append($dot);
      }

      const update = () => {
        $track.css("transform", `translateX(-${current * 100}%)`);
        if ($counter.length) $counter.text(current + 1);
        $dots.find(".pagination-dot").each(function (i) {
          $(this).toggleClass("active", i === current);
        });
        $slides.removeClass("active").eq(current).addClass("active");
      };

      const go = (i) => {
        current = (i + total) % total;
        update();
      };
      const prevSlide = () => go(current - 1);
      const nextSlide = () => go(current + 1);

      $prev.on("click", prevSlide);
      $next.on("click", nextSlide);

      let timer = setInterval(nextSlide, 5000);
      $container.on("mouseenter", () => clearInterval(timer));
      $container.on("mouseleave", () => {
        clearInterval(timer);
        timer = setInterval(nextSlide, 5000);
      });

      let startX = 0;
      $container.on("touchstart", (e) => {
        startX = e.originalEvent.touches[0].clientX;
        clearInterval(timer);
      });
      $container.on("touchend", (e) => {
        const diff = startX - e.originalEvent.changedTouches[0].clientX;
        if (Math.abs(diff) > 50) diff > 0 ? nextSlide() : prevSlide();
        timer = setInterval(nextSlide, 5000);
      });

      update();
    });
  }

  /*  защита текста меню  */
  function initProtectMenuText() {
    const apply = () => {
      const mobile = window.innerWidth < 1024;
      $(".header-nav-link, .phone-link").css(
        "whiteSpace",
        mobile ? "normal" : "nowrap",
      );
    };
    apply();
    let t;
    $(window).on("resize", () => {
      clearTimeout(t);
      t = setTimeout(apply, 150);
    });
  }

  /*  дымка за курсором  */
  function initCursorGlow() {
    const $glow = $(".cursor-glow");
    if (!$glow.length) return;
    if (window.matchMedia("(hover: none)").matches) return;

    let mouseX = 0;
    let mouseY = 0;
    let glowX = 0;
    let glowY = 0;
    let rafId = null;

    $(document).on("mousemove", function (e) {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!$glow.hasClass("active")) $glow.addClass("active");
    });

    $(document).on("mouseleave", function () {
      $glow.removeClass("active");
    });

    const animate = () => {
      glowX += (mouseX - glowX) * 0.12;
      glowY += (mouseY - glowY) * 0.12;
      $glow.css(
        "transform",
        `translate(${glowX}px, ${glowY}px) translate(-50%, -50%)`,
      );
      rafId = requestAnimationFrame(animate);
    };
    animate();

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else {
        animate();
      }
    });
  }

  /*  параллакс  */
  function initRellax() {
    if (typeof Rellax === "undefined") return;
    if (!$(".rellax").length) return;

    const rellax = new Rellax(".rellax", {
      speed: -12,
      center: true,
      round: true,
      vertical: true,
      horizontal: false,
    });

    let t;
    $(window).on("resize", function () {
      clearTimeout(t);
      t = setTimeout(() => rellax.refresh(), 150);
    });
  }

  /*  круг на букве S  */
  let updateCirclePosition = null;

  function initCircleOnS() {
    const $circle = $(".circle-decoration");
    const $wrapper = $(".title-wrapper");
    if (!$circle.length || !$wrapper.length) return;

    const $s = $(".first-s");
    if (!$s.length) return;

    updateCirclePosition = function () {
      if (window.innerWidth < 1401) {
        $circle.css({ left: "", top: "" });
        return;
      }

      const w = $wrapper.offset();
      const wW = $wrapper.outerWidth();
      const wH = $wrapper.outerHeight();
      const s = $s.offset();
      const sW = $s.outerWidth();
      const sH = $s.outerHeight();

      if (!wW || !wH) return;

      const leftPercent = ((s.left + sW / 2 - w.left) / wW) * 100;
      const topPercent = ((s.top + sH / 2 - w.top) / wH) * 100;

      $circle.css({
        left: leftPercent - 2 + "%",
        top: topPercent - 2 + "%",
      });
    };

    updateCirclePosition();

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(updateCirclePosition);
    }

    if (window.ResizeObserver) {
      const ro = new ResizeObserver(updateCirclePosition);
      ro.observe($wrapper[0]);
      ro.observe($s[0]);
    }
  }

  /*  прогресс-бар  */
  function initReadingProgress() {
    const $bar = $("#readingProgress");
    if (!$bar.length) return;

    let ticking = false;

    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      $bar.css("width", progress + "%");
      ticking = false;
    };

    $(window).on("scroll", function () {
      if (!ticking) {
        window.requestAnimationFrame(update);
        ticking = true;
      }
    });

    update();
  }
});
