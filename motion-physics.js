/* ==========================================================================
   TOBIANDA Interactive Physics & Motion Engine (v36)
   - Damped harmonic spring solver (sleeps at rest for 0% idle CPU)
   - Kinetic spring-physics letters (proximity wave, flick ripple, click hop+spin+squash, idle beats)
   - Click-anywhere Hero starlight bursts & cursor-reactive stardust
   - Inertial Lenis-style smooth scroll + scroll-velocity card skew
   - Spring-physics magnetic buttons
   ========================================================================== */

(function () {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(pointer: fine)").matches;
  if (prefersReducedMotion) return;

  const clamp = (lo, hi, v) => Math.min(hi, Math.max(lo, v));

  /* ------------------------------------------------------------------------
     1. Damped Harmonic Spring Primitives
     ------------------------------------------------------------------------ */
  function createSpring(initial = 0) {
    return { x: initial, v: 0, target: initial };
  }

  function stepSpring(s, stiffness, damping, dt) {
    const force = -stiffness * (s.x - s.target) - damping * s.v;
    s.v += force * dt;
    s.x += s.v * dt;
  }

  function isSpringSettled(s, eps = 0.015) {
    return Math.abs(s.x - s.target) < eps && Math.abs(s.v) < eps;
  }

  /* ------------------------------------------------------------------------
     2. Kinetic Spring-Physics Typography (Hero + Key Section Headings)
     ------------------------------------------------------------------------ */
  function buildKineticGroup(container, options = {}) {
    if (!container || container.dataset.kineticInit === "1") return null;
    container.dataset.kineticInit = "1";

    const isHero = Boolean(options.isHero);
    const restWeight = options.restWeight || 800;
    const maxWeightGain = options.maxWeightGain || 100;
    const glyphs = [];

    // Wrap text nodes inside target elements into width-locked .phys-char > .phys-glyph
    function splitTextNode(textNode, inheritedSage) {
      const text = textNode.nodeValue || "";
      if (!text.trim()) return;
      const frag = document.createDocumentFragment();
      for (const ch of text) {
        if (ch === " ") {
          frag.appendChild(document.createTextNode(" "));
          continue;
        }
        const slot = document.createElement("span");
        slot.className = "phys-char";
        const inner = document.createElement("span");
        inner.className = "phys-glyph" + (inheritedSage ? " is-sage" : "");
        inner.textContent = ch;
        slot.appendChild(inner);
        frag.appendChild(slot);

        glyphs.push({
          slot,
          el: inner,
          lift: createSpring(0),
          lean: createSpring(0),
          pushX: createSpring(0),
          sx: createSpring(1),
          sy: createSpring(1),
          weight: createSpring(restWeight),
          hopY: 0,
          hopV: 0,
          spin: 0,
          spinV: 0,
          hopAt: 0,
          queuedV: 0,
          queuedSpin: 0,
          cx: 0,
          cy: 0,
          side: 0,
          dirty: false
        });
      }
      textNode.parentNode.replaceChild(frag, textNode);
    }

    let isEnteringHero = false;

    if (isHero) {
      isEnteringHero = true;
      const wordInners = container.querySelectorAll(".word-inner");
      wordInners.forEach((wi) => {
        const isSage = wi.classList.contains("is-sage");
        wi.classList.add("is-kinetic-ready");
        Array.from(wi.childNodes).forEach((node) => {
          if (node.nodeType === Node.TEXT_NODE) splitTextNode(node, isSage);
        });
      });

      // Immediate cinematic letter-by-letter spring drop entrance gated cleanly by html.hero-entered
      document.documentElement.classList.add("hero-boot");
      glyphs.forEach((g, idx) => {
        g.el.classList.add("is-entering");
        g.el.style.setProperty("--c-delay", `${160 + idx * 24}ms`);
        g.el.style.setProperty("--c-rot", `${idx % 2 === 0 ? -16 : 16}deg`);
      });

      const launchEntrance = () => {
        measure();
        requestAnimationFrame(() => {
          document.documentElement.classList.add("hero-entered");
          const nebulaStage = document.getElementById("heroNebulaStage");
          if (nebulaStage) nebulaStage.classList.add("is-ignited");
          if (window.__heroStarAPI && typeof window.__heroStarAPI.ignite === "function") {
            window.__heroStarAPI.ignite();
          }
          const releaseMs = 160 + glyphs.length * 24 + 800;
          window.setTimeout(() => {
            isEnteringHero = false;
            glyphs.forEach((g) => {
              g.el.classList.remove("is-entering");
              g.slot.classList.add("is-floating");
            });
            measure();
            wake();
          }, releaseMs);
        });
      };

      // Wait briefly for webfont readiness, run cinematic 00->100 studio intro curtain, then split & reveal Hero
      const runIntroCurtain = () => {
        const curtain = document.getElementById("introCurtain");
        const counterEl = document.getElementById("introCounter");
        const beamEl = document.getElementById("introBeamFill");
        if (!curtain || !counterEl || !beamEl) {
          launchEntrance();
          return;
        }

        const duration = 680;
        const startT = performance.now();

        function tickIntro(now) {
          const raw = Math.min(1, (now - startT) / duration);
          // Punchy studio easing: fast start, smooth settle to 100
          const eased = 1 - Math.pow(1 - raw, 3);
          const pct = Math.min(100, Math.round(eased * 100));
          counterEl.textContent = pct < 10 ? `0${pct}` : String(pct);
          beamEl.style.transform = `scaleX(${eased.toFixed(4)})`;

          if (raw < 1) {
            requestAnimationFrame(tickIntro);
          } else {
            curtain.classList.add("is-splitting");
            window.setTimeout(() => launchEntrance(), 110);
            window.setTimeout(() => curtain.classList.add("is-done"), 880);
          }
        }

        requestAnimationFrame(tickIntro);
      };

      if (document.fonts && document.fonts.ready) {
        let fired = false;
        const go = () => {
          if (fired) return;
          fired = true;
          runIntroCurtain();
        };
        document.fonts.ready.then(go);
        window.setTimeout(go, 240);
      } else {
        runIntroCurtain();
      }
    } else {
      const walker = document.createTreeWalker(container, NodeFilter.SHOW_TEXT);
      const textNodes = [];
      let n;
      while ((n = walker.nextNode())) {
        if (n.nodeValue && n.nodeValue.trim()) textNodes.push(n);
      }
      textNodes.forEach((tn) => {
        const isSage = Boolean(tn.parentElement && tn.parentElement.classList.contains("text-emerald"));
        splitTextNode(tn, isSage);
      });
    }

    if (!glyphs.length) return null;

    // Assign subtle zero-gravity floating drift parameters per letter
    glyphs.forEach((g, idx) => {
      const wave = Math.sin(idx * 1.15);
      const amp = isHero ? -(3.6 + (idx % 3) * 0.9) : -(2.1 + (idx % 3) * 0.45);
      const rot = isHero ? (wave * 1.05).toFixed(2) : (wave * 0.55).toFixed(2);
      const dur = (4.2 + (idx % 5) * 0.36).toFixed(2);
      const delay = (-idx * 0.24).toFixed(2);
      g.slot.style.setProperty("--float-y", `${amp.toFixed(1)}px`);
      g.slot.style.setProperty("--float-rot", `${rot}deg`);
      g.slot.style.setProperty("--float-dur", `${dur}s`);
      g.slot.style.setProperty("--float-delay", `${delay}s`);
      if (!isHero) {
        g.slot.classList.add("is-floating");
      }
    });

    let inView = true;
    let rafId = null;
    let lastTime = 0;
    let idleTimer = 0;
    let nextIdleAt = performance.now() + 4200 + Math.random() * 3200;

    function measure() {
      const hostRect = container.getBoundingClientRect();
      const span = Math.max(320, Math.round(hostRect.width));
      if (isHero) {
        container.style.setProperty("--shine-span", `${span}px`);
      }
      for (const g of glyphs) {
        const r = g.slot.getBoundingClientRect();
        g.cx = r.left + r.width * 0.5;
        g.cy = r.top + r.height * 0.5;
        if (isHero) {
          g.el.style.setProperty("--shine-x", `${(r.left - hostRect.left).toFixed(1)}px`);
        }
      }
    }

    function kickGlyph(g, vy, spinVel = 0, delayMs = 0) {
      if (delayMs > 0) {
        g.hopAt = performance.now() + delayMs;
        g.queuedV = vy;
        g.queuedSpin = spinVel;
      } else {
        g.hopV = Math.min(g.hopV, vy);
        g.spinV += spinVel;
        g.sx.x = 0.84;
        g.sy.x = 1.18;
      }
      wake();
    }

    function triggerWaveFromIndex(idx, baseVy = -460, withSpin = true) {
      for (let i = 0; i < glyphs.length; i++) {
        const dist = Math.abs(i - idx);
        if (dist > 6) continue;
        const falloff = Math.pow(0.74, dist);
        const vy = baseVy * falloff;
        const spin = i === idx && withSpin ? (Math.random() > 0.5 ? 640 : -640) : 0;
        kickGlyph(glyphs[i], vy, spin, dist * 34);
      }
    }

    function triggerIdleBeat(now) {
      if (!inView || document.hidden) return;
      if (Math.random() < 0.55) {
        // Gentle living wave across several letters
        const start = Math.floor(Math.random() * Math.max(1, glyphs.length - 5));
        for (let i = 0; i < Math.min(7, glyphs.length - start); i++) {
          const g = glyphs[start + i];
          kickGlyph(g, -230, 0, i * 48);
        }
      } else {
        // One playful little hop
        const idx = Math.floor(Math.random() * glyphs.length);
        kickGlyph(glyphs[idx], -320, Math.random() > 0.5 ? 360 : -360, 0);
      }
      nextIdleAt = now + 4800 + Math.random() * 3800;
    }

    // Pointer tracking
    let ptrX = -9999;
    let ptrY = -9999;
    let lastPtrX = -9999;
    let lastPtrY = -9999;
    let lastPtrT = 0;
    let ptrSpeed = 0;
    let ptrActive = false;

    function onPointerMove(e) {
      if (e.pointerType !== "mouse" || !inView) return;
      const now = performance.now();
      const dt = Math.max(8, now - lastPtrT);
      if (lastPtrX > -5000) {
        ptrSpeed = Math.hypot(e.clientX - lastPtrX, e.clientY - lastPtrY) / (dt / 1000);
      }
      lastPtrX = e.clientX;
      lastPtrY = e.clientY;
      lastPtrT = now;
      ptrX = e.clientX;
      ptrY = e.clientY;
      ptrActive = true;
      nextIdleAt = now + 5200;
      measure();

      // Fast flick through letters kicks a ripple wave
      if (ptrSpeed > 920) {
        for (let i = 0; i < glyphs.length; i++) {
          const g = glyphs[i];
          const dx = ptrX - g.cx;
          const dy = ptrY - g.cy;
          if (Math.abs(dx) < 34 && Math.abs(dy) < 42) {
            const side = dx >= 0 ? 1 : -1;
            if (g.side !== 0 && g.side !== side) {
              triggerWaveFromIndex(i, -340, false);
            }
            g.side = side;
          }
        }
      }
      wake();
    }

    function onPointerLeave() {
      ptrActive = false;
      ptrX = -9999;
      ptrY = -9999;
      wake();
    }

    function onPointerDown(e) {
      const targetGlyph = e.target.closest(".phys-glyph");
      if (!targetGlyph) return;
      const idx = glyphs.findIndex((g) => g.el === targetGlyph);
      if (idx === -1) return;
      e.stopPropagation();
      triggerWaveFromIndex(idx, -520, true);
      if (window.__heroStarAPI) {
        window.__heroStarAPI.burst(e.clientX, e.clientY, 12);
      }
    }

    container.addEventListener("pointerdown", onPointerDown);
    if (finePointer) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.addEventListener("pointerleave", onPointerLeave);
    }

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0].isIntersecting;
        if (inView) {
          measure();
          wake();
        }
      },
      { threshold: 0.05 }
    );
    io.observe(container);

    function step(now) {
      rafId = null;
      if (isEnteringHero) return;
      const dt = Math.min(0.032, Math.max(0.004, (now - (lastTime || now)) / 1000));
      lastTime = now;

      if (inView && now >= nextIdleAt) {
        triggerIdleBeat(now);
      }

      let anyMoving = false;
      const reach = isHero ? 128 : 96;

      for (const g of glyphs) {
        // Queued wave hops
        if (g.hopAt > 0 && now >= g.hopAt) {
          g.hopAt = 0;
          g.hopV = Math.min(g.hopV, g.queuedV);
          g.spinV += g.queuedSpin;
          g.sx.x = 0.86;
          g.sy.x = 1.16;
        }
        if (g.hopAt > 0) anyMoving = true;

        // Proximity spring targets
        let targetLift = 0;
        let targetLean = 0;
        let targetPushX = 0;
        let targetWeight = restWeight;

        if (ptrActive && inView) {
          const dx = g.cx - ptrX;
          const dy = g.cy - ptrY;
          const dist = Math.hypot(dx, dy);
          if (dist < reach) {
            const p = 1 - dist / reach;
            const ease = p * p * (3 - 2 * p);
            targetLift = -ease * (isHero ? 14 : 9);
            targetLean = clamp(-14, 14, (dx / reach) * ease * 20);
            targetPushX = clamp(-8, 8, (dx / reach) * ease * 9);
            targetWeight = restWeight + ease * maxWeightGain;
          }
        }

        g.lift.target = targetLift;
        g.lean.target = targetLean;
        g.pushX.target = targetPushX;
        g.weight.target = targetWeight;
        g.sx.target = 1;
        g.sy.target = 1;

        stepSpring(g.lift, 220, 14, dt);
        stepSpring(g.lean, 165, 10, dt);
        stepSpring(g.pushX, 180, 14, dt);
        stepSpring(g.sx, 400, 16, dt);
        stepSpring(g.sy, 400, 16, dt);
        stepSpring(g.weight, 140, 22, dt);

        // Gravity hop & squash-and-stretch landing
        if (g.hopY < 0 || g.hopV !== 0) {
          g.hopV += 2150 * dt;
          g.hopY += g.hopV * dt;
          if (g.hopY >= 0) {
            g.hopY = 0;
            if (Math.abs(g.hopV) > 130) {
              const impact = clamp(0, 0.28, Math.abs(g.hopV) / 1700);
              g.sx.x = 1 + impact;
              g.sy.x = 1 - impact * 0.85;
              g.hopV = -g.hopV * 0.34;
            } else {
              g.hopV = 0;
            }
          }
        }

        // Spin decay
        if (Math.abs(g.spin) > 0.2 || Math.abs(g.spinV) > 0.5) {
          g.spin += g.spinV * dt;
          g.spinV *= Math.pow(0.06, dt);
          if (Math.abs(g.spinV) < 18) {
            const nearest = Math.round(g.spin / 360) * 360;
            g.spin += (nearest - g.spin) * Math.min(1, dt * 14);
            if (Math.abs(nearest - g.spin) < 0.6) {
              g.spin = 0;
              g.spinV = 0;
            }
          }
        }

        const moving =
          !isSpringSettled(g.lift) ||
          !isSpringSettled(g.lean) ||
          !isSpringSettled(g.pushX) ||
          !isSpringSettled(g.sx, 0.004) ||
          !isSpringSettled(g.sy, 0.004) ||
          g.hopY < 0 ||
          g.hopV !== 0 ||
          Math.abs(g.spin) > 0.2;

        if (moving || g.dirty) {
          const tx = g.pushX.x;
          const ty = g.lift.x + g.hopY;
          const rot = g.lean.x + g.spin;
          g.el.style.transform = `translate3d(${tx.toFixed(2)}px, ${ty.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${g.sx.x.toFixed(3)}, ${g.sy.x.toFixed(3)})`;
          g.el.style.fontVariationSettings = `"wght" ${Math.round(g.weight.x)}`;
          g.dirty = moving;
        }

        if (moving) anyMoving = true;
      }

      if (anyMoving || (inView && ptrActive)) {
        rafId = requestAnimationFrame(step);
      }
    }

    function wake() {
      if (!rafId) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(step);
      }
    }

    // Periodic idle wake check
    idleTimer = window.setInterval(() => {
      if (inView && !rafId && performance.now() >= nextIdleAt) {
        wake();
      }
    }, 1200);

    window.addEventListener("resize", measure, { passive: true });
    window.addEventListener("scroll", measure, { passive: true });
    measure();
    wake();

    return {
      measure,
      destroy() {
        clearInterval(idleTimer);
        io.disconnect();
      }
    };
  }

  function initKineticTypography() {
    const heroH1 = document.querySelector(".hero-headline");
    if (heroH1) {
      buildKineticGroup(heroH1, { isHero: true, restWeight: 800, maxWeightGain: 100 });
    }

    // Also make key section headings playfully interactive!
    const aboutH2 = document.querySelector(".about-heading");
    if (aboutH2) buildKineticGroup(aboutH2, { isHero: false, restWeight: 800, maxWeightGain: 90 });

    const contactH2 = document.querySelector(".contact-big-title");
    if (contactH2) buildKineticGroup(contactH2, { isHero: false, restWeight: 800, maxWeightGain: 90 });
  }

  /* ------------------------------------------------------------------------
     3. Click-Anywhere Hero Starlight Burst & Cursor Stardust
     ------------------------------------------------------------------------ */
  function initHeroSpacePlay() {
    const hero = document.getElementById("heroSection");
    if (!hero) return;
    const CONTROLS = "a, button, input, .phys-glyph, .nav-pill-shell";

    let lastX = 0;
    let lastY = 0;
    let lastT = 0;

    if (finePointer) {
      hero.addEventListener(
        "pointermove",
        (e) => {
          if (e.pointerType !== "mouse" || !window.__heroStarAPI) return;
          const now = performance.now();
          const dt = Math.max(8, now - lastT);
          const vx = (e.clientX - lastX) / (dt / 1000);
          const vy = (e.clientY - lastY) / (dt / 1000);
          lastX = e.clientX;
          lastY = e.clientY;
          lastT = now;
          window.__heroStarAPI.stir(e.clientX, e.clientY, vx, vy);
        },
        { passive: true }
      );
    }

    hero.addEventListener("pointerdown", (e) => {
      if (e.button > 0) return;
      if (e.target.closest(CONTROLS)) return;
      if (window.__heroStarAPI) {
        window.__heroStarAPI.burst(e.clientX, e.clientY, 22);
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Inertial Smooth Scroll (Lenis-style) + Scroll-Velocity Card Skew
     ------------------------------------------------------------------------ */
  function initInertialScroll() {
    const skewSpring = createSpring(0);
    let lastScrollY = window.scrollY || 0;
    let skewRaf = null;
    let lastSkewT = 0;

    function updateSkewLoop(now) {
      skewRaf = null;
      const dt = Math.min(0.032, Math.max(0.005, (now - (lastSkewT || now)) / 1000));
      lastSkewT = now;

      const curY = window.scrollY || 0;
      const vel = (curY - lastScrollY) / Math.max(0.008, dt);
      lastScrollY = curY;

      skewSpring.target = clamp(-2.1, 2.1, vel * 0.00055);
      stepSpring(skewSpring, 190, 20, dt);

      document.documentElement.style.setProperty("--scroll-skew", `${skewSpring.x.toFixed(3)}deg`);

      if (!isSpringSettled(skewSpring, 0.01) || Math.abs(vel) > 8) {
        skewRaf = requestAnimationFrame(updateSkewLoop);
      } else {
        document.documentElement.style.setProperty("--scroll-skew", "0deg");
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!skewRaf) {
          lastSkewT = performance.now();
          skewRaf = requestAnimationFrame(updateSkewLoop);
        }
      },
      { passive: true }
    );

    // Desktop wheel inertial momentum smoothing
    if (!finePointer) return;
    let targetY = window.scrollY || 0;
    let currentY = targetY;
    let wheelRaf = null;

    function isOverlayOpen() {
      const drawer = document.getElementById("specimenDrawer");
      const cmd = document.getElementById("cmdBackdrop");
      const lb = document.getElementById("lightbox");
      return (drawer && !drawer.hidden) || (cmd && !cmd.hidden) || (lb && !lb.hidden);
    }

    function stepWheel() {
      wheelRaf = null;
      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
      targetY = clamp(0, maxScroll, targetY);
      const diff = targetY - currentY;
      currentY += diff * 0.135;

      if (Math.abs(diff) < 0.45) {
        currentY = targetY;
        window.scrollTo({ top: currentY, behavior: "instant" });
        return;
      }
      window.scrollTo({ top: currentY, behavior: "instant" });
      wheelRaf = requestAnimationFrame(stepWheel);
    }

    window.addEventListener(
      "wheel",
      (e) => {
        if (e.ctrlKey || isOverlayOpen()) return;
        // Let horizontally scrollable containers handle horizontal wheel
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
        e.preventDefault();
        if (!wheelRaf) {
          currentY = window.scrollY || 0;
          targetY = currentY;
        }
        const delta = e.deltaMode === 1 ? e.deltaY * 32 : e.deltaY;
        targetY += delta * 0.92;
        if (!wheelRaf) wheelRaf = requestAnimationFrame(stepWheel);
      },
      { passive: false }
    );

    // Keep target synced when user clicks anchor links, drags scrollbar, or switches category
    window.addEventListener(
      "scroll",
      () => {
        if (!wheelRaf) {
          currentY = window.scrollY || 0;
          targetY = currentY;
        }
      },
      { passive: true }
    );
  }

  /* ------------------------------------------------------------------------
     5. Spring-Physics Magnetic Buttons & Icons
     ------------------------------------------------------------------------ */
  function initSpringMagnetic() {
    if (!finePointer) return;
    const els = document.querySelectorAll(".magnetic-btn, .nav-cta-btn, .social-circle");
    els.forEach((el) => {
      const sx = createSpring(0);
      const sy = createSpring(0);
      let raf = null;
      let lastT = 0;

      function tick(now) {
        raf = null;
        const dt = Math.min(0.032, Math.max(0.005, (now - (lastT || now)) / 1000));
        lastT = now;
        stepSpring(sx, 240, 14, dt);
        stepSpring(sy, 240, 14, dt);
        el.style.transform = `translate3d(${sx.x.toFixed(2)}px, ${sy.x.toFixed(2)}px, 0)`;
        if (!isSpringSettled(sx, 0.08) || !isSpringSettled(sy, 0.08)) {
          raf = requestAnimationFrame(tick);
        } else if (sx.target === 0 && sy.target === 0) {
          el.style.transform = "";
        }
      }

      el.addEventListener("pointermove", (e) => {
        if (e.pointerType !== "mouse") return;
        const rect = el.getBoundingClientRect();
        sx.target = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
        sy.target = ((e.clientY - rect.top) / rect.height - 0.5) * 11;
        if (!raf) {
          lastT = performance.now();
          raf = requestAnimationFrame(tick);
        }
      });

      el.addEventListener("pointerleave", () => {
        sx.target = 0;
        sy.target = 0;
        if (!raf) {
          lastT = performance.now();
          raf = requestAnimationFrame(tick);
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Boot
     ------------------------------------------------------------------------ */
  initKineticTypography();
  initHeroSpacePlay();
  initInertialScroll();
  initSpringMagnetic();
})();
