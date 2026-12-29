/**
 * ============================================================================
 * PORTFOLIO FRONTEND LOGIC — INTERACTIONS, ANIMATIONS & RENDERING
 * ============================================================================
 */
(function (window, document) {
  "use strict";

  const cfg = window.PORTFOLIO_CONFIG;
  const api = window.PortfolioAPI;

  const $ = (sel, parent = document) => parent.querySelector(sel);
  const $$ = (sel, parent = document) => Array.from(parent.querySelectorAll(sel));

  function showToast(msg) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(el._timer);
    el._timer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  /* ------------------------------------------------------------------------
     1. THEME TOGGLE WITH CIRCULAR REVEAL WIPE (Matches Reference Video)
     ------------------------------------------------------------------------ */
  function initTheme() {
    const saved = localStorage.getItem("raehan_theme") || "dark";
    applyThemeAttr(saved);

    const btn = $("#themeToggle");
    if (!btn) return;

    btn.addEventListener("click", (e) => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";

      const rect = btn.getBoundingClientRect();
      const x = e.clientX || rect.left + rect.width / 2;
      const y = e.clientY || rect.top + rect.height / 2;
      const endRadius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y)
      );

      if (!document.startViewTransition) {
        applyThemeAttr(next);
        localStorage.setItem("raehan_theme", next);
        return;
      }

      const transition = document.startViewTransition(() => {
        applyThemeAttr(next);
        localStorage.setItem("raehan_theme", next);
      });

      transition.ready.then(() => {
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${endRadius}px at ${x}px ${y}px)`
            ]
          },
          {
            duration: 620,
            easing: "cubic-bezier(0.22, 1, 0.36, 1)",
            pseudoElement: "::view-transition-new(root)"
          }
        );
      });
    });
  }

  function applyThemeAttr(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    const icon = $("#themeIcon");
    if (icon) icon.textContent = theme === "dark" ? "☀" : "☾";
  }

  /* ------------------------------------------------------------------------
     2. MOBILE MENU & SMOOTH ACTIVE NAV
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const btn = $("#mobileMenuBtn");
    const links = $("#navLinks");
    if (btn && links) {
      btn.addEventListener("click", () => links.classList.toggle("mobile-open"));
      $$("a", links).forEach((a) =>
        a.addEventListener("click", () => links.classList.remove("mobile-open"))
      );
    }

    const yearEl = $("#footerYear");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     3. HERO PORTRAIT & MARQUEE
     ------------------------------------------------------------------------ */
  function initHero() {
    const marqueeTrack = $("#heroMarqueeTrack");
    if (marqueeTrack && cfg.profile?.marqueeText) {
      marqueeTrack.innerHTML = `
        <span class="hero-marquee-text">${cfg.profile.marqueeText}</span>
        <span class="hero-marquee-text">${cfg.profile.marqueeText}</span>
      `;
    }

    const frame = $("#heroPortraitFrame");
    if (!frame) return;

    const gdriveHero = api.toDriveImageUrl(cfg.GDRIVE_LINKS?.portraitHero || "", 1200);
    const src = gdriveHero || "assets/portrait.png";

    const img = new Image();
    img.alt = cfg.profile?.fullName || "Raehan Hartono";
    img.onload = () => {
      frame.innerHTML = "";
      frame.appendChild(img);
    };
    img.onerror = () => {
      frame.innerHTML = `
        <div class="hero-portrait-placeholder">
          <div class="hero-avatar-ring">RH</div>
          <div style="font-weight:700; font-size:1.15rem;">MOHAMAD RAEHAN V. H.</div>
          <div style="font-family:var(--font-mono); font-size:0.72rem; color:var(--text-muted);">
            S1 Teknik Industri · IPK 3.59<br/>
            PT Indah Kiat Pulp &amp; Paper Tbk (Intern)
          </div>
          <div style="font-size:0.72rem; color:var(--text-subtle); margin-top:6px;">
            Tip: Tambah <code>assets/portrait.png</code> atau isi <code>GDRIVE_LINKS.portraitHero</code> di <code>js/config.js</code>
          </div>
        </div>
      `;
    };
    img.src = src;
  }

  /* ------------------------------------------------------------------------
     4. SELECTED WORK — FANNED 3D CAROUSEL
     ------------------------------------------------------------------------ */
  function createMockupHTML(item) {
    const imgUrl = api.toDriveImageUrl(item.imageUrl || "", 1200);
    if (imgUrl) {
      return `<img src="${imgUrl}" alt="${item.title}" style="width:100%; height:100%; object-fit:cover;" />`;
    }

    const metrics = item.metrics || ["KPI Tracked", "SAP / MLS", "Verified"];
    const heights =
      item.mockupType === "warehouse"
        ? [52, 74, 65, 92, 81, 96, 70]
        : item.mockupType === "pkm"
        ? [40, 58, 72, 68, 84, 90, 95]
        : item.mockupType === "quality"
        ? [88, 62, 78, 54, 71, 86, 91]
        : [60, 76, 84, 72, 95, 82, 89];

    return `
      <div class="mockup-canvas">
        <div class="mockup-topbar">
          <div class="mockup-dots"><span></span><span></span><span></span></div>
          <span class="mockup-pill">${(item.tags && item.tags[0]) || "INDUSTRIAL ENG"}</span>
        </div>
        <div>
          <div style="font-family:var(--font-mono); font-size:0.68rem; color:var(--text-subtle); margin-bottom:4px;">
            ${item.subtitle}
          </div>
          <div style="font-weight:700; font-size:1.05rem; letter-spacing:-0.01em;">
            ${item.title}
          </div>
        </div>
        <div class="mockup-kpi-grid">
          ${metrics
            .slice(0, 3)
            .map(
              (m, idx) => `
            <div class="mockup-kpi">
              <strong>0${idx + 1}</strong>
              <span>${m}</span>
            </div>`
            )
            .join("")}
        </div>
        <div class="mockup-bars">
          ${heights.map((h) => `<div class="mockup-bar" style="height:${h}%"></div>`).join("")}
        </div>
      </div>
    `;
  }

  function initGallery() {
    const stage = $("#galleryStage");
    const dotsWrap = $("#galleryDots");
    const titleEl = $("#galleryActiveTitle");
    const descEl = $("#galleryActiveDesc");
    const viewBtn = $("#galleryViewBtn");
    if (!stage || !cfg.selectedWork?.length) return;

    const items = cfg.selectedWork;
    let activeIdx = 0;

    const cards = items.map((item, idx) => {
      const card = document.createElement("div");
      card.className = "gallery-card";
      card.innerHTML = createMockupHTML(item);
      card.addEventListener("click", () => {
        if (idx === activeIdx) {
          openProjectModal(item);
        } else {
          activeIdx = idx;
          updateGallery();
        }
      });
      stage.appendChild(card);
      return card;
    });

    if (dotsWrap) {
      dotsWrap.innerHTML = items
        .map((_, idx) => `<button type="button" class="gallery-dot" data-idx="${idx}" aria-label="Slide ${idx + 1}"></button>`)
        .join("");
      $$(".gallery-dot", dotsWrap).forEach((dot) => {
        dot.addEventListener("click", () => {
          activeIdx = Number(dot.dataset.idx);
          updateGallery();
        });
      });
    }

    function updateGallery() {
      const total = items.length;
      const prevIdx = (activeIdx - 1 + total) % total;
      const nextIdx = (activeIdx + 1) % total;

      cards.forEach((card, i) => {
        if (i === activeIdx) card.setAttribute("data-pos", "center");
        else if (i === prevIdx) card.setAttribute("data-pos", "left");
        else if (i === nextIdx) card.setAttribute("data-pos", "right");
        else card.setAttribute("data-pos", "hidden");
      });

      if (dotsWrap) {
        $$(".gallery-dot", dotsWrap).forEach((d, i) =>
          d.classList.toggle("active", i === activeIdx)
        );
      }

      const activeItem = items[activeIdx];
      if (titleEl) titleEl.textContent = activeItem.title;
      if (descEl) descEl.textContent = activeItem.description;
    }

    $("#galleryPrev")?.addEventListener("click", () => {
      activeIdx = (activeIdx - 1 + items.length) % items.length;
      updateGallery();
    });

    $("#galleryNext")?.addEventListener("click", () => {
      activeIdx = (activeIdx + 1) % items.length;
      updateGallery();
    });

    viewBtn?.addEventListener("click", () => openProjectModal(items[activeIdx]));

    updateGallery();
  }

  /* ------------------------------------------------------------------------
     5. PROJECT DETAIL MODAL
     ------------------------------------------------------------------------ */
  function openProjectModal(item) {
    const backdrop = $("#projectModal");
    if (!backdrop) return;
    $("#modalSubtitle").textContent = item.subtitle || "INDUSTRIAL PROJECT";
    $("#modalTitle").textContent = item.title;
    $("#modalDesc").textContent = item.description;
    $("#modalTags").innerHTML = (item.tags || [])
      .map((t) => `<span class="tag-pill">${t}</span>`)
      .join("");

    const driveBtn = $("#modalDriveBtn");
    const link = api.resolveDriveLinkByKey(item.driveUrlKey) || api.resolveDriveLinkByKey("resumePdf");
    if (link) {
      driveBtn.href = link;
      driveBtn.style.display = "inline-flex";
    } else {
      driveBtn.href = "#contact";
      driveBtn.removeAttribute("target");
      driveBtn.textContent = "Minta Lampiran via Kontak →";
    }

    backdrop.classList.add("open");
  }

  function initModal() {
    const backdrop = $("#projectModal");
    if (!backdrop) return;
    const close = () => backdrop.classList.remove("open");
    $("#closeModalBtn")?.addEventListener("click", close);
    $("#closeModalFooterBtn")?.addEventListener("click", close);
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) close();
    });
  }

  /* ------------------------------------------------------------------------
     6. WHAT I CAN DO — TOOL GRID + CAPABILITY CARDS
     ------------------------------------------------------------------------ */
  function initCapabilities() {
    const grid = $("#toolGrid");
    const activeLabel = $("#toolActiveLabel");
    if (grid && cfg.toolGrid) {
      grid.innerHTML = cfg.toolGrid
        .map(
          (t) => `
          <div class="tool-tile" data-name="${t.name}" data-cat="${t.category}">
            <span class="tool-abbr" style="color:${t.color}">${t.abbr}</span>
            <span class="tool-sub">${t.name}</span>
          </div>`
        )
        .join("");

      $$(".tool-tile", grid).forEach((tile) => {
        tile.addEventListener("mouseenter", () => {
          if (activeLabel) {
            activeLabel.textContent = `${tile.dataset.name} — ${tile.dataset.cat}`;
          }
        });
      });
    }

    const capWrap = $("#capabilityCards");
    if (capWrap && cfg.capabilities) {
      capWrap.innerHTML = cfg.capabilities
        .map(
          (c) => `
          <article class="cap-card">
            <div>
              <div class="cap-card-top">
                <span class="cap-num">${c.number}</span>
                <span class="cap-role">${c.title}</span>
              </div>
              <p class="cap-desc">${c.description}</p>
            </div>
            <div class="tag-cloud">
              ${c.tags.map((tag) => `<span class="tag-pill">${tag}</span>`).join("")}
            </div>
          </article>`
        )
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     7. ABOUT ME — TYPEWRITER, PROFILE CARD, CURRENTLY & TRAIT STACK
     ------------------------------------------------------------------------ */
  function initAbout() {
    const twEl = $("#typewriterText");
    const phrases = cfg.profile?.typewriterPhrases || ["Industrial Engineer."];
    if (twEl) {
      let pIdx = 0;
      let cIdx = 0;
      let deleting = false;

      function tick() {
        const current = phrases[pIdx];
        if (!deleting) {
          cIdx++;
          twEl.textContent = current.slice(0, cIdx);
          if (cIdx === current.length) {
            deleting = true;
            return setTimeout(tick, 1800);
          }
          return setTimeout(tick, 55);
        } else {
          cIdx--;
          twEl.textContent = current.slice(0, cIdx);
          if (cIdx === 0) {
            deleting = false;
            pIdx = (pIdx + 1) % phrases.length;
            return setTimeout(tick, 320);
          }
          return setTimeout(tick, 30);
        }
      }
      tick();
    }

    // About Photo
    const aboutPhoto = $("#aboutPhoto");
    if (aboutPhoto) {
      const gdriveAbout = api.toDriveImageUrl(
        cfg.GDRIVE_LINKS?.portraitAbout || cfg.GDRIVE_LINKS?.portraitHero || "",
        800
      );
      const src = gdriveAbout || "assets/portrait.png";
      const img = new Image();
      img.alt = cfg.profile?.fullName || "Raehan";
      img.onload = () => {
        aboutPhoto.innerHTML = "";
        aboutPhoto.appendChild(img);
      };
      img.onerror = () => {
        aboutPhoto.innerHTML = `<div style="text-align:center; padding:16px;"><div style="font-size:2.4rem; font-weight:800;">RH</div><small style="color:var(--text-subtle); font-family:var(--font-mono);">MERCUBUANA · IE</small></div>`;
      };
      img.src = src;
    }

    if ($("#aboutFullName")) $("#aboutFullName").textContent = cfg.profile.fullName;
    if ($("#aboutBio")) $("#aboutBio").textContent = cfg.profile.bio;

    const statsEl = $("#aboutStats");
    if (statsEl && cfg.profile?.stats) {
      statsEl.innerHTML = cfg.profile.stats
        .map(
          (s) => `
          <div class="stat-item">
            <span>${s.label}</span>
            <strong>${s.value}</strong>
          </div>`
        )
        .join("");
    }

    const resumeUrl = api.resolveDriveLinkByKey("resumePdf");
    const aboutResumeLink = $("#aboutResumeLink");
    const contactResumeBtn = $("#contactResumeBtn");
    [aboutResumeLink, contactResumeBtn].forEach((el) => {
      if (!el) return;
      if (resumeUrl) {
        el.href = resumeUrl;
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.addEventListener("click", (e) => {
          e.preventDefault();
          showToast("Tambahkan link GDrive CV Anda di js/config.js (GDRIVE_LINKS.resumePdf)");
        });
      }
    });

    // Bento row: 3 Currently + 1 Interactive Trait Stack
    const bento = $("#aboutBentoRow");
    if (bento && cfg.profile) {
      const currentlyCards = cfg.profile.currently
        .map(
          (c) => `
          <div class="currently-card">
            <span class="currently-eyebrow">CURRENTLY</span>
            <div class="currently-title">${c.label}</div>
            <div class="currently-sub">${c.value}</div>
          </div>`
        )
        .join("");

      const traits = cfg.profile.traits || [{ title: "Problem Solver", subtitle: "" }];
      let traitIdx = 0;

      bento.innerHTML = `
        ${currentlyCards}
        <div class="trait-stack-wrap">
          <div class="trait-bg-card"></div>
          <div class="trait-card" id="traitCard" title="Klik untuk ganti trait">
            <span class="currently-eyebrow">TRAIT · CLICK CARD</span>
            <div>
              <strong id="traitTitle">${traits[0].title}</strong>
              <small id="traitSubtitle">${traits[0].subtitle}</small>
            </div>
          </div>
        </div>
      `;

      const traitCard = $("#traitCard");
      traitCard?.addEventListener("click", () => {
        traitIdx = (traitIdx + 1) % traits.length;
        $("#traitTitle").textContent = traits[traitIdx].title;
        $("#traitSubtitle").textContent = traits[traitIdx].subtitle;
      });
    }
  }

  /* ------------------------------------------------------------------------
     8. AWARDS & ACHIEVEMENTS
     ------------------------------------------------------------------------ */
  function initAwards() {
    const mosaic = $("#awardsMosaic");
    if (mosaic && cfg.awardGalleryPhotos) {
      mosaic.innerHTML = cfg.awardGalleryPhotos
        .map((p) => {
          const imgUrl = api.toDriveImageUrl(p.imageUrl || "", 800);
          return `
            <div class="mosaic-tile" style="border-top: 2px solid ${p.accent || "var(--accent)"};">
              ${imgUrl ? `<img src="${imgUrl}" alt="${p.caption}" /><div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(13,16,23,0.18) 0%,rgba(13,16,23,0.82) 100%);z-index:1;"></div>` : ""}
              <span class="mosaic-badge">${p.badge}</span>
              <span class="mosaic-caption" ${imgUrl ? 'style="color:#fff;"' : ""}>${p.caption}</span>
            </div>`;
        })
        .join("");
    }

    const list = $("#awardsList");
    if (list && cfg.awards) {
      list.innerHTML = cfg.awards
        .map((a) => {
          const url = api.resolveDriveLinkByKey(a.driveUrlKey);
          const tag = url ? "a" : "div";
          const attrs = url
            ? `href="${url}" target="_blank" rel="noopener noreferrer"`
            : `onclick="window.dispatchEvent(new CustomEvent('portfolio:toast',{detail:'Isi link GDrive sertifikat di js/config.js'}))" style="cursor:pointer"`;
          return `
            <${tag} class="award-row" ${attrs}>
              <div>
                <h4>${a.title}</h4>
                <p>${a.meta}</p>
              </div>
              <span>↗</span>
            </${tag}>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     9. EXPERIENCE & ORGANIZATIONS (Alternating Slideshows)
     ------------------------------------------------------------------------ */
  function initExperiences() {
    const wrap = $("#experienceList");
    if (!wrap || !cfg.experiences) return;

    wrap.innerHTML = cfg.experiences
      .map((exp, idx) => {
        const reversed = idx % 2 === 1 ? "reversed" : "";
        const linksHtml = (exp.links || [])
          .map((l) => {
            const url = api.resolveDriveLinkByKey(l.driveUrlKey);
            return `<a class="exp-link" href="${url || "#contact"}" ${url ? 'target="_blank" rel="noopener noreferrer"' : ""}>${l.label} ↗</a>`;
          })
          .join("");

        const slidesHtml = (exp.slides || [])
          .map((s, sIdx) => {
            const imgUrl = api.toDriveImageUrl(s.imageUrl || "", 1000);
            return `
              <div class="slide-item ${sIdx === 0 ? "active" : ""}">
                ${imgUrl ? `<img src="${imgUrl}" alt="${s.title}" />` : ""}
                <span class="mockup-pill" style="align-self:flex-start; position:relative; z-index:2;">${s.tag}</span>
                <div style="position:relative; z-index:2; background:var(--surface-glass); backdrop-filter:blur(8px); padding:14px; border-radius:12px; border:1px solid var(--border);">
                  <strong style="display:block; font-size:1rem;">${s.title}</strong>
                  <span style="font-size:0.82rem; color:var(--text-muted);">${s.detail}</span>
                </div>
              </div>`;
          })
          .join("");

        const dotsHtml = (exp.slides || [])
          .map((_, sIdx) => `<button type="button" class="slide-dot ${sIdx === 0 ? "active" : ""}" data-slide="${sIdx}" aria-label="Slide ${sIdx + 1}"></button>`)
          .join("");

        return `
          <article class="exp-row ${reversed}">
            <div class="exp-text">
              <div class="exp-header">
                <h3>${exp.title}</h3>
                <span class="exp-date">${exp.date}</span>
              </div>
              <div class="exp-org">${exp.org}</div>
              <p class="exp-desc">${exp.description}</p>
              <div class="exp-links">${linksHtml}</div>
            </div>
            <div class="exp-media">
              <div class="slide-box" data-exp="${idx}">
                ${slidesHtml}
                <div class="slide-controls">${dotsHtml}</div>
              </div>
            </div>
          </article>`;
      })
      .join("");

    $$(".slide-box", wrap).forEach((box) => {
      const slides = $$(".slide-item", box);
      const dots = $$(".slide-dot", box);
      let current = 0;

      function goTo(n) {
        current = n;
        slides.forEach((s, i) => s.classList.toggle("active", i === n));
        dots.forEach((d, i) => d.classList.toggle("active", i === n));
      }

      dots.forEach((dot) => {
        dot.addEventListener("click", () => goTo(Number(dot.dataset.slide)));
      });

      if (slides.length > 1) {
        setInterval(() => goTo((current + 1) % slides.length), 5000);
      }
    });
  }

  /* ------------------------------------------------------------------------
     10. CONTACT SECTION, DRAWER & COFFEE API
     ------------------------------------------------------------------------ */
  function initContactAndApi() {
    if ($("#contactEmailText")) $("#contactEmailText").textContent = cfg.profile.email;
    if ($("#emailCard")) $("#emailCard").href = `mailto:${cfg.profile.email}`;
    if ($("#contactLinkedinText")) $("#contactLinkedinText").textContent = cfg.profile.linkedinDisplay;
    if ($("#linkedinCard")) $("#linkedinCard").href = cfg.profile.linkedinUrl;
    if ($("#contactPhoneText")) $("#contactPhoneText").textContent = cfg.profile.phoneDisplay;
    if ($("#phoneCard")) $("#phoneCard").href = cfg.profile.whatsappUrl;

    const drawer = $("#messageDrawer");
    const openBtn = $("#openMessageBtn");
    const minBtn = $("#minimizeDrawerBtn");
    const closeBtn = $("#closeDrawerBtn");

    openBtn?.addEventListener("click", () => {
      drawer?.classList.add("open");
      drawer?.classList.remove("minimized");
    });

    minBtn?.addEventListener("click", () => {
      drawer?.classList.toggle("minimized");
    });

    closeBtn?.addEventListener("click", () => {
      drawer?.classList.remove("open");
    });

    const form = $("#contactForm");
    const statusEl = $("#formStatus");
    const submitBtn = $("#sendMsgSubmit");

    form?.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (!submitBtn || !statusEl) return;

      const payload = {
        name: $("#msgName").value.trim(),
        email: $("#msgEmail").value.trim(),
        message: $("#msgBody").value.trim()
      };

      submitBtn.disabled = true;
      submitBtn.textContent = "SENDING...";
      statusEl.textContent = "";

      try {
        const res = await api.sendContactMessage(payload);
        statusEl.style.color = "#22c55e";
        statusEl.textContent = res.message;
        form.reset();
        showToast("Pesan berhasil dikirim!");
      } catch (err) {
        statusEl.style.color = "#ef4444";
        statusEl.textContent = `Gagal: ${err.message}`;
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "SEND MESSAGE →";
      }
    });

    // Coffee / Appreciation Pill + Init Data
    const coffeeBtn = $("#coffeePill");
    const coffeeCountEl = $("#coffeeCount");
    const footerStatus = $("#apiStatusFooter");

    api.fetchInitData().then((data) => {
      if (coffeeCountEl && typeof data.coffeeCount === "number") {
        coffeeCountEl.textContent = String(data.coffeeCount);
      }
      if (data.drive && data.drive.cv && data.drive.cv[0] && data.drive.cv[0].viewUrl) {
        const cvUrl = data.drive.cv[0].viewUrl;
        if ($("#aboutResumeLink")) $("#aboutResumeLink").href = cvUrl;
        if ($("#contactResumeBtn")) $("#contactResumeBtn").href = cvUrl;
      }
      if (footerStatus) {
        footerStatus.textContent =
          data.mode === "apps-script"
            ? "API: Google Apps Script + Drive Connected"
            : "API: Local Drive IDs Active (Paste Apps Script URL in config.js)";
      }
    });

    coffeeBtn?.addEventListener("click", async () => {
      const res = await api.incrementCoffee();
      if (coffeeCountEl) coffeeCountEl.textContent = String(res.coffeeCount);
      showToast("Terima kasih atas apresiasinya! ☕");
    });
  }

  /* ------------------------------------------------------------------------
     11. ARCHIVE PAGE (/work) RENDERER
     ------------------------------------------------------------------------ */
  function initArchivePage() {
    const techWrap = $("#archiveTechnicalList");
    if (techWrap && cfg.archiveTechnical) {
      techWrap.innerHTML = cfg.archiveTechnical
        .map((item) => {
          const link = api.resolveDriveLinkByKey(item.driveUrlKey) || "index.html#contact";
          const isExt = link.startsWith("http");
          return `
            <article class="archive-row">
              <div class="archive-num">${item.num}</div>
              <div>
                <h3 class="archive-title">${item.title}</h3>
                <div class="archive-stack">${item.stack}</div>
                <p class="archive-desc">${item.description}</p>
                <div class="tag-cloud">
                  ${item.tools.map((t) => `<span class="tag-pill">${t}</span>`).join("")}
                </div>
              </div>
              <a href="${link}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ""} class="theme-btn" aria-label="Buka ${item.title}">↗</a>
            </article>`;
        })
        .join("");
    }

    const digWrap = $("#archiveDigitalGrid");
    if (digWrap && cfg.archiveDigital) {
      digWrap.innerHTML = cfg.archiveDigital
        .map((item) => {
          const link = api.resolveDriveLinkByKey(item.driveUrlKey) || "index.html#contact";
          const isExt = link.startsWith("http");
          return `
            <a href="${link}" ${isExt ? 'target="_blank" rel="noopener noreferrer"' : ""} class="digital-card">
              <div class="digital-preview">
                <span class="mockup-pill" style="align-self:flex-start;">${item.badge}</span>
                <span class="digital-big-num">${item.num}</span>
              </div>
              <div class="digital-body">
                <h3 style="margin:0 0 8px; font-size:1.15rem;">${item.title}</h3>
                <p style="margin:0; color:var(--text-muted); font-size:0.9rem;">${item.description}</p>
              </div>
            </a>`;
        })
        .join("");
    }
  }

  /* ------------------------------------------------------------------------
     BOOTSTRAP
     ------------------------------------------------------------------------ */
  window.addEventListener("portfolio:toast", (e) => showToast(e.detail));

  document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initNavigation();
    initHero();
    initGallery();
    initModal();
    initCapabilities();
    initAbout();
    initAwards();
    initExperiences();
    initContactAndApi();
    initArchivePage();
  });
})(window, document);
