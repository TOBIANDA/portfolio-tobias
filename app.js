/* ==========================================================================
   Editorial Monograph Controller — Strictly Following WAN.md
   ========================================================================== */

(function () {
  "use strict";

  const HERO_CURATED_IDS = ["capibara", "kompaskuliah", "otomasi-ig", "parking-pcd"];

  const dom = {
    heroStrip: document.getElementById("heroStrip"),
    categoryBar: document.getElementById("categoryBar"),
    catalogHeading: document.getElementById("catalogHeading"),
    catalogDesc: document.getElementById("catalogDesc"),
    catalogCount: document.getElementById("catalogCount"),
    catalogGrid: document.getElementById("catalogGrid"),
    catalogEmpty: document.getElementById("catalogEmpty"),
    catalogSearch: document.getElementById("catalogSearch"),
    resetFilterBtn: document.getElementById("resetFilterBtn"),
    drawerBackdrop: document.getElementById("drawerBackdrop"),
    specimenDrawer: document.getElementById("specimenDrawer"),
    drawerCode: document.getElementById("drawerCode"),
    drawerContent: document.getElementById("drawerContent"),
    drawerClose: document.getElementById("drawerClose"),
    drawerShare: document.getElementById("drawerShare"),
    drawerPrev: document.getElementById("drawerPrev"),
    drawerNext: document.getElementById("drawerNext"),
    drawerPos: document.getElementById("drawerPos"),
    cmdTrigger: document.getElementById("cmdTrigger"),
    cmdTriggerMobile: document.getElementById("cmdTriggerMobile"),
    cmdBackdrop: document.getElementById("cmdBackdrop"),
    cmdInput: document.getElementById("cmdInput"),
    cmdResults: document.getElementById("cmdResults"),
    lightbox: document.getElementById("lightbox"),
    lightboxImg: document.getElementById("lightboxImg"),
    lightboxCaption: document.getElementById("lightboxCaption"),
    lightboxCounter: document.getElementById("lightboxCounter"),
    lightboxPrev: document.getElementById("lightboxPrev"),
    lightboxNext: document.getElementById("lightboxNext"),
    lightboxClose: document.getElementById("lightboxClose"),
    navToggle: document.getElementById("navToggle"),
    navLinks: document.getElementById("navLinks"),
    copyEmailBtn: document.getElementById("copyEmailBtn"),
    toast: document.getElementById("toast")
  };

  const state = {
    activeCategory: "all",
    searchQuery: "",
    slideIndex: Object.create(null),
    drawerProjectId: null,
    cmdActiveIdx: 0,
    cmdItems: [],
    lightboxItems: [],
    lightboxIndex: 0,
    lastFocusedEl: null,
    toastTimer: null
  };

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function escapeAttr(str) {
    return escapeHtml(str).replace(/'/g, "&#39;");
  }

  function getThumbSrc(src) {
    if (typeof src === "string" && (src.startsWith("assets/web/") || src.startsWith("assets/games/"))) {
      return "assets/thumbs/" + src.slice("assets/".length);
    }
    return src;
  }

  function getSlideIdx(project) {
    const n = project.media.length;
    const cur = state.slideIndex[project.id] || 0;
    return ((cur % n) + n) % n;
  }

  function syncUrlHash() {
    if (state.drawerProjectId) {
      history.replaceState(null, "", `#project=${encodeURIComponent(state.drawerProjectId)}`);
    } else if (state.activeCategory !== "all") {
      history.replaceState(null, "", `#cat=${encodeURIComponent(state.activeCategory)}`);
    } else if (window.location.hash.startsWith("#cat=") || window.location.hash.startsWith("#project=")) {
      history.replaceState(null, "", window.location.pathname + window.location.search);
    }
  }

  function restoreFromUrlHash() {
    const h = window.location.hash;
    if (h.startsWith("#cat=")) {
      const cat = decodeURIComponent(h.slice(5));
      if (CATEGORIES.some((c) => c.id === cat)) state.activeCategory = cat;
    } else if (h.startsWith("#project=")) {
      const pid = decodeURIComponent(h.slice(9));
      if (PROJECTS.some((p) => p.id === pid)) setTimeout(() => openDrawer(pid, false), 60);
    }
  }

  /* ------------------------------------------------------------------------
     1. First-Viewport 4-Tile Live Proof Strip
     ------------------------------------------------------------------------ */
  function renderHeroStrip() {
    const curated = HERO_CURATED_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean);
    dom.heroStrip.innerHTML = curated
      .map((p) => {
        const firstImg = p.media.find((m) => m.type !== "svg") || p.media[0];
        return `
          <button type="button" class="hero-tile" data-open-id="${escapeAttr(p.id)}">
            <div class="hero-tile-img">
              <img src="${escapeAttr(firstImg.src)}" alt="${escapeAttr(firstImg.caption)}" loading="eager" decoding="async" />
            </div>
            <div class="hero-tile-meta">
              <span class="hero-tile-title">${escapeHtml(p.name.split(":")[0].split("(")[0].trim())}</span>
              <span class="hero-tile-cat">${escapeHtml(p.category)}</span>
            </div>
          </button>
        `;
      })
      .join("");
  }

  /* ------------------------------------------------------------------------
     2. Smart Project Media Renderer (Multi-Phone Strip vs Landscape Gallery)
     ------------------------------------------------------------------------ */
  function isAllPhoneProject(project) {
    return project.media.length >= 2 && project.media.every((m) => m.type === "phone");
  }

  function renderProjectMedia(project) {
    // WAN.md Rule #7 & #13: Never put a lonely vertical phone in a huge gray box!
    if (isAllPhoneProject(project)) {
      const shown = project.media.slice(0, 3);
      return `
        <div class="exhibit-phone-strip ${shown.length === 2 ? "is-two" : ""}">
          ${shown
            .map(
              (item, i) => `
                <button
                  type="button"
                  class="phone-card zoom-trigger"
                  data-zoom-project="${escapeAttr(project.id)}"
                  data-zoom-index="${i}"
                  aria-label="Perbesar ${escapeAttr(item.caption)}"
                >
                  <div class="phone-bezel">
                    <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.caption)}" loading="lazy" decoding="async" />
                  </div>
                  <span class="phone-cap">${escapeHtml(item.caption)}</span>
                </button>
              `
            )
            .join("")}
        </div>
      `;
    }

    const idx = getSlideIdx(project);
    const active = project.media[idx];
    const total = project.media.length;

    let stageHtml = "";
    if (active.type === "svg") {
      stageHtml = `<div class="media-svg-plate">${active.svg}</div>`;
    } else {
      stageHtml = `
        <div class="exhibit-stage-landscape">
          <button
            type="button"
            class="media-plate zoom-trigger"
            data-zoom-project="${escapeAttr(project.id)}"
            data-zoom-index="${idx}"
            aria-label="Perbesar ${escapeAttr(active.caption)}"
          >
            <img src="${escapeAttr(active.src)}" alt="${escapeAttr(active.caption)}" loading="lazy" decoding="async" />
            <span class="zoom-badge">Perbesar</span>
          </button>
        </div>
      `;
    }

    const barHtml =
      total > 1
        ? `
          <div class="gallery-bar">
            <div class="gallery-thumbs" role="group" aria-label="Pilih tangkapan ${escapeAttr(project.name)}">
              ${project.media
                .map((m, i) => {
                  const inner =
                    m.type === "svg"
                      ? `<span class="thumb-svg-badge">SVG</span>`
                      : `<img src="${escapeAttr(getThumbSrc(m.src))}" alt="" loading="lazy" decoding="async" />`;
                  return `
                    <button
                      type="button"
                      class="gallery-thumb ${i === idx ? "is-active" : ""}"
                      data-slide-project="${escapeAttr(project.id)}"
                      data-slide-index="${i}"
                      aria-label="Gambar ${i + 1} dari ${total}: ${escapeAttr(m.caption)}"
                      aria-pressed="${i === idx}"
                    >${inner}</button>
                  `;
                })
                .join("")}
            </div>
            <div class="gallery-controls">
              <span class="gallery-counter">${idx + 1} / ${total}</span>
              <button type="button" class="gallery-step-btn" data-slide-project="${escapeAttr(project.id)}" data-slide-step="-1" aria-label="Gambar sebelumnya">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M15 6l-6 6 6 6"></path></svg>
              </button>
              <button type="button" class="gallery-step-btn" data-slide-project="${escapeAttr(project.id)}" data-slide-step="1" aria-label="Gambar berikutnya">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M9 6l6 6-6 6"></path></svg>
              </button>
            </div>
          </div>
        `
        : "";

    return `
      ${stageHtml}
      ${barHtml}
      <p class="visual-caption">${escapeHtml(active.caption)}</p>
    `;
  }

  /* ------------------------------------------------------------------------
     3. 5-Sub-Option Category Bar & Borderless Exhibition Rows
     ------------------------------------------------------------------------ */
  function countByCategory(catId) {
    return catId === "all" ? PROJECTS.length : PROJECTS.filter((p) => p.category === catId).length;
  }

  function renderCategoryBar() {
    dom.categoryBar.innerHTML =
      `<span class="tab-glide-pill" id="tabGlidePill" aria-hidden="true"></span>` +
      CATEGORIES.map((c) => {
        const active = c.id === state.activeCategory;
        return `
          <button
            type="button"
            class="suboption-btn ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-category="${escapeAttr(c.id)}"
          >
            <span>${escapeHtml(c.label)}</span>
            <span class="suboption-count">${countByCategory(c.id)}</span>
          </button>
        `;
      }).join("");
    requestAnimationFrame(() => updateTabGlidePill(false));
  }

  function updateTabGlidePill(animate = true) {
    const pill = document.getElementById("tabGlidePill");
    const activeBtn = dom.categoryBar.querySelector(".suboption-btn.is-active");
    if (!pill || !activeBtn) return;
    if (!animate) pill.style.transition = "none";
    const x = activeBtn.offsetLeft;
    const w = activeBtn.offsetWidth;
    pill.style.width = `${w}px`;
    pill.style.transform = `translate3d(${x}px, 0, 0)`;
    dom.categoryBar.classList.add("has-glide");
    if (!animate) {
      pill.getBoundingClientRect();
      pill.style.transition = "";
    }
  }

  function getFilteredProjects() {
    const q = state.searchQuery.trim().toLowerCase();
    return PROJECTS.filter((p) => {
      if (state.activeCategory !== "all" && p.category !== state.activeCategory) return false;
      if (!q) return true;
      return [p.name, p.short, p.category, p.stack.join(" "), p.problem, p.architecture, p.code, p.localOrigin]
        .join(" ")
        .toLowerCase()
        .includes(q);
    });
  }

  function renderItchMedia(project) {
    const idx = getSlideIdx(project);
    const active = project.media[idx];
    const total = project.media.length;
    const engine = (project.gameMeta && project.gameMeta.engine) || project.stack[0] || "Game";

    return `
      <div class="itch-cover-wrap">
        <button
          type="button"
          class="itch-cover-btn zoom-trigger"
          data-zoom-project="${escapeAttr(project.id)}"
          data-zoom-index="${idx}"
          aria-label="Perbesar tangkapan gameplay ${escapeAttr(project.name)}: ${escapeAttr(active.caption)}"
        >
          <img src="${escapeAttr(active.src)}" alt="${escapeAttr(active.caption)}" loading="lazy" decoding="async" />
          <span class="itch-engine-tag">${escapeHtml(engine)}</span>
          <span class="itch-shot-count">${idx + 1} / ${total} gameplay</span>
        </button>
      </div>
      ${
        total > 1
          ? `
            <div class="itch-strip" role="group" aria-label="Pilih cuplikan gameplay ${escapeAttr(project.name)}">
              ${project.media
                .map(
                  (m, i) => `
                    <button
                      type="button"
                      class="itch-thumb ${i === idx ? "is-active" : ""}"
                      data-slide-project="${escapeAttr(project.id)}"
                      data-slide-index="${i}"
                      aria-label="Cuplikan ${i + 1}: ${escapeAttr(m.caption)}"
                      aria-pressed="${i === idx}"
                    >
                      <img src="${escapeAttr(getThumbSrc(m.src))}" alt="" loading="lazy" decoding="async" />
                    </button>
                  `
                )
                .join("")}
            </div>
          `
          : ""
      }
      <p class="itch-caption">${escapeHtml(active.caption)}</p>
    `;
  }

  function renderItchShowcase(list) {
    return `
      <div class="itch-showcase">
        <div class="itch-header-bar">
          <div class="itch-creator">
            <span class="itch-creator-mark" aria-hidden="true">T</span>
            <div>
              <strong class="itch-creator-name">TOBIANDA · Indie Game Shelf</strong>
              <p class="itch-creator-sub">5 gim orisinal dibangun di Godot 4 dan Java 2D · Seluruh visual diambil langsung saat permainan berjalan</p>
            </div>
          </div>
          <div class="itch-header-stats">
            <span>${list.length} Judul</span>
            <span>Godot 4 &amp; Java</span>
          </div>
        </div>

        <div class="itch-grid">
          ${list
            .map((p, index) => {
              const meta = p.gameMeta || {
                genre: p.stack[0] || "Indie Game",
                engine: p.stack[0] || "Godot 4",
                platform: "Windows Desktop",
                controls: "Keyboard & Mouse"
              };
              return `
                <article class="itch-card reveal-card ${index === 0 ? "is-featured" : ""}" style="--stagger: ${Math.min(index, 4) * 75}ms" data-row-id="${escapeAttr(p.id)}">
                  <div class="itch-body">
                    <div class="itch-topline">
                      <span class="itch-genre">${escapeHtml(meta.genre)}</span>
                      <span class="itch-year">${escapeHtml(p.year)}</span>
                    </div>
                    <h3 class="itch-title">${escapeHtml(p.name)}</h3>
                    <p class="itch-short">${escapeHtml(p.short)}</p>

                    <dl class="itch-specs">
                      <div>
                        <dt>Engine</dt>
                        <dd>${escapeHtml(meta.engine)}</dd>
                      </div>
                      <div>
                        <dt>Platform</dt>
                        <dd>${escapeHtml(meta.platform)}</dd>
                      </div>
                      <div>
                        <dt>Kontrol</dt>
                        <dd>${escapeHtml(meta.controls)}</dd>
                      </div>
                    </dl>

                    <div class="itch-actions">
                      <button type="button" class="itch-btn-primary" data-open-id="${escapeAttr(p.id)}">
                        Lihat Detail (${p.media.length} Gameplay)
                      </button>
                      ${
                        p.repo
                          ? `<a href="${escapeAttr(p.repo)}" target="_blank" rel="noopener noreferrer" class="itch-btn-secondary">
                              GitHub
                              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                                <path d="M7 17L17 7"></path>
                                <path d="M8 7h9v9"></path>
                              </svg>
                            </a>`
                          : `<span class="itch-local-note">Build lokal</span>`
                      }
                    </div>
                  </div>
                  <div class="itch-media">
                    ${renderItchMedia(p)}
                  </div>
                </article>
              `;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderCatalog() {
    const catMeta = CATEGORIES.find((c) => c.id === state.activeCategory) || CATEGORIES[0];
    dom.catalogHeading.textContent =
      state.activeCategory === "all"
        ? "Semua Proyek"
        : state.activeCategory === "Game"
          ? "Etalase Game"
          : `Proyek ${catMeta.label}`;
    dom.catalogDesc.textContent = catMeta.desc;

    const list = getFilteredProjects();
    dom.catalogCount.textContent = `${list.length} proyek`;

    if (list.length === 0) {
      dom.catalogGrid.innerHTML = "";
      dom.catalogEmpty.hidden = false;
      return;
    }

    dom.catalogEmpty.hidden = true;
    if (state.activeCategory === "Game") {
      dom.catalogGrid.innerHTML = renderItchShowcase(list);
      observeRevealElements(dom.catalogGrid);
      return;
    }

    const hasLead = list.length > 2 && list.length % 2 === 1;
    dom.catalogGrid.innerHTML = list
      .map((p, index) => {
        const idx = getSlideIdx(p);
        const active = p.media[idx] || p.media[0];
        const isLead = hasLead && index === 0;
        const colDir = isLead ? "0px" : index % 2 === 0 ? "-14px" : "14px";
        const staggerMs = (index % 4) * 65;
        const thumbHtml =
          active.type === "svg"
            ? `<div class="farhan-thumb-svg">${active.svg}</div>`
            : `<button type="button" class="farhan-thumb-btn zoom-trigger" data-zoom-project="${escapeAttr(p.id)}" data-zoom-index="${idx}" aria-label="Perbesar ${escapeAttr(active.caption)}">
                <img src="${escapeAttr(active.src)}" alt="${escapeAttr(active.caption)}" loading="lazy" decoding="async" />
                ${p.media.length > 1 ? `<span class="farhan-shot-pill">${p.media.length} foto</span>` : ""}
              </button>`;

        return `
          <article class="farhan-project-card ${isLead ? "is-lead" : ""} reveal-card" style="--reveal-x: ${colDir}; --stagger: ${staggerMs}ms" data-row-id="${escapeAttr(p.id)}">
            <div class="farhan-card-media">
              ${thumbHtml}
            </div>

            <div class="farhan-card-body">
              <div class="farhan-card-top">
                <span class="project-cat-tag">${escapeHtml(p.code)} · ${escapeHtml(p.category)}</span>
                <span class="project-year">${escapeHtml(p.year)}</span>
              </div>
              <h3 class="farhan-card-title">${escapeHtml(p.name)}</h3>
              <p class="farhan-card-desc">${escapeHtml(p.short)}</p>
              <p class="farhan-card-stack">${escapeHtml(p.stack.slice(0, 4).join(" · "))}</p>
              <div class="farhan-card-actions">
                <button type="button" class="text-action" data-open-id="${escapeAttr(p.id)}">
                  Lihat semua (${p.media.length} foto)
                </button>
                ${
                  p.repo
                    ? `<a href="${escapeAttr(p.repo)}" target="_blank" rel="noopener noreferrer" class="repo-link">
                        GitHub ↗
                      </a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
      .join("");
    observeRevealElements(dom.catalogGrid);
  }

  function updateRowMedia(projectId) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    const row = dom.catalogGrid.querySelector(`[data-row-id="${CSS.escape(projectId)}"]`);
    if (!row) return;
    const itchMediaEl = row.querySelector(".itch-media");
    if (itchMediaEl) {
      itchMediaEl.innerHTML = renderItchMedia(project);
      return;
    }
    const mediaEl = row.querySelector(".exhibit-media");
    if (mediaEl) mediaEl.innerHTML = renderProjectMedia(project);
  }

  function scrollToCatalogTop() {
    const section = document.getElementById("katalog-proyek");
    if (!section) return;
    const top = section.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top: Math.max(0, top), behavior: "instant" });
  }

  function selectCategory(catId, updateHash = true, shouldScroll = true) {
    state.activeCategory = catId;
    const buttons = dom.categoryBar.querySelectorAll(".suboption-btn");
    if (buttons.length) {
      buttons.forEach((btn) => {
        const isActive = btn.dataset.category === catId;
        btn.classList.toggle("is-active", isActive);
        btn.setAttribute("aria-selected", String(isActive));
      });
      updateTabGlidePill(true);
    } else {
      renderCategoryBar();
    }
    renderCatalog();
    if (updateHash) syncUrlHash();
    if (shouldScroll) {
      requestAnimationFrame(() => scrollToCatalogTop());
    }
  }

  /* ------------------------------------------------------------------------
     4. Monograph Drawer (Prev/Next + Share)
     ------------------------------------------------------------------------ */
  function openDrawer(projectId, updateHash = true) {
    const idx = PROJECTS.findIndex((p) => p.id === projectId);
    if (idx === -1) return;
    const project = PROJECTS[idx];

    if (dom.specimenDrawer.hidden) state.lastFocusedEl = document.activeElement;
    state.drawerProjectId = project.id;
    dom.drawerCode.textContent = `${project.code} · ${project.category} · ${project.year}`;
    dom.drawerPos.textContent = `${idx + 1} / ${PROJECTS.length}`;

    dom.drawerContent.innerHTML = `
      <h2 class="drawer-title" id="drawerTitle">${escapeHtml(project.name)}</h2>
      <div class="drawer-meta">
        <span>Sub-Opsi: ${escapeHtml(project.category)}</span>
        <span>Tahun: ${escapeHtml(project.year)}</span>
        <span>Sumber: ${escapeHtml(project.localOrigin)}</span>
      </div>

      <div>
        <p class="drawer-section-label">Galeri Tampilan (${project.media.length} visual)</p>
        <div class="drawer-gallery">
          ${project.media
            .map((item, i) =>
              item.type === "svg"
                ? `<div class="drawer-gallery-item">${item.svg}<span>${escapeHtml(item.caption)}</span></div>`
                : `<button type="button" class="drawer-gallery-item zoom-trigger" data-zoom-project="${escapeAttr(project.id)}" data-zoom-index="${i}">
                    <img src="${escapeAttr(item.src)}" alt="${escapeAttr(item.caption)}" loading="lazy" decoding="async" />
                    <span>${escapeHtml(item.caption)}</span>
                  </button>`
            )
            .join("")}
        </div>
      </div>

      <div>
        <p class="drawer-section-label">Masalah yang Diselesaikan</p>
        <p class="drawer-text">${escapeHtml(project.problem)}</p>
      </div>

      <div>
        <p class="drawer-section-label">Arsitektur &amp; Implementasi</p>
        <p class="drawer-text">${escapeHtml(project.architecture)}</p>
      </div>

      <div>
        <p class="drawer-section-label">Stack &amp; Perkakas</p>
        <p class="stack-inline">${escapeHtml(project.stack.join(" · "))}</p>
      </div>

      ${
        project.repo
          ? `<a href="${escapeAttr(project.repo)}" target="_blank" rel="noopener noreferrer" class="drawer-repo-btn">
              Buka repositori di GitHub
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M8 7h9v9"></path></svg>
            </a>`
          : `<div class="drawer-local-note">Proyek berjalan di repositori lokal (${escapeHtml(project.localOrigin)}). Tersedia untuk demo langsung saat diskusi teknis.</div>`
      }
    `;

    dom.drawerContent.scrollTop = 0;
    dom.drawerBackdrop.hidden = false;
    dom.specimenDrawer.hidden = false;
    document.body.style.overflow = "hidden";
    dom.drawerClose.focus();
    if (updateHash) syncUrlHash();
  }

  function stepDrawer(delta) {
    if (!state.drawerProjectId) return;
    const idx = PROJECTS.findIndex((p) => p.id === state.drawerProjectId);
    if (idx === -1) return;
    openDrawer(PROJECTS[(idx + delta + PROJECTS.length) % PROJECTS.length].id, true);
  }

  function closeDrawer() {
    if (dom.specimenDrawer.hidden) return;
    state.drawerProjectId = null;
    dom.drawerBackdrop.hidden = true;
    dom.specimenDrawer.hidden = true;
    if (dom.lightbox.hidden && dom.cmdBackdrop.hidden) document.body.style.overflow = "";
    syncUrlHash();
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") state.lastFocusedEl.focus();
  }

  /* ------------------------------------------------------------------------
     5. Command Palette (Ctrl+K / /)
     ------------------------------------------------------------------------ */
  function buildCommandItems(query) {
    const q = query.trim().toLowerCase();
    const cats = CATEGORIES.filter((c) => c.id !== "all")
      .filter((c) => !q || c.label.toLowerCase().includes(q))
      .map((c) => ({ kind: "category", id: c.id, title: `Sub-Opsi: ${c.label}`, meta: `${countByCategory(c.id)} proyek` }));
    const projs = PROJECTS.filter(
      (p) => !q || [p.name, p.category, p.stack.join(" "), p.code, p.short].join(" ").toLowerCase().includes(q)
    )
      .slice(0, 12)
      .map((p) => ({ kind: "project", id: p.id, title: p.name, meta: `${p.code} · ${p.category}` }));
    return [...cats, ...projs];
  }

  function renderCmdResults() {
    state.cmdItems = buildCommandItems(dom.cmdInput.value);
    if (state.cmdActiveIdx >= state.cmdItems.length) state.cmdActiveIdx = 0;
    if (state.cmdItems.length === 0) {
      dom.cmdResults.innerHTML = `<div class="cmd-empty">Tidak ada proyek atau sub-opsi yang cocok.</div>`;
      return;
    }
    dom.cmdResults.innerHTML = state.cmdItems
      .map(
        (item, i) => `
          <button type="button" class="cmd-item ${i === state.cmdActiveIdx ? "is-selected" : ""}" role="option" aria-selected="${i === state.cmdActiveIdx}" data-cmd-idx="${i}">
            <span class="cmd-item-title">${escapeHtml(item.title)}</span>
            <span class="cmd-item-meta">${escapeHtml(item.meta)}</span>
          </button>
        `
      )
      .join("");
  }

  function openCmdPalette() {
    state.lastFocusedEl = document.activeElement;
    dom.cmdInput.value = "";
    state.cmdActiveIdx = 0;
    renderCmdResults();
    dom.cmdBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    dom.cmdInput.focus();
  }

  function closeCmdPalette() {
    if (dom.cmdBackdrop.hidden) return;
    dom.cmdBackdrop.hidden = true;
    if (dom.specimenDrawer.hidden && dom.lightbox.hidden) document.body.style.overflow = "";
    if (state.lastFocusedEl && typeof state.lastFocusedEl.focus === "function") state.lastFocusedEl.focus();
  }

  function executeCmdItem(idx) {
    const item = state.cmdItems[idx];
    if (!item) return;
    closeCmdPalette();
    if (item.kind === "category") {
      selectCategory(item.id, true);
      document.getElementById("katalog-proyek")?.scrollIntoView({ behavior: "smooth" });
    } else {
      openDrawer(item.id, true);
    }
  }

  /* ------------------------------------------------------------------------
     6. Fullscreen Multi-Image Lightbox
     ------------------------------------------------------------------------ */
  function renderLightboxFrame() {
    const item = state.lightboxItems[state.lightboxIndex];
    if (!item) return;
    dom.lightboxImg.classList.remove("is-swapping");
    void dom.lightboxImg.offsetWidth;
    dom.lightboxImg.src = item.src;
    dom.lightboxImg.alt = item.caption || "Pratinjau visual proyek";
    dom.lightboxImg.classList.add("is-swapping");
    dom.lightboxCaption.textContent = item.caption || "";
    dom.lightboxCounter.textContent = `${state.lightboxIndex + 1} / ${state.lightboxItems.length}`;
    const multi = state.lightboxItems.length > 1;
    dom.lightboxPrev.hidden = !multi;
    dom.lightboxNext.hidden = !multi;
  }

  function openLightbox(projectId, mediaIndex) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project) return;
    const rasters = project.media.filter((m) => m.type !== "svg");
    if (!rasters.length) return;
    const startIdx = Math.max(0, rasters.indexOf(project.media[mediaIndex]));
    state.lightboxItems = rasters;
    state.lightboxIndex = startIdx;
    renderLightboxFrame();
    dom.lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    dom.lightboxClose.focus();
  }

  function stepLightbox(delta) {
    if (state.lightboxItems.length <= 1) return;
    state.lightboxIndex = (state.lightboxIndex + delta + state.lightboxItems.length) % state.lightboxItems.length;
    renderLightboxFrame();
  }

  function closeLightbox() {
    if (dom.lightbox.hidden) return;
    dom.lightbox.hidden = true;
    dom.lightboxImg.src = "";
    if (dom.specimenDrawer.hidden && dom.cmdBackdrop.hidden) document.body.style.overflow = "";
  }

  /* ------------------------------------------------------------------------
     7. Delegated Events
     ------------------------------------------------------------------------ */
  dom.categoryBar.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-category]");
    if (btn) selectCategory(btn.dataset.category, true);
  });

  dom.catalogSearch.addEventListener("input", (e) => {
    state.searchQuery = e.target.value;
    renderCatalog();
  });

  dom.resetFilterBtn.addEventListener("click", () => {
    state.activeCategory = "all";
    state.searchQuery = "";
    dom.catalogSearch.value = "";
    renderCategoryBar();
    renderCatalog();
    syncUrlHash();
  });

  dom.cmdTrigger?.addEventListener("click", openCmdPalette);
  dom.cmdTriggerMobile?.addEventListener("click", openCmdPalette);
  document.getElementById("heroSearchBtn")?.addEventListener("click", openCmdPalette);
  dom.cmdBackdrop.addEventListener("click", (e) => {
    if (e.target === dom.cmdBackdrop) closeCmdPalette();
  });
  dom.cmdInput.addEventListener("input", () => {
    state.cmdActiveIdx = 0;
    renderCmdResults();
  });
  dom.cmdResults.addEventListener("click", (e) => {
    const item = e.target.closest("[data-cmd-idx]");
    if (item) executeCmdItem(Number(item.dataset.cmdIdx));
  });

  dom.drawerClose.addEventListener("click", closeDrawer);
  dom.drawerBackdrop.addEventListener("click", closeDrawer);
  dom.drawerPrev.addEventListener("click", () => stepDrawer(-1));
  dom.drawerNext.addEventListener("click", () => stepDrawer(1));
  dom.drawerShare.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      showToast("Tautan proyek berhasil disalin.");
    } catch {
      showToast(window.location.href);
    }
  });

  dom.lightboxClose.addEventListener("click", closeLightbox);
  dom.lightboxPrev.addEventListener("click", () => stepLightbox(-1));
  dom.lightboxNext.addEventListener("click", () => stepLightbox(1));
  dom.lightbox.addEventListener("click", (e) => {
    if (e.target === dom.lightbox) closeLightbox();
  });

  document.addEventListener("click", (e) => {
    const jump = e.target.closest("[data-jump-cat]");
    if (jump) {
      e.preventDefault();
      selectCategory(jump.dataset.jumpCat, true, true);
      return;
    }

    const slideBtn = e.target.closest("[data-slide-project]");
    if (slideBtn) {
      e.stopPropagation();
      const pid = slideBtn.dataset.slideProject;
      const proj = PROJECTS.find((p) => p.id === pid);
      if (!proj) return;
      if (slideBtn.dataset.slideIndex !== undefined) {
        state.slideIndex[pid] = Number(slideBtn.dataset.slideIndex);
      } else if (slideBtn.dataset.slideStep !== undefined) {
        const cur = getSlideIdx(proj);
        state.slideIndex[pid] = (cur + Number(slideBtn.dataset.slideStep) + proj.media.length) % proj.media.length;
      }
      updateRowMedia(pid);
      return;
    }

    const zoomEl = e.target.closest(".zoom-trigger");
    if (zoomEl) {
      e.stopPropagation();
      openLightbox(zoomEl.dataset.zoomProject, Number(zoomEl.dataset.zoomIndex || 0));
      return;
    }

    const openEl = e.target.closest("[data-open-id]");
    if (openEl) openDrawer(openEl.dataset.openId, true);
  });

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dom.cmdBackdrop.hidden) openCmdPalette();
      else closeCmdPalette();
      return;
    }
    if (e.key === "/" && dom.cmdBackdrop.hidden && dom.lightbox.hidden && dom.specimenDrawer.hidden && !["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) {
      e.preventDefault();
      openCmdPalette();
      return;
    }
    if (!dom.cmdBackdrop.hidden) {
      if (e.key === "Escape") closeCmdPalette();
      else if (e.key === "ArrowDown" && state.cmdItems.length) {
        e.preventDefault();
        state.cmdActiveIdx = (state.cmdActiveIdx + 1) % state.cmdItems.length;
        renderCmdResults();
      } else if (e.key === "ArrowUp" && state.cmdItems.length) {
        e.preventDefault();
        state.cmdActiveIdx = (state.cmdActiveIdx - 1 + state.cmdItems.length) % state.cmdItems.length;
        renderCmdResults();
      } else if (e.key === "Enter") {
        e.preventDefault();
        executeCmdItem(state.cmdActiveIdx);
      }
      return;
    }
    if (!dom.lightbox.hidden) {
      if (e.key === "Escape") closeLightbox();
      else if (e.key === "ArrowLeft") stepLightbox(-1);
      else if (e.key === "ArrowRight") stepLightbox(1);
      return;
    }
    if (!dom.specimenDrawer.hidden && e.key === "Escape") closeDrawer();
  });

  dom.navToggle.addEventListener("click", () => {
    const isOpen = dom.navLinks.classList.toggle("is-open");
    dom.navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  dom.navLinks.addEventListener("click", (e) => {
    if (e.target.tagName === "A") {
      dom.navLinks.classList.remove("is-open");
      dom.navToggle.setAttribute("aria-expanded", "false");
    }
  });

  function showToast(msg) {
    dom.toast.textContent = msg;
    dom.toast.hidden = false;
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      dom.toast.hidden = true;
    }, 2600);
  }

  dom.copyEmailBtn.addEventListener("click", async () => {
    const email = dom.copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Alamat surel berhasil disalin.");
      dom.copyEmailBtn.innerHTML =
        `<svg class="copy-check-svg" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path class="copy-check-path" d="M3 8.5L6.4 11.8L13 4.8" /></svg><span>Tersalin</span>`;
      clearTimeout(dom.copyEmailBtn._resetTimer);
      dom.copyEmailBtn._resetTimer = setTimeout(() => {
        dom.copyEmailBtn.textContent = "Salin";
      }, 2200);
    } catch {
      showToast(`Surel: ${email}`);
    }
  });

  /* ------------------------------------------------------------------------
     8. Motion Engine: Scroll Progress, Dual-Mode Lighting, Reveals, 3D Tilt,
        Magnetic Buttons & Click Ripple
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let revealObserver = null;

  function setupRevealObserver() {
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") return;
    document.documentElement.classList.add("motion-ready");
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -36px 0px" }
    );
  }

  function attachCardBorderTraces(root = document) {
    const cards = root.querySelectorAll(".cap-card, .about-card, .farhan-project-card, .itch-card");
    const svgNS = "http://www.w3.org/2000/svg";
    cards.forEach((card) => {
      if (card.querySelector(":scope > .card-border-svg")) return;
      const radius = card.classList.contains("about-card")
        ? "20"
        : card.classList.contains("farhan-project-card")
          ? "18"
          : "16";
      const svg = document.createElementNS(svgNS, "svg");
      svg.setAttribute("class", "card-border-svg");
      svg.setAttribute("aria-hidden", "true");
      const rect = document.createElementNS(svgNS, "rect");
      rect.setAttribute("class", "card-border-trace");
      rect.setAttribute("x", "0.5");
      rect.setAttribute("y", "0.5");
      rect.setAttribute("width", "calc(100% - 1px)");
      rect.setAttribute("height", "calc(100% - 1px)");
      rect.setAttribute("rx", radius);
      rect.setAttribute("ry", radius);
      rect.setAttribute("pathLength", "100");
      svg.appendChild(rect);
      card.appendChild(svg);
    });
  }

  function observeRevealElements(root = document) {
    attachCardBorderTraces(root);
    const targets = root.querySelectorAll(".reveal-up, .reveal-card, .reveal-draw");
    if (!targets.length) return;
    if (prefersReducedMotion || !revealObserver) {
      targets.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const vh = window.innerHeight || 900;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.92 && rect.bottom > 0) {
        requestAnimationFrame(() => el.classList.add("is-visible"));
      } else {
        revealObserver.observe(el);
      }
    });
  }

  function initScrollAndLighting() {
    const topbar = document.querySelector(".topbar");
    const heroSection = document.getElementById("heroSection");
    const heroStack = document.getElementById("heroCenterStack");
    const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']:not(.nav-cta-btn)"));
    const sectionMap = [
      { id: "atas", el: heroSection },
      { id: "tentang", el: document.getElementById("tentang") },
      { id: "katalog-proyek", el: document.getElementById("katalog-proyek") },
      { id: "kontak", el: document.getElementById("kontak") }
    ];

    let ticking = false;
    function updateOnScroll() {
      ticking = false;
      const scrollY = window.scrollY || 0;
      const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, scrollY / docHeight));
      document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));

      if (topbar) {
        topbar.classList.toggle("is-scrolled", scrollY > 36);
      }

      // Silky overlapping smoothstep crossfade between Hero galaxy & Non-Hero bottom aurora
      const smoothstep = (x) => x * x * (3 - 2 * x);
      const heroHeight = heroSection ? heroSection.offsetHeight : 540;

      // Non-Hero aurora rises smoothly across a wide scroll span (0.12 -> 1.05 * heroHeight)
      const nhRaw = Math.min(1, Math.max(0, (scrollY - heroHeight * 0.12) / Math.max(1, heroHeight * 0.93)));
      const nonHeroMix = smoothstep(nhRaw);
      document.documentElement.style.setProperty("--non-hero-mix", nonHeroMix.toFixed(4));

      // Hero galaxy fades gently across an overlapping span (0.28 -> 1.38 * heroHeight) so there's zero dark dip
      const hRaw = Math.min(1, Math.max(0, (scrollY - heroHeight * 0.28) / Math.max(1, heroHeight * 1.1)));
      const heroMix = 1 - smoothstep(hRaw);
      document.documentElement.style.setProperty("--hero-mix", heroMix.toFixed(4));

      // Subtle hero scroll parallax
      if (!prefersReducedMotion && heroStack && scrollY < heroHeight * 1.2) {
        const shiftY = Math.min(48, scrollY * 0.14);
        const fadeOut = Math.max(0.25, 1 - (scrollY / (heroHeight * 1.15)) * 0.72);
        heroStack.style.transform = `translate3d(0, ${shiftY.toFixed(1)}px, 0)`;
        heroStack.style.opacity = fadeOut.toFixed(3);
      }

      // Active nav link scrollspy
      let activeId = "atas";
      const probe = scrollY + window.innerHeight * 0.35;
      for (const s of sectionMap) {
        if (!s.el) continue;
        const top = s.el.getBoundingClientRect().top + scrollY;
        if (probe >= top) activeId = s.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("is-current", a.getAttribute("href") === `#${activeId}`);
      });
    }

    function requestTick() {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateOnScroll);
      }
    }

    window.addEventListener("scroll", requestTick, { passive: true });
    window.addEventListener("resize", () => {
      requestTick();
      updateTabGlidePill(false);
    });
    updateOnScroll();
  }

  function initInteractiveEffects() {
    if (prefersReducedMotion) return;

    // 1. Hero Framer-style emerald nebula subtle mouse parallax + pinpoint starfield
    const heroSection = document.getElementById("heroSection");
    const heroNebula = document.getElementById("heroNebulaStage");
    if (heroSection && heroNebula) {
      heroSection.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = heroSection.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        heroNebula.style.setProperty("--hero-mx", `${(nx * 26).toFixed(1)}px`);
        heroNebula.style.setProperty("--hero-my", `${(ny * 18).toFixed(1)}px`);
      });
      heroSection.addEventListener("pointerleave", () => {
        heroNebula.style.setProperty("--hero-mx", "0px");
        heroNebula.style.setProperty("--hero-my", "0px");
      });
    }

    initHeroStarfield();
    initNonHeroAurora();

    // 1b. Liquid Glass navbar horizontal refraction sheen
    const navPill = document.querySelector(".nav-pill-shell");
    if (navPill) {
      navPill.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = navPill.getBoundingClientRect();
        const x = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        navPill.style.setProperty("--nav-mx", `${x.toFixed(1)}%`);
      });
      navPill.addEventListener("pointerleave", () => {
        navPill.style.setProperty("--nav-mx", "50%");
      });
    }

    // 2. Card pointer spotlight + 3D micro-tilt (delegated for all dynamic cards)
    let activeCard = null;
    document.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse") return;
      const card = e.target.closest(".cap-card, .farhan-project-card, .itch-card");
      if (activeCard && activeCard !== card) {
        activeCard.classList.remove("is-tilting");
        activeCard.style.setProperty("--rx", "0deg");
        activeCard.style.setProperty("--ry", "0deg");
        activeCard = null;
      }
      if (!card) return;
      activeCard = card;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = x / Math.max(1, rect.width) - 0.5;
      const py = y / Math.max(1, rect.height) - 0.5;
      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      card.style.setProperty("--rx", `${(-py * 4.2).toFixed(2)}deg`);
      card.style.setProperty("--ry", `${(px * 4.2).toFixed(2)}deg`);
      card.classList.add("is-tilting");
    });

    document.addEventListener("pointerleave", () => {
      if (activeCard) {
        activeCard.classList.remove("is-tilting");
        activeCard.style.setProperty("--rx", "0deg");
        activeCard.style.setProperty("--ry", "0deg");
        activeCard = null;
      }
    });

    // 3. Spring-physics magnetic hover is handled by motion-physics.js

    // 4. Tactile click ripple on every interactive button/tab
    document.addEventListener("click", (e) => {
      const target = e.target.closest(
        ".btn-emerald, .nav-cta-btn, .suboption-btn, .social-circle, .copy-btn-emerald, .itch-btn-primary, .drawer-icon-btn, .lightbox-btn"
      );
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.width = `${size}px`;
      ripple.style.height = `${size}px`;
      ripple.style.left = `${e.clientX - rect.left}px`;
      ripple.style.top = `${e.clientY - rect.top}px`;
      target.appendChild(ripple);
      setTimeout(() => ripple.remove(), 540);
    });
  }

  function initHeroStarfield() {
    const canvas = document.getElementById("heroStarfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars = [];
    let sparks = [];
    let rafId = null;

    function buildStars() {
      w = Math.max(1, canvas.offsetWidth || window.innerWidth);
      h = Math.max(1, canvas.offsetHeight || window.innerHeight);
      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(175, Math.max(85, Math.round((w * h) / 7600)));
      stars = Array.from({ length: count }, (_, i) => {
        const seed = (i * 9301 + 49297) % 233280;
        const r1 = seed / 233280;
        const r2 = ((seed * 17 + 131) % 233280) / 233280;
        const r3 = ((seed * 31 + 7919) % 233280) / 233280;
        const r4 = ((seed * 43 + 3571) % 233280) / 233280;
        const isGlint = i % 8 === 0;
        const isBright = !isGlint && i % 4 === 0;
        return {
          x: r1 * w,
          y: r2 * h * 0.92,
          ox: 0,
          oy: 0,
          ovx: 0,
          ovy: 0,
          radius: isGlint ? 1.55 + r3 * 0.95 : isBright ? 1.15 + r3 * 0.75 : 0.65 + r3 * 0.65,
          isGlint,
          isBright,
          baseAlpha: isGlint ? 0.62 + r4 * 0.34 : isBright ? 0.42 + r4 * 0.36 : 0.22 + r4 * 0.34,
          phase: r1 * Math.PI * 2 + r4 * 4,
          speed: isGlint ? 0.0014 + r2 * 0.0014 : 0.0007 + r2 * 0.0011,
          driftX: (r3 - 0.5) * 0.07,
          driftY: -0.025 - r1 * 0.045,
          tint: i % 3 === 0 ? "182, 244, 214" : "244, 252, 248"
        };
      });
    }

    function spawnBurst(clientX, clientY, count = 20) {
      const rect = canvas.getBoundingClientRect();
      const bx = clientX - rect.left;
      const by = clientY - rect.top;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
        const speed = 1.4 + Math.random() * 4.6;
        const isGlint = i % 4 === 0;
        sparks.push({
          x: bx,
          y: by,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 0.7,
          size: isGlint ? 1.7 + Math.random() * 1.1 : 0.9 + Math.random() * 1.4,
          life: 1,
          decay: 0.016 + Math.random() * 0.014,
          isGlint,
          tint: i % 2 === 0 ? "244, 255, 249" : "154, 232, 192"
        });
      }
      if (!rafId) rafId = requestAnimationFrame(draw);
    }

    function stirStars(clientX, clientY, vx, vy) {
      const rect = canvas.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const speed = Math.hypot(vx, vy);

      // Push nearby stars with gentle spring impulse
      for (const s of stars) {
        const dx = s.x + s.ox - px;
        const dy = s.y + s.oy - py;
        const dist = Math.hypot(dx, dy);
        if (dist > 1 && dist < 115) {
          const force = (1 - dist / 115) * 0.95;
          s.ovx += (dx / dist) * force + vx * 0.0005;
          s.ovy += (dy / dist) * force + vy * 0.0005;
        }
      }

      // Sprinkle delicate stardust along fast cursor trails
      if (speed > 380 && sparks.length < 95 && Math.random() < 0.65) {
        sparks.push({
          x: px + (Math.random() - 0.5) * 14,
          y: py + (Math.random() - 0.5) * 14,
          vx: vx * 0.0018 + (Math.random() - 0.5) * 0.8,
          vy: vy * 0.0018 + (Math.random() - 0.5) * 0.8 - 0.25,
          size: 0.85 + Math.random() * 1.1,
          life: 0.85,
          decay: 0.028 + Math.random() * 0.018,
          isGlint: Math.random() < 0.22,
          tint: Math.random() < 0.5 ? "238, 252, 246" : "162, 236, 198"
        });
      }
    }

    function ignite() {
      const cx = w * 0.5;
      const cy = h * 0.44;
      const count = 34;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.28;
        const speed = 2.6 + Math.random() * 5.8;
        const isGlint = i % 3 === 0;
        sparks.push({
          x: cx + Math.cos(angle) * 28,
          y: cy + Math.sin(angle) * 14,
          vx: Math.cos(angle) * speed * 1.35,
          vy: Math.sin(angle) * speed * 0.72,
          size: isGlint ? 1.85 + Math.random() * 1.15 : 1.0 + Math.random() * 1.3,
          life: 1,
          decay: 0.012 + Math.random() * 0.01,
          isGlint,
          tint: i % 2 === 0 ? "244, 255, 249" : "154, 232, 192"
        });
      }
      if (!rafId) rafId = requestAnimationFrame(draw);
    }

    window.__heroStarAPI = { burst: spawnBurst, stir: stirStars, ignite };

    function drawDiamondGlint(x, y, size, alpha, tint) {
      // Soft halo
      const halo = ctx.createRadialGradient(x, y, 0, x, y, size * 4.2);
      halo.addColorStop(0, `rgba(${tint}, ${(alpha * 0.52).toFixed(3)})`);
      halo.addColorStop(0.4, `rgba(128, 224, 178, ${(alpha * 0.16).toFixed(3)})`);
      halo.addColorStop(1, "rgba(128, 224, 178, 0)");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(x, y, size * 4.2, 0, Math.PI * 2);
      ctx.fill();

      // Crisp 4-point starlight rays
      const arm = size * 3.1;
      ctx.strokeStyle = `rgba(${tint}, ${(alpha * 0.85).toFixed(3)})`;
      ctx.lineWidth = 0.85;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();

      // Bright pinpoint center
      ctx.fillStyle = `rgba(255, 255, 255, ${Math.min(1, alpha + 0.15).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, size * 0.65, 0, Math.PI * 2);
      ctx.fill();
    }

    function draw(now) {
      rafId = null;
      if (window.scrollY > h * 1.35) return;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        s.x += s.driftX;
        s.y += s.driftY;
        if (s.x < -6) s.x = w + 6;
        if (s.x > w + 6) s.x = -6;
        if (s.y < -6) s.y = h * 0.92;

        // Spring return for stirred stars
        s.ovx += -s.ox * 0.055;
        s.ovy += -s.oy * 0.055;
        s.ovx *= 0.86;
        s.ovy *= 0.86;
        s.ox += s.ovx;
        s.oy += s.ovy;

        const sx = s.x + s.ox;
        const sy = s.y + s.oy;
        const twinkle = 0.45 + 0.55 * Math.sin(now * s.speed + s.phase);
        const alpha = s.baseAlpha * twinkle;

        if (s.isGlint) {
          drawDiamondGlint(sx, sy, s.radius, alpha, s.tint);
        } else {
          if (s.isBright) {
            ctx.fillStyle = `rgba(${s.tint}, ${(alpha * 0.24).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(sx, sy, s.radius * 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.fillStyle = `rgba(${s.tint}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, s.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Render interactive click-burst & cursor-stardust sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.vx *= 0.955;
        sp.vy = sp.vy * 0.955 + 0.035;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        const a = sp.life * sp.life;
        if (sp.isGlint) {
          drawDiamondGlint(sp.x, sp.y, sp.size, a * 0.95, sp.tint);
        } else {
          ctx.fillStyle = `rgba(${sp.tint}, ${(a * 0.9).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * (0.6 + 0.4 * sp.life), 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Delicate shooting star glint every ~6 seconds across upper dark sky
      const cycle = now % 6200;
      if (cycle < 950 && !prefersReducedMotion) {
        const p = cycle / 950;
        const ease = p * (2 - p);
        const sx = w * (0.18 + ease * 0.28);
        const sy = h * (0.12 + ease * 0.14);
        const len = 56;
        const fade = Math.sin(p * Math.PI);
        const grad = ctx.createLinearGradient(sx, sy, sx - len, sy - len * 0.48);
        grad.addColorStop(0, `rgba(240, 255, 248, ${(fade * 0.72).toFixed(3)})`);
        grad.addColorStop(1, "rgba(140, 224, 182, 0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - len, sy - len * 0.48);
        ctx.stroke();
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    }

    buildStars();
    draw(performance.now());

    window.addEventListener("resize", () => {
      buildStars();
      if (!rafId) draw(performance.now());
    });
    window.addEventListener(
      "scroll",
      () => {
        if (!prefersReducedMotion && !rafId && window.scrollY <= h * 1.35) {
          rafId = requestAnimationFrame(draw);
        }
      },
      { passive: true }
    );
  }

  function initNonHeroAurora() {
    const canvas = document.getElementById("nonHeroAurora");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let rafId = null;
    let lastDraw = 0;

    function resize() {
      const scale = 0.35;
      w = Math.max(240, Math.round(window.innerWidth * scale));
      h = Math.max(180, Math.round(window.innerHeight * scale));
      canvas.width = w;
      canvas.height = h;
    }

    // Draw organic undulating aurora / caustic water-light ribbons anchored at bottom-left & bottom-right corners
    function drawRibbon(t, cfg) {
      const steps = 42;
      ctx.beginPath();
      const startX = cfg.x0 * w;
      const endX = cfg.x1 * w;

      for (let i = 0; i <= steps; i++) {
        const u = i / steps;
        const x = startX + (endX - startX) * u;
        // Corner envelope: strongest near the anchored corner, softly tapering inward
        const env = Math.pow(Math.sin(u * Math.PI), 0.75);
        const wave1 = Math.sin(u * cfg.freq1 + t * cfg.speed1 + cfg.phase) * cfg.amp1 * h;
        const wave2 = Math.cos(u * cfg.freq2 - t * cfg.speed2 + cfg.phase * 1.7) * cfg.amp2 * h;
        const crestY = h * cfg.baseY - (cfg.lift * h * env) + (wave1 + wave2) * env;
        if (i === 0) ctx.moveTo(x, crestY);
        else ctx.lineTo(x, crestY);
      }

      // Close ribbon cleanly below the bottom edge
      ctx.lineTo(endX, h + 30);
      ctx.lineTo(startX, h + 30);
      ctx.closePath();

      const grad = ctx.createLinearGradient(
        (startX + endX) * 0.5,
        h * (cfg.baseY - cfg.lift - 0.14),
        (startX + endX) * 0.5,
        h
      );
      grad.addColorStop(0, "rgba(6, 74, 38, 0)");
      grad.addColorStop(0.28, cfg.crestColor);
      grad.addColorStop(0.68, cfg.midColor);
      grad.addColorStop(1, cfg.baseColor);

      ctx.fillStyle = grad;
      ctx.fill();
    }

    const ribbons = [
      // Bottom-left deep forest curtain
      {
        x0: -0.1,
        x1: 0.62,
        baseY: 0.98,
        lift: 0.34,
        freq1: 4.8,
        freq2: 9.2,
        speed1: 0.00075,
        speed2: 0.0011,
        amp1: 0.065,
        amp2: 0.032,
        phase: 0.4,
        crestColor: "rgba(38, 152, 92, 0.34)",
        midColor: "rgba(10, 122, 62, 0.44)",
        baseColor: "rgba(5, 62, 32, 0.28)"
      },
      // Bottom-left caustic water-light fold
      {
        x0: -0.06,
        x1: 0.5,
        baseY: 1.0,
        lift: 0.25,
        freq1: 6.4,
        freq2: 11.5,
        speed1: -0.00095,
        speed2: 0.00135,
        amp1: 0.052,
        amp2: 0.028,
        phase: 2.1,
        crestColor: "rgba(116, 206, 158, 0.26)",
        midColor: "rgba(14, 138, 72, 0.34)",
        baseColor: "rgba(6, 72, 37, 0.18)"
      },
      // Bottom-right deep emerald aurora curtain
      {
        x0: 0.38,
        x1: 1.1,
        baseY: 0.98,
        lift: 0.38,
        freq1: 5.1,
        freq2: 8.8,
        speed1: -0.00072,
        speed2: 0.00105,
        amp1: 0.072,
        amp2: 0.035,
        phase: 3.7,
        crestColor: "rgba(42, 158, 96, 0.36)",
        midColor: "rgba(11, 128, 66, 0.48)",
        baseColor: "rgba(5, 66, 34, 0.3)"
      },
      // Bottom-right caustic ripple highlight
      {
        x0: 0.5,
        x1: 1.08,
        baseY: 1.0,
        lift: 0.27,
        freq1: 7.0,
        freq2: 12.2,
        speed1: 0.00105,
        speed2: -0.0014,
        amp1: 0.056,
        amp2: 0.03,
        phase: 5.2,
        crestColor: "rgba(130, 214, 170, 0.28)",
        midColor: "rgba(15, 144, 76, 0.36)",
        baseColor: "rgba(6, 74, 38, 0.18)"
      }
    ];

    function render(now) {
      rafId = null;
      if (document.hidden) return;
      const mix = parseFloat(document.documentElement.style.getPropertyValue("--non-hero-mix")) || 0;
      if (mix <= 0.01) return;

      if (now - lastDraw >= 32) {
        lastDraw = now;
        // Blend time with subtle scroll-coupled wave phase
        const t = now + (window.scrollY || 0) * 1.4;
        ctx.clearRect(0, 0, w, h);
        ctx.globalCompositeOperation = "screen";
        for (const r of ribbons) {
          drawRibbon(t, r);
        }
        ctx.globalCompositeOperation = "source-over";
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(render);
      }
    }

    function ensureRunning() {
      const mix = parseFloat(document.documentElement.style.getPropertyValue("--non-hero-mix")) || 0;
      if (mix > 0.01 && !rafId && !document.hidden) {
        rafId = requestAnimationFrame(render);
      }
    }

    resize();
    ensureRunning();
    window.addEventListener("resize", () => {
      resize();
      ensureRunning();
    });
    window.addEventListener("scroll", ensureRunning, { passive: true });
  }

  setupRevealObserver();
  restoreFromUrlHash();
  renderCategoryBar();
  renderCatalog();
  observeRevealElements(document);
  initScrollAndLighting();
  initInteractiveEffects();
})();
