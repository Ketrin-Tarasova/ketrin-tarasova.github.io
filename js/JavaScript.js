//  загрузки страницы
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");
  const modals = document.querySelectorAll(".modal-overlay");
  const closeBtns = document.querySelectorAll(".close-btn");

  // Открытие модалки
  cards.forEach((card) => {
    card.addEventListener("click", () => {
      const modalId = card.getAttribute("data-modal");
      const modal = document.getElementById(modalId);
      if (modal) {
        modal.classList.add("active");
        document.body.style.overflow = "hidden"; // Блокируем скролл
      }
    });
  });

  // Закрытие по крестику
  closeBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const modal = btn.closest(".modal-overlay");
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
// Подстановка реальных контактов из объекта MY_CONTACTS
document.addEventListener("DOMContentLoaded", () => {
  if (typeof MY_CONTACTS !== "undefined") {
    const tgLink = document.getElementById("contact-telegram");
    const ghLink = document.getElementById("contact-github");
    const mailLink = document.getElementById("contact-email");

    if (tgLink) tgLink.href = MY_CONTACTS.telegram;
    if (ghLink) ghLink.href = MY_CONTACTS.github;
    if (mailLink) mailLink.href = MY_CONTACTS.email;
  }
});
document.querySelectorAll('[data-project="new-year"]').forEach((card) => {
  card.addEventListener("click", (e) => {
    if (e.target.closest("a")) return;
    document.getElementById("ny-modal").classList.add("active");
  });
});
