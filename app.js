/* ==========================================================================
   TOBIANDA Portfolio Controller — Clean Architecture (v42)
   ========================================================================== */

(function () {
  "use strict";

  const HERO_SPECIMENS = [
    { id: "submarine", tab: "Submarine" },
    { id: "kompaskuliah", tab: "KompasKuliah" },
    { id: "mlops-usdidr", tab: "MLOps USD/IDR" },
    { id: "capibara", tab: "Capibara" }
  ];

  const dom = {
    heroSpecimenTabs: document.getElementById("heroSpecimenTabs"),
    heroSpecimenCode: document.getElementById("heroSpecimenCode"),
    heroSpecimenOpen: document.getElementById("heroSpecimenOpen"),
    heroSpecimenStage: document.getElementById("heroSpecimenStage"),
    heroSpecimenImg: document.getElementById("heroSpecimenImg"),
    heroSpecimenCaption: document.getElementById("heroSpecimenCaption"),
    heroSpecimenCount: document.getElementById("heroSpecimenCount"),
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
    heroSpecimenId: HERO_SPECIMENS[0].id,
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
     1. Hero Live Specimen Window
     ------------------------------------------------------------------------ */
  function renderHeroSpecimen() {
    if (!dom.heroSpecimenTabs) return;
    dom.heroSpecimenTabs.innerHTML = HERO_SPECIMENS.map((item) => {
      const active = item.id === state.heroSpecimenId;
      return `
        <button
          type="button"
          class="specimen-tab ${active ? "is-active" : ""}"
          role="tab"
          aria-selected="${active}"
          data-specimen-id="${escapeAttr(item.id)}"
        >${escapeHtml(item.tab)}</button>
      `;
    }).join("");

    const project = PROJECTS.find((p) => p.id === state.heroSpecimenId) || PROJECTS[0];
    if (!project) return;
    const firstImg = project.media.find((m) => m.type !== "svg") || project.media[0];
    const imgIdx = Math.max(0, project.media.indexOf(firstImg));

    dom.heroSpecimenCode.textContent = `${project.code} · ${project.category} · ${project.year}`;
    dom.heroSpecimenOpen.dataset.openId = project.id;
    dom.heroSpecimenStage.dataset.zoomProject = project.id;
    dom.heroSpecimenStage.dataset.zoomIndex = String(imgIdx);
    dom.heroSpecimenStage.setAttribute("aria-label", `Perbesar ${project.name}`);
    dom.heroSpecimenImg.src = firstImg.src;
    dom.heroSpecimenImg.alt = firstImg.caption || project.name;
    dom.heroSpecimenCaption.textContent = firstImg.caption || project.short;
    dom.heroSpecimenCount.textContent = `${project.media.length} foto`;
  }

  /* ------------------------------------------------------------------------
     2. Category Segmented Bar & Catalog Cards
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
    pill.style.width = `${activeBtn.offsetWidth}px`;
    pill.style.transform = `translate3d(${activeBtn.offsetLeft}px, 0, 0)`;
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
        </button>
      </div>
      <div class="itch-meta-bar">
        <span>${escapeHtml(engine)}</span>
        <span>${idx + 1} / ${total} gameplay</span>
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
              <strong class="itch-creator-name">Etalase Gim · Godot 4 &amp; Java 2D</strong>
              <p class="itch-creator-sub">5 gim orisinal dengan cuplikan gameplay langsung saat permainan berjalan</p>
            </div>
          </div>
          <div class="itch-header-stats">
            <span>${list.length} judul</span>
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
                      <span>${escapeHtml(meta.genre)}</span>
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
                        Lihat detail (${p.media.length})
                      </button>
                      ${
                        p.repo
                          ? `<a href="${escapeAttr(p.repo)}" target="_blank" rel="noopener noreferrer" class="itch-btn-secondary">
                              <span>GitHub</span>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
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
        ? "Semua proyek"
        : state.activeCategory === "Game"
          ? "Etalase gim"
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

    const hasLead = list.length > 2 && list.length % 2 === 1;
    dom.catalogGrid.innerHTML = list
      .map((p, i) => {
        const idx = getSlideIdx(p);
        const active = p.media[idx] || p.media[0];
        const isLead = hasLead && i === 0;
        const thumbHtml =
          active.type === "svg"
            ? `<div class="farhan-thumb-svg">${active.svg}</div>`
            : `<button type="button" class="farhan-thumb-btn zoom-trigger" data-zoom-project="${escapeAttr(p.id)}" data-zoom-index="${idx}" aria-label="Perbesar ${escapeAttr(active.caption)}">
                <img src="${escapeAttr(active.src)}" alt="${escapeAttr(active.caption)}" loading="lazy" decoding="async" />
              </button>`;

        return `
          <article class="farhan-project-card ${isLead ? "is-lead" : ""}" data-row-id="${escapeAttr(p.id)}">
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
                  Galeri (${p.media.length} foto)
                </button>
                ${
                  p.repo
                    ? `<a href="${escapeAttr(p.repo)}" target="_blank" rel="noopener noreferrer" class="repo-link">
                        <span>GitHub</span>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                          <path d="M7 17L17 7"></path>
                          <path d="M8 7h9v9"></path>
                        </svg>
                      </a>`
                    : ""
                }
              </div>
            </div>
          </article>
        `;
      })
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
    }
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
     3. Monograph Drawer (Prev/Next + Share)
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
        <span>Kategori: ${escapeHtml(project.category)}</span>
        <span>Tahun: ${escapeHtml(project.year)}</span>
        <span>Sumber: ${escapeHtml(project.localOrigin)}</span>
      </div>

      <div>
        <p class="drawer-section-label">Galeri tampilan (${project.media.length})</p>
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
        <p class="drawer-section-label">Masalah yang diselesaikan</p>
        <p class="drawer-text">${escapeHtml(project.problem)}</p>
      </div>

      <div>
        <p class="drawer-section-label">Arsitektur &amp; implementasi</p>
        <p class="drawer-text">${escapeHtml(project.architecture)}</p>
      </div>

      <div>
        <p class="drawer-section-label">Stack &amp; perkakas</p>
        <p class="stack-inline">${escapeHtml(project.stack.join(" · "))}</p>
      </div>

      ${
        project.repo
          ? `<a href="${escapeAttr(project.repo)}" target="_blank" rel="noopener noreferrer" class="drawer-repo-btn">
              <span>Buka repositori di GitHub</span>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17L17 7"></path><path d="M8 7h9v9"></path></svg>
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
     4. Command Palette (Ctrl+K / /)
     ------------------------------------------------------------------------ */
  function buildCommandItems(query) {
    const q = query.trim().toLowerCase();
    const cats = CATEGORIES.filter((c) => c.id !== "all")
      .filter((c) => !q || c.label.toLowerCase().includes(q))
      .map((c) => ({ kind: "category", id: c.id, title: `Kategori: ${c.label}`, meta: `${countByCategory(c.id)} proyek` }));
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
      dom.cmdResults.innerHTML = `<div class="cmd-empty">Tidak ada proyek atau kategori yang cocok</div>`;
      return;
    }
    dom.cmdResults.innerHTML = state.cmdItems
      .map(
        (item, i) => `
          <button type="button" class="cmd-item ${i === state.cmdActiveIdx ? "is-selected" : ""}" role="option" aria-selected="${i === state.cmdActiveIdx}" data-cmd-idx="${i}">
            <span>${escapeHtml(item.title)}</span>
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
    } else {
      openDrawer(item.id, true);
    }
  }

  /* ------------------------------------------------------------------------
     5. Fullscreen Multi-Image Lightbox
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
     6. Events & Clean Navigation Scrollspy
     ------------------------------------------------------------------------ */
  dom.heroSpecimenTabs?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-specimen-id]");
    if (!btn) return;
    state.heroSpecimenId = btn.dataset.specimenId;
    renderHeroSpecimen();
  });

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
      showToast("Tautan proyek disalin");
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
    }, 2400);
  }

  dom.copyEmailBtn.addEventListener("click", async () => {
    const email = dom.copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      showToast("Surel disalin");
      dom.copyEmailBtn.innerHTML =
        `<svg class="copy-check-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"></polyline></svg><span>Tersalin</span>`;
      clearTimeout(dom.copyEmailBtn._resetTimer);
      dom.copyEmailBtn._resetTimer = setTimeout(() => {
        dom.copyEmailBtn.textContent = "Salin";
      }, 2000);
    } catch {
      showToast(email);
    }
  });

  /* ------------------------------------------------------------------------
     7. Restrained Single-Curve Entrance & Scrollspy
     ------------------------------------------------------------------------ */
  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function initMotionAndScrollspy() {
    const targets = document.querySelectorAll(".hero-reveal, .reveal-up");
    if (!prefersReducedMotion && typeof IntersectionObserver !== "undefined") {
      document.documentElement.classList.add("motion-ready");
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      const vh = window.innerHeight || 900;
      targets.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 0.95) {
          requestAnimationFrame(() => el.classList.add("is-visible"));
        } else {
          observer.observe(el);
        }
      });
    } else {
      targets.forEach((el) => el.classList.add("is-visible"));
    }

    const navAnchors = Array.from(document.querySelectorAll(".nav-links a[href^='#']:not(.nav-cta-btn)"));
    const sectionMap = [
      { id: "atas", el: document.getElementById("heroSection") },
      { id: "tentang", el: document.getElementById("tentang") },
      { id: "katalog-proyek", el: document.getElementById("katalog-proyek") },
      { id: "kontak", el: document.getElementById("kontak") }
    ];

    let ticking = false;
    function updateSpy() {
      ticking = false;
      const scrollY = window.scrollY || 0;
      const probe = scrollY + window.innerHeight * 0.35;
      let activeId = "atas";
      for (const s of sectionMap) {
        if (!s.el) continue;
        if (probe >= s.el.getBoundingClientRect().top + scrollY) activeId = s.id;
      }
      navAnchors.forEach((a) => {
        a.classList.toggle("is-current", a.getAttribute("href") === `#${activeId}`);
      });
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(updateSpy);
        }
      },
      { passive: true }
    );
    window.addEventListener("resize", () => updateTabGlidePill(false));
    updateSpy();
  }

  restoreFromUrlHash();
  renderHeroSpecimen();
  renderCategoryBar();
  renderCatalog();
  initMotionAndScrollspy();
})();
