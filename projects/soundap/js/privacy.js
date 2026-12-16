/* ============================================================
   privacy.js — логика страницы политики
   ============================================================ */

$(function () {
  "use strict";

  initBurgerMenuPrivacy();
  initReadingProgress();
  initSmoothScrollPrivacy();
  initBackToTop();
  initCursorGlowPrivacy();
});

/* ===== БУРГЕР-МЕНЮ ===== */
function initBurgerMenuPrivacy() {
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

/* ===== ПРОГРЕСС-БАР ЧТЕНИЯ ===== */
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

/* ===== ПЛАВНАЯ ПРОКРУТКА ПО ОГЛАВЛЕНИЮ ===== */
function initSmoothScrollPrivacy() {
  $('a[href^="#section-"]').on("click", function (e) {
    const $target = $($(this).attr("href"));
    if (!$target.length) return;
    e.preventDefault();
    const offset = $(".nav").outerHeight() || 100;
    $("html, body").animate(
      { scrollTop: $target.offset().top - offset - 20 },
      500,
    );
  });
}

/* ===== КНОПКА «НАВЕРХ» ===== */
function initBackToTop() {
  $("#backToTop").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 500);
  });
}

/* ===== ПРИЗРАК ЗА КУРСОРОМ ===== */
function initCursorGlowPrivacy() {
  const $glow = $(".cursor-glow");
  if (!$glow.length) return;

  /* на тач-устройствах не запускаем */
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
