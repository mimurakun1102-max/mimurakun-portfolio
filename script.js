document.addEventListener("DOMContentLoaded", () => {
  // 1. ハンバーガーメニュー開閉
  const menuBtn = document.getElementById("menuBtn");
  const navOverlay = document.getElementById("navOverlay");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (!menuBtn || !navOverlay) return;
    menuBtn.classList.remove("is-open");
    navOverlay.classList.remove("is-open");
    menuBtn.setAttribute("aria-expanded", "false");
    navOverlay.setAttribute("aria-hidden", "true");
  }

  if (menuBtn && navOverlay) {
    menuBtn.addEventListener("click", () => {
      const isOpen = menuBtn.classList.toggle("is-open");
      navOverlay.classList.toggle("is-open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      navOverlay.setAttribute("aria-hidden", String(!isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });
  }

  // 2. 画像拡大ライトボックス
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxTitle = document.getElementById("lightboxTitle");
  const lightboxDesc = document.getElementById("lightboxDesc");

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
  }

  if (lightbox && lightboxImg) {
    document.querySelectorAll("[data-lightbox]").forEach((trigger) => {
      trigger.addEventListener("click", () => {
        const img = trigger.querySelector("img");
        if (!img) return;
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;

        if (lightboxTitle) {
          lightboxTitle.textContent = trigger.dataset.title || "";
        }
        if (lightboxDesc) {
          lightboxDesc.textContent = trigger.dataset.desc || "";
        }

        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
      });
    });

    lightbox.addEventListener("click", closeLightbox);
  }

  // Escキーでメニュー・ライトボックスを閉じる
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeMenu();
      closeLightbox();
    }
  });

  // 3. フィルター機能（Videos/Photosページ用）
  const filterBtns = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".work-card[data-category]");

  if (filterBtns.length > 0 && cards.length > 0) {
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        const target = btn.dataset.filter;

        filterBtns.forEach((b) => b.classList.remove("is-active"));
        btn.classList.add("is-active");

        cards.forEach((card) => {
          const match = target === "all" || card.dataset.category === target;
          card.classList.toggle("is-hidden", !match);
        });
      });
    });
  }
});
