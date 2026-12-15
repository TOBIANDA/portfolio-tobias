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
                      : `<img src="${escapeAttr(m.src)}" alt="" loading="lazy" decoding="async" />`;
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
    dom.categoryBar.innerHTML = CATEGORIES.map((c) => {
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
                      <img src="${escapeAttr(m.src)}" alt="" loading="lazy" decoding="async" />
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
                <article class="itch-card ${index === 0 ? "is-featured" : ""}" data-row-id="${escapeAttr(p.id)}">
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
      return;
    }

    dom.catalogGrid.innerHTML = list
      .map(
        (p) => `
          <article class="exhibit-row project-card" data-row-id="${escapeAttr(p.id)}">
            <div class="project-card-head">
              <div class="project-card-meta">
                <span class="project-cat-tag">${escapeHtml(p.category)}</span>
                <span class="project-year">${escapeHtml(p.year)}</span>
              </div>
              <h3 class="project-card-title">${escapeHtml(p.name)}</h3>
              <p class="project-card-desc">${escapeHtml(p.short)}</p>
              <div class="project-card-bar">
                <p class="project-card-stack">${escapeHtml(p.stack.slice(0, 5).join(" · "))}</p>
                <div class="project-card-actions">
                  <button type="button" class="text-action" data-open-id="${escapeAttr(p.id)}">
                    Detail (${p.media.length} gambar)
                  </button>
                  ${
                    p.repo
                      ? `<a href="${escapeAttr(p.repo)}" target="_blank" rel="noopener noreferrer" class="repo-link">
                          GitHub
                          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true">
                            <path d="M7 17L17 7"></path>
                            <path d="M8 7h9v9"></path>
                          </svg>
                        </a>`
                      : ""
                  }
                </div>
              </div>
            </div>

            <div class="exhibit-media">
              ${renderProjectMedia(p)}
            </div>
          </article>
        `
      )
      .join("");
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
    renderCategoryBar();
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
    dom.lightboxImg.src = item.src;
    dom.lightboxImg.alt = item.caption || "Pratinjau visual proyek";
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
    } catch {
      showToast(`Surel: ${email}`);
    }
  });

  /* ========================================================================
     KEPLER-452B 3D OBSERVATORY CANVAS ENGINE (60fps Orthographic Projection)
     Precision dot-matrix super-Earth + 3D meridian grid + occluded orbit trails
     ======================================================================== */
  function initKeplerObservatory() {
    const canvas = document.getElementById("keplerCanvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const POINTS = 720;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    // Procedural organic continental elevation mask on unit sphere
    function isLandmass(lat, lon) {
      const v =
        Math.sin(lon * 2.1 + 0.4) * Math.cos(lat * 2.2) * 0.52 +
        Math.cos(lon * 3.4 - lat * 1.9) * 0.34 +
        Math.sin(lon * 5.2 + lat * 4.1) * 0.18;
      return v > 0.21;
    }

    const spherePts = [];
    for (let i = 0; i < POINTS; i++) {
      const y = 1 - (i / (POINTS - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * r;
      const z = Math.sin(theta) * r;
      const lat = Math.asin(y);
      const lon = Math.atan2(z, x);
      spherePts.push({ x, y, z, land: isLandmass(lat, lon) });
    }

    let width = 600;
    let height = 480;
    function resize() {
      const rect = canvas.parentElement.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(300, rect.width);
      height = Math.max(240, rect.height);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resize();
    window.addEventListener("resize", resize);

    let rotY = 0.6;
    let tiltX = 0.28;
    let targetTiltX = 0.28;
    let extraSpeed = 0;
    let targetExtraSpeed = 0;
    let orbitPhase1 = 0.8;
    let orbitPhase2 = 3.9;
    let pulseT = 0;

    const stage = document.getElementById("keplerMotionStage");
    if (stage && !reducedMotion) {
      stage.addEventListener("pointermove", (e) => {
        const rect = stage.getBoundingClientRect();
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        targetTiltX = 0.28 + ny * 0.34;
        targetExtraSpeed = nx * 0.012;
      });
      stage.addEventListener("pointerleave", () => {
        targetTiltX = 0.28;
        targetExtraSpeed = 0;
      });
    }

    function project3D(x, y, z, cosY, sinY, cosX, sinX, rollCos, rollSin) {
      // Spin around Y
      const x1 = x * cosY + z * sinY;
      const z1 = -x * sinY + z * cosY;
      // Tilt around X
      const y2 = y * cosX - z1 * sinX;
      const z2 = y * sinX + z1 * cosX;
      // Axial roll Z
      const xr = x1 * rollCos - y2 * rollSin;
      const yr = x1 * rollSin + y2 * rollCos;
      return { x: xr, y: yr, z: z2 };
    }

    function drawOrbitRing(cx, cy, R, scaleR, tiltAngle, inclX, phase, frontOnly, color, trailColor) {
      const steps = 110;
      const cosT = Math.cos(tiltAngle);
      const sinT = Math.sin(tiltAngle);
      const cosI = Math.cos(inclX);
      const sinI = Math.sin(inclX);

      ctx.beginPath();
      let started = false;
      for (let i = 0; i <= steps; i++) {
        const a = (i / steps) * Math.PI * 2;
        const ox = Math.cos(a) * R * scaleR;
        const oz = Math.sin(a) * R * scaleR;
        const oy = -oz * sinI;
        const zDepth = oz * cosI;
        const sx = cx + (ox * cosT - oy * sinT);
        const sy = cy + (ox * sinT + oy * cosT);

        const isFront = zDepth >= 0;
        if (isFront === frontOnly) {
          if (!started) {
            ctx.moveTo(sx, sy);
            started = true;
          } else {
            ctx.lineTo(sx, sy);
          }
        } else {
          started = false;
        }
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = frontOnly ? 1.25 : 0.9;
      ctx.stroke();

      // Orbiting telemetry node + fading vector trail
      const trailLen = 22;
      for (let k = trailLen; k >= 0; k--) {
        const a = phase - k * 0.036;
        const ox = Math.cos(a) * R * scaleR;
        const oz = Math.sin(a) * R * scaleR;
        const oy = -oz * sinI;
        const zDepth = oz * cosI;
        if ((zDepth >= 0) !== frontOnly) continue;
        const sx = cx + (ox * cosT - oy * sinT);
        const sy = cy + (ox * sinT + oy * cosT);
        const alpha = (1 - k / trailLen) * (frontOnly ? 0.92 : 0.35);
        ctx.beginPath();
        ctx.arc(sx, sy, k === 0 ? (frontOnly ? 3.8 : 2.6) : 1.4, 0, Math.PI * 2);
        ctx.fillStyle = trailColor.replace("ALPHA", k === 0 ? (frontOnly ? "1" : "0.45") : alpha.toFixed(2));
        ctx.fill();
        if (k === 0 && frontOnly) {
          ctx.beginPath();
          ctx.arc(sx, sy, 8.5, 0, Math.PI * 2);
          ctx.strokeStyle = trailColor.replace("ALPHA", "0.35");
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    function renderFrame() {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.52;
      const R = Math.min(width, height) * 0.31;

      // Subtle architectural outer astrolabe rings
      ctx.save();
      ctx.strokeStyle = "rgba(10, 22, 51, 0.07)";
      ctx.lineWidth = 1;
      ctx.setLineDash([3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);

      // 4 crisp cardinal hairlines
      const tickIn = R * 1.48;
      const tickOut = R * 1.62;
      ctx.strokeStyle = "rgba(15, 82, 186, 0.22)";
      [0, Math.PI / 2, Math.PI, Math.PI * 1.5].forEach((ang) => {
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * tickIn, cy + Math.sin(ang) * tickIn);
        ctx.lineTo(cx + Math.cos(ang) * tickOut, cy + Math.sin(ang) * tickOut);
        ctx.stroke();
      });

      // Distant G2 Star reference reticle (minimal architectural crosshair, upper-right)
      const starX = cx + R * 1.38;
      const starY = cy - R * 1.12;
      const ringR = 13 + Math.sin(pulseT * 1.8) * 2.5;
      ctx.strokeStyle = "rgba(217, 130, 24, 0.32)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(starX, starY, ringR, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(starX - 18, starY);
      ctx.lineTo(starX - 7, starY);
      ctx.moveTo(starX + 7, starY);
      ctx.lineTo(starX + 18, starY);
      ctx.moveTo(starX, starY - 18);
      ctx.lineTo(starX, starY - 7);
      ctx.moveTo(starX, starY + 7);
      ctx.lineTo(starX, starY + 18);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(starX, starY, 3.6, 0, Math.PI * 2);
      ctx.fillStyle = "#D98218";
      ctx.fill();
      ctx.restore();

      // 1. BACK ORBITS (behind sphere)
      drawOrbitRing(cx, cy, R, 1.46, -0.34, 1.18, orbitPhase1, false, "rgba(10, 22, 51, 0.14)", "rgba(15, 82, 186, ALPHA)");
      drawOrbitRing(cx, cy, R, 1.24, 0.62, 1.24, orbitPhase2, false, "rgba(217, 130, 24, 0.16)", "rgba(217, 130, 24, ALPHA)");

      // 2. SPHERE BASE (subtle atmospheric glass-like volume, zero cartoon outline)
      const sphereGrad = ctx.createRadialGradient(cx - R * 0.32, cy - R * 0.32, R * 0.12, cx, cy, R);
      sphereGrad.addColorStop(0, "rgba(244, 249, 255, 0.96)");
      sphereGrad.addColorStop(0.58, "rgba(220, 234, 252, 0.88)");
      sphereGrad.addColorStop(1, "rgba(182, 206, 242, 0.72)");
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = sphereGrad;
      ctx.fill();
      ctx.strokeStyle = "rgba(15, 82, 186, 0.24)";
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // 3. 3D ROTATING LATITUDE / LONGITUDE WIREFRAME + FIBONACCI DOT MATRIX
      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(tiltX);
      const sinX = Math.sin(tiltX);
      const roll = -0.24;
      const rollCos = Math.cos(roll);
      const rollSin = Math.sin(roll);

      // Subtle latitude parallels
      ctx.strokeStyle = "rgba(15, 82, 186, 0.11)";
      ctx.lineWidth = 0.8;
      [-0.5, 0, 0.5].forEach((latY) => {
        const rad = Math.sqrt(1 - latY * latY);
        ctx.beginPath();
        let pen = false;
        for (let s = 0; s <= 48; s++) {
          const a = (s / 48) * Math.PI * 2;
          const p = project3D(Math.cos(a) * rad, latY, Math.sin(a) * rad, cosY, sinY, cosX, sinX, rollCos, rollSin);
          if (p.z > -0.05) {
            const px = cx + p.x * R;
            const py = cy + p.y * R;
            if (!pen) {
              ctx.moveTo(px, py);
              pen = true;
            } else {
              ctx.lineTo(px, py);
            }
          } else {
            pen = false;
          }
        }
        ctx.stroke();
      });

      // Project & render all 720 sphere points (back-to-front depth feel)
      for (let i = 0; i < spherePts.length; i++) {
        const pt = spherePts[i];
        const p = project3D(pt.x, pt.y, pt.z, cosY, sinY, cosX, sinX, rollCos, rollSin);
        const depth = (p.z + 1) * 0.5; // 0 (back) .. 1 (front)
        if (depth < 0.22) continue;

        const px = cx + p.x * R;
        const py = cy + p.y * R;
        const dotR = pt.land ? 1.15 + depth * 1.45 : 0.75 + depth * 0.9;
        const alpha = pt.land ? 0.16 + depth * 0.78 : 0.08 + depth * 0.48;

        ctx.beginPath();
        ctx.arc(px, py, dotR, 0, Math.PI * 2);
        ctx.fillStyle = pt.land
          ? `rgba(217, 130, 24, ${alpha.toFixed(2)})`
          : `rgba(15, 82, 186, ${alpha.toFixed(2)})`;
        ctx.fill();
      }

      // 4. FRONT ORBITS (sweeping in front of sphere)
      drawOrbitRing(cx, cy, R, 1.46, -0.34, 1.18, orbitPhase1, true, "rgba(10, 22, 51, 0.34)", "rgba(15, 82, 186, ALPHA)");
      drawOrbitRing(cx, cy, R, 1.24, 0.62, 1.24, orbitPhase2, true, "rgba(217, 130, 24, 0.42)", "rgba(217, 130, 24, ALPHA)");

      if (!reducedMotion) {
        tiltX += (targetTiltX - tiltX) * 0.06;
        extraSpeed += (targetExtraSpeed - extraSpeed) * 0.06;
        rotY += 0.0042 + extraSpeed;
        orbitPhase1 += 0.011;
        orbitPhase2 -= 0.015;
        pulseT += 0.03;
        requestAnimationFrame(renderFrame);
      }
    }

    renderFrame();
  }

  initKeplerObservatory();
  restoreFromUrlHash();
  renderCategoryBar();
  renderCatalog();
})();
