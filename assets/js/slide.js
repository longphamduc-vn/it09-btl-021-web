/* ==========================================================================
   slide.js — Điều khiển trình chiếu slide các màn hình chức năng
   Hỗ trợ nút Trước/Tiếp, chọn nhanh pill, phím mũi tên ←/→ và Fullscreen
   ========================================================================== */

(function () {
  document.querySelectorAll("[data-slide-deck]").forEach((deck) => {
    const slides = Array.from(deck.querySelectorAll(".slide-item"));
    const pills = Array.from(deck.querySelectorAll(".slide-pill"));
    const prevBtn = deck.querySelector("[data-slide-prev]");
    const nextBtn = deck.querySelector("[data-slide-next]");
    const fsBtn = deck.querySelector("[data-slide-fs]");
    const counter = deck.querySelector("[data-slide-counter]");

    if (!slides.length) return;
    let index = 0;

    function show(i) {
      index = (i + slides.length) % slides.length;
      slides.forEach((s, idx) => s.classList.toggle("active", idx === index));
      pills.forEach((p, idx) => p.classList.toggle("active", idx === index));
      if (counter) counter.textContent = `Slide ${index + 1} / ${slides.length}`;
    }

    if (prevBtn) prevBtn.addEventListener("click", () => show(index - 1));
    if (nextBtn) nextBtn.addEventListener("click", () => show(index + 1));
    pills.forEach((pill, idx) => pill.addEventListener("click", () => show(idx)));

    function toggleFullscreen() {
      if (document.fullscreenElement === deck) {
        document.exitFullscreen().catch(() => { });
      } else if (deck.requestFullscreen) {
        deck.requestFullscreen().catch(() => { });
      }
    }

    if (fsBtn) {
      fsBtn.addEventListener("click", toggleFullscreen);
      document.addEventListener("fullscreenchange", () => {
        fsBtn.textContent = document.fullscreenElement === deck ? "✕ Thu nhỏ" : "⛶ Toàn màn hình";
      });
    }

    document.addEventListener("keydown", (e) => {
      const tag = (e.target && e.target.tagName) || "";
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.ctrlKey || e.metaKey || e.altKey) return;

      if (e.key === "ArrowLeft") {
        e.preventDefault();
        show(index - 1);
      } else if (e.key === "ArrowRight" || e.key === " ") {
        e.preventDefault();
        show(index + 1);
      } else if (e.key === "Home") {
        e.preventDefault();
        show(0);
      } else if (e.key === "End") {
        e.preventDefault();
        show(slides.length - 1);
      } else if (e.key.toLowerCase() === "f") {
        e.preventDefault();
        toggleFullscreen();
      } else if (/^[1-9]$/.test(e.key)) {
        const target = parseInt(e.key, 10) - 1;
        if (target < slides.length) show(target);
      }
    });

    // Click vào ảnh trong slide để mở lightbox phóng to
    deck.querySelectorAll(".slide-media img").forEach((img) => {
      img.addEventListener("click", () => {
        const lb = document.querySelector(".lightbox-backdrop");
        if (!lb) return;
        const lbImg = lb.querySelector("img");
        const lbCap = lb.querySelector(".lightbox-caption");
        if (lbImg) {
          lbImg.src = img.src;
          lbImg.alt = img.alt;
        }
        if (lbCap) lbCap.textContent = img.alt;
        lb.classList.add("open");
      });
    });

    show(0);
  });
})();
