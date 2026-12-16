$(document).ready(function () {
  const menu = $("#menu");
  const body = $("body");
  const logo = $(".logo");

  /* показать картинку по имени */
  function setMenuVisual(imgName) {
    $(".menu-visual-item").removeClass("active");
    const $target = $(`.menu-visual-item[data-bg="${imgName}"]`);
    if ($target.length) {
      $target.addClass("active");
    } else {
      $('.menu-visual-item[data-bg="menu-lady.png"]').addClass("active");
    }
  }

  /* открыть меню — дефолт девушка */
  $("#burgerBtn").on("click", function () {
    menu.addClass("active");
    body.addClass("menu-open");
    logo.addClass("logo-fixed");
    setMenuVisual("menu-lady.png");
  });

  /* закрыть меню */
  $(".menu-close").on("click", function () {
    menu.removeClass("active");
    body.removeClass("menu-open");
    logo.removeClass("logo-fixed");
    setMenuVisual("menu-lady.png");
  });

  /* клик по пункту — закрыть и скролл */
  $(".menu-list a").on("click", function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    menu.removeClass("active");
    body.removeClass("menu-open");
    logo.removeClass("logo-fixed");
    setMenuVisual("menu-lady.png");
    if (target && target !== "#" && $(target).length) {
      $("html, body").animate({ scrollTop: $(target).offset().top - 60 }, 600);
    }
  });

  /* смена при наведении на пункт */
  $(".menu-list a").on("mouseenter", function () {
    const imgSrc = $(this).data("img");
    if (imgSrc) setMenuVisual(imgSrc);
  });

  /* уход курсора — возвращаем девушку */
  $(".menu-list").on("mouseleave", function () {
    setMenuVisual("menu-lady.png");
  });

  /* слайдеры */

  /* слайдер каталога */
  $(".catalog-slider").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: $(".catalog-prev"),
    nextArrow: $(".catalog-next"),
    dots: true,
    dotsClass: "slick-dots",
    appendDots: $(".my-slider-dots"),
    infinite: true,
    autoplay: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
          draggable: true,
        },
      },
    ],
  });

  /* слайдер отзывов */
  $(".reviews-slider").slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: $(".reviews-prev"),
    nextArrow: $(".reviews-next"),
    dots: true,
    dotsClass: "slick-dots",
    appendDots: $(".reviews-dots"),
    infinite: true,
    centerMode: true,
    centerPadding: "0",
    focusOnSelect: true,
    autoplay: false,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          centerMode: false,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          arrows: false,
          dots: true,
          draggable: true,
        },
      },
    ],
  });

  /* слайдер преимуществ */
  const whySlider = $(".why-cards");

  if (whySlider.length) {
    function initWhySlider() {
      if (whySlider.hasClass("slick-initialized")) return;
      whySlider.slick({
        slidesToShow: window.innerWidth <= 768 ? 1 : 2,
        slidesToScroll: 1,
        arrows: false,
        dots: true,
        infinite: false,
        draggable: true,
        responsive: [
          {
            breakpoint: 768,
            settings: {
              slidesToShow: 1,
              arrows: false,
              dots: true,
              draggable: true,
            },
          },
        ],
      });
    }

    function destroyWhySlider() {
      if (whySlider.hasClass("slick-initialized")) {
        whySlider.slick("unslick");
      }
    }

    if (window.innerWidth <= 1200) {
      initWhySlider();
    }

    let whyResizeTimer;
    $(window).on("resize", function () {
      clearTimeout(whyResizeTimer);
      whyResizeTimer = setTimeout(function () {
        if (window.innerWidth <= 1200) {
          initWhySlider();
        } else {
          destroyWhySlider();
        }
      }, 200);
    });
  }

  /* слайдер мерча */
  $(".merch-slider").slick({
    slidesToShow: 5,
    slidesToScroll: 1,
    arrows: true,
    prevArrow: $(".merch-prev"),
    nextArrow: $(".merch-next"),
    dots: true,
    dotsClass: "slick-dots",
    appendDots: $(".merch-dots"),
    infinite: true,
    centerMode: true,
    centerPadding: "0",
    focusOnSelect: true,
    autoplay: false,
    responsive: [
      {
        breakpoint: 1200,
        settings: { slidesToShow: 3 },
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
          centerMode: true,
          centerPadding: "0",
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
          centerMode: true,
          centerPadding: "0",
          arrows: false,
          dots: true,
          draggable: true,
        },
      },
    ],
  });

  /* попапы */

  /* попап отзывов — по кнопке и по всей карточке */
  $(document).on("click", ".open-popup, .reviews-card", function (e) {
    let target = $(this).attr("href");
    if (!target && $(this).hasClass("reviews-card")) {
      target = $(this).find(".open-popup").attr("href");
    }
    if (!target || !$(target).length) return;
    e.preventDefault();

    $.magnificPopup.open({
      items: { src: target },
      type: "inline",
      midClick: true,
      mainClass: "mfp-zoom-in",
      removalDelay: 300,
      callbacks: {
        open: function () {
          const $close = $(".mfp-close");
          $close.html(
            '<svg width="50" height="50"><use href="img/icons.svg#close"></use></svg>',
          );
          $close.css({
            position: "absolute",
            top: "20px",
            right: "20px",
            left: "auto",
            bottom: "auto",
            width: "50px",
            height: "50px",
          });
        },
      },
    });
  });

  /* попап каталога */
  $(document).on("click", ".open-catalog-popup", function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    if (target && $(target).length) {
      $.magnificPopup.open({
        items: { src: target },
        type: "inline",
        midClick: true,
        mainClass: "mfp-zoom-in",
        removalDelay: 300,
        callbacks: {
          open: function () {
            const $close = $(".mfp-close");
            $close.html(
              '<svg width="50" height="50"><use href="img/icons.svg#close"></use></svg>',
            );
            $close.css({
              position: "absolute",
              top: "20px",
              right: "20px",
              left: "auto",
              bottom: "auto",
              width: "50px",
              height: "50px",
            });
          },
        },
      });
    }
  });

  /* попап мерча */
  $(document).on("click", ".open-merch-popup", function (e) {
    e.preventDefault();
    const target = $(this).attr("href");
    if (target && $(target).length) {
      $.magnificPopup.open({
        items: { src: target },
        type: "inline",
        midClick: true,
        mainClass: "mfp-zoom-in",
        removalDelay: 300,
        callbacks: {
          open: function () {
            const $close = $(".mfp-close");
            $close.html(
              '<svg width="50" height="50"><use href="img/icons.svg#close"></use></svg>',
            );
            $close.css({
              position: "absolute",
              top: "20px",
              right: "20px",
              left: "auto",
              bottom: "auto",
              width: "50px",
              height: "50px",
            });
          },
        },
      });
    }
  });

  /* добавление товара в форму */
  function addProductToForm(name, price, qty) {
    const $products = $('textarea[name="products"]');
    if (!$products.length) return;

    qty = parseInt(qty) || 1;

    const line = price
      ? `• ${name} — ${price} ₽ × ${qty} шт.`
      : `• ${name} × ${qty} шт.`;

    const current = ($products.val() || "").trim();

    if (current.includes(name)) {
      const escapedName = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(`(${escapedName}.*?×\\s*)\\d+(\\s*шт\\.)`);
      if (regex.test(current)) {
        $products.val(current.replace(regex, `$1${qty}$2`));
      } else {
        $products.val(current + "\n" + line);
      }
    } else {
      $products.val(current ? current + "\n" + line : line);
    }

    $("html, body").animate({ scrollTop: $("#order").offset().top - 80 }, 500);

    $products.addClass("order-input-highlight");
    setTimeout(() => $products.removeClass("order-input-highlight"), 1500);

    $products.removeClass("error");
    $products.siblings(".error-message").text("").removeClass("active");
  }

  /* кнопки +/− */
  $(document).on("click", ".qty-minus", function (e) {
    e.preventDefault();
    const $input = $(this).closest(".qty-controls").find(".qty-input");
    const val = parseInt($input.val()) || 1;
    if (val > 1) $input.val(val - 1);
  });

  $(document).on("click", ".qty-plus", function (e) {
    e.preventDefault();
    const $input = $(this).closest(".qty-controls").find(".qty-input");
    const val = parseInt($input.val()) || 1;
    if (val < 99) $input.val(val + 1);
  });

  $(document).on("input", ".qty-input", function () {
    let val = parseInt($(this).val()) || 1;
    if (val < 1) val = 1;
    if (val > 99) val = 99;
    $(this).val(val);
  });

  /* купить в каталоге */
  $(document).on("click", ".catalog-slide-btn", function (e) {
    e.preventDefault();
    const $btn = $(this);
    const $qty = $btn.closest(".catalog-slide-buy").find(".qty-input");

    let qtyVal = 1;
    if ($qty.length) {
      qtyVal = $qty.val();
    } else {
      qtyVal = $btn.siblings(".qty-controls").find(".qty-input").val() || 1;
    }

    const $card = $btn.closest(".catalog-slide");
    const name =
      $btn.data("name") ||
      $card.find(".catalog-slide-title").text().trim() ||
      "Товар";
    const price = $btn.data("price") || "";

    addProductToForm(name, price, qtyVal);
  });

  /* купить в мерче */
  $(document).on("click", ".merch-btn", function (e) {
    e.preventDefault();
    const $btn = $(this);
    const $qty = $btn.closest(".merch-bottom").find(".qty-input");

    let qtyVal = 1;
    if ($qty.length) {
      qtyVal = $qty.val();
    } else {
      qtyVal = $btn.siblings(".qty-controls").find(".qty-input").val() || 1;
    }

    const $card = $btn.closest(".merch-card");
    const name =
      $btn.data("name") || $card.find(".merch-name").text().trim() || "Товар";
    const price = $btn.data("price") || "";

    addProductToForm(name, price, qtyVal);
  });

  /* купить в попапе каталога */
  $(document).on("click", ".catalog-popup-btn", function (e) {
    e.preventDefault();
    const $btn = $(this);
    const name = $btn.data("name") || "Товар";
    const price = $btn.data("price") || "";
    addProductToForm(name, price, 1);
    $.magnificPopup.close();
  });

  /* купить в попапе мерча */
  $(document).on("click", ".merch-popup-btn", function (e) {
    e.preventDefault();
    const $btn = $(this);
    const name = $btn.data("name") || "Товар";
    const price = $btn.data("price") || "";
    addProductToForm(name, price, 1);
    $.magnificPopup.close();
  });

  /* lightbox */
  $(document).on("click", ".open-lightbox", function (e) {
    e.preventDefault();
    e.stopPropagation();
    const src = $(this).attr("href");
    if (!src) return;

    $.magnificPopup.close();

    setTimeout(function () {
      $.magnificPopup.open({
        items: { src: src },
        type: "image",
        mainClass: "mfp-zoom-in",
        removalDelay: 300,
        closeOnBgClick: true,
        callbacks: {
          open: function () {
            const $close = $(".mfp-close");
            $close.html(
              '<svg width="50" height="50"><use href="img/icons.svg#close"></use></svg>',
            );
            $close.css({
              position: "absolute",
              top: "20px",
              right: "20px",
              left: "auto",
              bottom: "auto",
              width: "50px",
              height: "50px",
            });
          },
        },
      });
    }, 300);
  });

  /* форма заказа */
  const orderForm = $("#orderForm");

  if (orderForm.length) {
    const successPopup = $("#successPopup");
    const phoneInput = orderForm.find('input[name="phone"]');

    if (phoneInput.length) {
      phoneInput.mask("+7 (999) 999-99-99");
    }

    const validators = {
      required: (v) => v.trim() !== "" || "Заполните поле",
      phone: (v) =>
        /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/.test(v) ||
        "Формат: +7 (999) 999-99-99",
      index: (v) => /^\d{6}$/.test(v.trim()) || "Индекс — 6 цифр",
      digits: (v) => /^\d+$/.test(v.trim()) || "Только цифры",
      text: (v) => /^[А-Яа-яЁёA-Za-z\s\-]+$/.test(v.trim()) || "Только буквы",
    };

    function showError($input, msg) {
      $input.addClass("error");
      $input.siblings(".error-message").text(msg).addClass("active");
    }

    function clearError($input) {
      $input.removeClass("error");
      $input.siblings(".error-message").text("").removeClass("active");
    }

    function validateField($input) {
      const name = $input.attr("name");
      const val = ($input.val() || "").trim();
      let result = true;

      if ($input.attr("type") === "checkbox") {
        if ($input.prop("required") && !$input.is(":checked")) {
          $input
            .closest(".order-agreement")
            .siblings(".error-message-checkbox")
            .text("Необходимо согласие")
            .addClass("active");
          return false;
        }
        $input
          .closest(".order-agreement")
          .siblings(".error-message-checkbox")
          .text("")
          .removeClass("active");
        return true;
      }

      if ($input.prop("required") && val === "") {
        showError($input, "Заполните поле");
        return false;
      }

      if (val === "") {
        clearError($input);
        return true;
      }

      const checks = {
        phone: validators.phone,
        index: validators.index,
        house: validators.digits,
        apartment: validators.digits,
        entrance: validators.digits,
        floor: validators.digits,
        name: validators.text,
        city: validators.text,
        street: validators.text,
      };

      if (checks[name]) {
        const r = checks[name](val);
        if (r !== true) {
          showError($input, r);
          result = false;
        }
      }

      if (result) clearError($input);
      return result;
    }

    orderForm
      .find(".order-input")
      .on("blur", function () {
        validateField($(this));
      })
      .on("input", function () {
        if ($(this).hasClass("error")) validateField($(this));
      });

    orderForm.find('input[name="agreement"]').on("change", function () {
      if ($(this).is(":checked")) {
        $(this)
          .closest(".order-agreement")
          .siblings(".error-message-checkbox")
          .text("")
          .removeClass("active");
      }
    });

    orderForm.on("click", ".order-link", function (e) {
      e.stopPropagation();
    });

    orderForm.on("submit", function (e) {
      e.preventDefault();

      let isValid = true;

      orderForm.find(".order-input, input[name='agreement']").each(function () {
        if (!validateField($(this))) isValid = false;
      });

      if (!isValid) {
        const $firstError = orderForm.find(".error").first();
        if ($firstError.length) {
          $("html, body").animate(
            { scrollTop: $firstError.offset().top - 120 },
            400,
          );
          $firstError.trigger("focus");
        }
        return;
      }

      const submitBtn = orderForm.find('button[type="submit"]');
      const originalText = submitBtn.text();
      submitBtn.prop("disabled", true).text("ОТПРАВКА...");

      $.ajax({
        url: "https://testologia.ru/checkout",
        type: "POST",
        data: orderForm.serialize(),
        dataType: "json",
        success: function (response) {
          submitBtn.prop("disabled", false).text(originalText);

          /* + подстраховка на success === 1 / "1" */
          const isSuccess =
            response &&
            (response.name === "itlogia" ||
              response.success === 1 ||
              response.success === "1");

          if (isSuccess) {
            orderForm[0].reset();
            orderForm.find(".order-input").removeClass("error");
            orderForm.find(".error-message").text("").removeClass("active");
            orderForm
              .find(".error-message-checkbox")
              .text("")
              .removeClass("active");
            successPopup.addClass("active");
            return;
          }

          /* всё остальное — ошибка */
          alert(
            (response && response.error) ||
              "Произошла ошибка. Попробуйте ещё раз.",
          );
        },
        error: function () {
          submitBtn.prop("disabled", false).text(originalText);
          alert("Ошибка соединения. Попробуйте позже.");
        },
      });
    });

    $("#successClose").on("click", function () {
      successPopup.removeClass("active");
    });

    successPopup.on("click", function (e) {
      if (e.target === this) successPopup.removeClass("active");
    });

    $(document).on("keydown", function (e) {
      if (e.key === "Escape") successPopup.removeClass("active");
    });
  }

  /* аккордеон каталога */
  $(document).on("click", ".catalog-slide-toggle", function () {
    if (window.innerWidth > 768) return;
    const $btn = $(this);
    const $content = $btn.next(".catalog-slide-content-block");
    const isOpen = $btn.hasClass("active");
    $btn.toggleClass("active").attr("aria-expanded", String(!isOpen));
    $content.toggleClass("active");
  });

  $(window).on("resize", function () {
    if (window.innerWidth > 768) {
      $(".catalog-slide-toggle")
        .removeClass("active")
        .attr("aria-expanded", "true");
      $(".catalog-slide-content-block").removeClass("active");
    }
  });

  /* ховер статуй */
  $(document).on("mouseenter", ".order-info-card:first-child", function () {
    $(".order-info-statue--left").addClass("is-hovered");
  });

  $(document).on("mouseleave", ".order-info-card:first-child", function () {
    $(".order-info-statue--left").removeClass("is-hovered");
  });

  $(document).on("mouseenter", ".order-info-card:last-child", function () {
    $(".order-info-statue--right").addClass("is-hovered");
  });

  $(document).on("mouseleave", ".order-info-card:last-child", function () {
    $(".order-info-statue--right").removeClass("is-hovered");
  });

  /* тач-эффекты */
  if (window.matchMedia("(hover: none)").matches) {
    $(document).on("touchstart", ".about-card-award", function () {
      $(this).addClass("is-touched");
    });

    $(document).on("touchend", ".about-card-award", function () {
      const $card = $(this);
      setTimeout(() => $card.removeClass("is-touched"), 400);
    });

    $(document).on("touchstart", ".order-info-card:first-child", function () {
      $(".order-info-statue--left").addClass("is-hovered");
    });

    $(document).on("touchend", ".order-info-card:first-child", function () {
      setTimeout(
        () => $(".order-info-statue--left").removeClass("is-hovered"),
        400,
      );
    });

    $(document).on("touchstart", ".order-info-card:last-child", function () {
      $(".order-info-statue--right").addClass("is-hovered");
    });

    $(document).on("touchend", ".order-info-card:last-child", function () {
      setTimeout(
        () => $(".order-info-statue--right").removeClass("is-hovered"),
        400,
      );
    });
  }

  /* параллакс */
  if (typeof Rellax !== "undefined") {
    new Rellax(".rellax", {
      speed: -3,
      center: false,
      wrapper: null,
      round: true,
      vertical: true,
      horizontal: false,
    });
  }

  /* скрытие лого при скролле */
  $(window).on("scroll", function () {
    const isMenuOpen = $("body").hasClass("menu-open");
    if ($(this).scrollTop() > 100 && !isMenuOpen) {
      logo.addClass("logo-hidden");
    } else {
      logo.removeClass("logo-hidden");
    }
  });

  /* видео-попапы */
  $(document).on("click", ".open-video-popup", function (e) {
    e.preventDefault();
    e.stopPropagation();

    const target = $(this).attr("href");
    if (!target || !$(target).length) return;

    $.magnificPopup.close();

    setTimeout(function () {
      $.magnificPopup.open({
        items: { src: target },
        type: "inline",
        midClick: true,
        mainClass: "mfp-zoom-in",
        removalDelay: 300,
        callbacks: {
          open: function () {
            $(target)
              .find("video")
              .each(function () {
                this.currentTime = 0;
                this.play().catch(() => {});
              });

            const $close = $(".mfp-close");
            $close.html(
              '<svg width="50" height="50"><use href="img/icons.svg#close"></use></svg>',
            );
            $close.css({
              position: "absolute",
              top: "-60px",
              right: "0",
              left: "auto",
              bottom: "auto",
              width: "50px",
              height: "50px",
            });
          },
          close: function () {
            $(target)
              .find("video")
              .each(function () {
                this.pause();
              });
          },
        },
      });
    }, 350);
  });
});
