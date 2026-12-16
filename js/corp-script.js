// js/corp-script.js
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card-corp");
  const modals = document.querySelectorAll(".modal-overlay-corp");
  const closeBtns = document.querySelectorAll(".close-btn-corp");

  // Открытие модалки
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const modalId = card.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden";
      }
    });
  });

  // Закрытие по крестику
  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modal = btn.closest(".modal-overlay-corp");
      modal.classList.remove("active");
      document.body.style.overflow = "";
    });
  });

  // Закрытие по клику на фон
  modals.forEach((modal) => {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      }
    });
  });

  // Закрытие по Escape
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      modals.forEach((modal) => {
        modal.classList.remove("active");
        document.body.style.overflow = "";
      });
    }
  });
});
