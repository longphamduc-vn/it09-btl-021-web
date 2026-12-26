/* ==========================================================================
   app.js — Sidebar động, Theme toggle, Search modal (Ctrl+K),
            Lightbox ảnh, Copy code, Table filter & Live Server Stats
   ========================================================================== */

(function () {
  const rootPrefix = document.body.dataset.root || ".";
  const currentPage = document.body.dataset.page || "home";
  const data = window.SITE_DATA;

  function resolveUrl(href) {
    return rootPrefix === "." ? href : `${rootPrefix}/${href}`;
  }

  /* 1. Render Sidebar */
  function buildSidebar() {
    const sidebar = document.getElementById("sidebar");
    if (!sidebar || !data) return;

    const groupsHtml = data.nav
      .map((g) => {
        const links = g.items
          .map((item) => {
            const active = item.id === currentPage ? "active" : "";
            return `<a class="nav-link ${active}" href="${resolveUrl(item.href)}">
              <span class="nav-icon">${item.icon}</span>
              <span>${item.label}</span>
            </a>`;
          })
          .join("");
        return `<div class="nav-group-label">${g.group}</div>${links}`;
      })
      .join("");

    sidebar.innerHTML = `
      <a class="sidebar-brand" href="${resolveUrl("index.html")}">
        <div class="brand-mark">IT09</div>
        <div class="brand-text">
          <strong>${data.title}</strong>
          <span>${data.subtitle}</span>
        </div>
      </a>
      <nav class="sidebar-nav" aria-label="Điều hướng chính">${groupsHtml}</nav>
      <div class="sidebar-footer">
        Nhóm 9 · Lớp CNT223<br />
        C# WinForms · SQL Server · Crystal Reports
      </div>
    `;
  }

  /* 2. Mobile menu toggle */
  function setupMobileMenu() {
    const btn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const backdrop = document.getElementById("sidebarBackdrop");
    if (!btn || !sidebar || !backdrop) return;

    const close = () => {
      sidebar.classList.remove("open");
      backdrop.classList.remove("open");
    };
    btn.addEventListener("click", () => {
      sidebar.classList.toggle("open");
      backdrop.classList.toggle("open");
    });
    backdrop.addEventListener("click", close);
  }

  /* 3. Theme toggle (Dark / Light) */
  function setupTheme() {
    const saved = localStorage.getItem("it09_theme") || "light";
    document.documentElement.setAttribute("data-theme", saved);

    const btn = document.getElementById("themeBtn");
    if (!btn) return;
    const updateLabel = () => {
      const dark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.textContent = dark ? "☀ Sáng" : "☾ Tối";
    };
    updateLabel();
    btn.addEventListener("click", () => {
      const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("it09_theme", next);
      updateLabel();
    });
  }

  /* 4. Global Search Modal (Ctrl+K) */
  function setupSearch() {
    const openBtn = document.getElementById("searchBtn");
    if (!data) return;

    const modal = document.createElement("div");
    modal.className = "modal-backdrop";
    modal.innerHTML = `
      <div class="search-modal" role="dialog" aria-modal="true" aria-label="Tìm kiếm nhanh">
        <input type="text" id="globalSearchInput" placeholder="Tìm kiến thức, bảng SQL, form, phím tắt, RBxx..." autocomplete="off" />
        <div class="search-results" id="globalSearchResults"></div>
      </div>
    `;
    document.body.appendChild(modal);

    const input = modal.querySelector("#globalSearchInput");
    const results = modal.querySelector("#globalSearchResults");

    function render(query) {
      const q = (query || "").trim().toLowerCase();
      const hits = data.searchIndex.filter(
        (x) => !q || x.title.toLowerCase().includes(q) || x.desc.toLowerCase().includes(q)
      );
      if (!hits.length) {
        results.innerHTML = `<div style="padding:14px;color:var(--text-muted);font-size:14px;">Không tìm thấy mục phù hợp.</div>`;
        return;
      }
      results.innerHTML = hits
        .map(
          (h) => `<a class="search-item" href="${resolveUrl(h.href)}">
            <strong>${h.title}</strong>
            <span>${h.desc}</span>
          </a>`
        )
        .join("");
    }

    function open() {
      modal.classList.add("open");
      input.value = "";
      render("");
      setTimeout(() => input.focus(), 20);
    }

    function close() {
      modal.classList.remove("open");
    }

    if (openBtn) openBtn.addEventListener("click", open);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) close();
    });
    input.addEventListener("input", () => render(input.value));
    results.addEventListener("click", (e) => {
      if (e.target.closest("a")) close();
    });

    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        open();
      } else if (e.key === "Escape" && modal.classList.contains("open")) {
        close();
      }
    });
  }

  /* 5. Lightbox for clickable images */
  function setupLightbox() {
    const imgs = document.querySelectorAll(".figure-card img");
    if (!imgs.length) return;

    const lb = document.createElement("div");
    lb.className = "lightbox-backdrop";
    lb.innerHTML = `<img alt="" /><div class="lightbox-caption"></div>`;
    document.body.appendChild(lb);

    const lbImg = lb.querySelector("img");
    const lbCap = lb.querySelector(".lightbox-caption");

    imgs.forEach((img) => {
      img.addEventListener("click", () => {
        lbImg.src = img.src;
        lbImg.alt = img.alt;
        const fig = img.closest(".figure-card");
        const cap = fig ? fig.querySelector(".figure-caption") : null;
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lb.classList.add("open");
      });
    });

    lb.addEventListener("click", () => lb.classList.remove("open"));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") lb.classList.remove("open");
    });
  }

  /* 6. Copy buttons for code blocks */
  function setupCopyButtons() {
    document.querySelectorAll(".code-block").forEach((block) => {
      const btn = block.querySelector(".copy-btn");
      const code = block.querySelector("pre");
      if (!btn || !code) return;
      btn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(code.textContent);
          const old = btn.textContent;
          btn.textContent = "Đã chép!";
          setTimeout(() => (btn.textContent = old), 1400);
        } catch (_) {
          btn.textContent = "Không chép được";
        }
      });
    });
  }

  /* 7. Inline table filters */
  function setupTableFilters() {
    document.querySelectorAll("[data-filter-table]").forEach((input) => {
      const table = document.getElementById(input.dataset.filterTable);
      if (!table) return;
      const rows = Array.from(table.querySelectorAll("tbody tr"));
      input.addEventListener("input", () => {
        const q = input.value.trim().toLowerCase();
        rows.forEach((tr) => {
          tr.style.display = !q || tr.textContent.toLowerCase().includes(q) ? "" : "none";
        });
      });
    });
  }

  /* 8. Persist checklist state */
  function setupChecklist() {
    document.querySelectorAll('.checklist input[type="checkbox"][data-key]').forEach((cb) => {
      const key = "it09_chk_" + cb.dataset.key;
      cb.checked = localStorage.getItem(key) === "1";
      cb.addEventListener("change", () => {
        localStorage.setItem(key, cb.checked ? "1" : "0");
      });
    });
  }

  /* 9. Fetch live project info from server.py (if running via local server) */
  function loadServerStats() {
    const el = document.getElementById("serverInfo");
    if (!el || location.protocol === "file:") return;
    fetch("/api/info")
      .then((r) => (r.ok ? r.json() : null))
      .then((info) => {
        if (!info) return;
        el.innerHTML = `
          <strong>Đang chạy Local Server quản lý</strong>
          Thư mục dự án: <code>${info.project_dir}</code> ·
          Tệp SQL: <strong>${info.sql_count}</strong> ·
          Tệp C#: <strong>${info.cs_count}</strong> ·
          Ảnh báo cáo: <strong>${info.image_count}</strong> ·
          Mẫu <code>.rpt</code>: <strong>${info.rpt_count}</strong>
        `;
        el.style.display = "block";
      })
      .catch(() => {});
  }

  buildSidebar();
  setupMobileMenu();
  setupTheme();
  setupSearch();
  setupLightbox();
  setupCopyButtons();
  setupTableFilters();
  setupChecklist();
  loadServerStats();
})();
