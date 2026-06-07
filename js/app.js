/* Netflix Portfolio — App Logic */

(function () {
  "use strict";

  const PLAY_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>`;
  const INFO_ICON = `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/></svg>`;

  function createProfileFace(color) {
    return `
      <div class="profile-face" style="background:${color}">
        <span class="eye left"></span>
        <span class="eye right"></span>
        <span class="mouth"></span>
        <span class="cheek left"></span>
        <span class="cheek right"></span>
      </div>`;
  }

  function playIntroSound() {
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const t = ctx.currentTime;

      const master = ctx.createGain();
      master.gain.setValueAtTime(0.0001, t);
      master.gain.exponentialRampToValueAtTime(0.45, t + 0.08);
      master.gain.exponentialRampToValueAtTime(0.001, t + 2.2);
      master.connect(ctx.destination);

      [[130.81, t, 0.5], [110.0, t + 0.42, 1.4]].forEach(([freq, start, dur]) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.0001, start);
        gain.gain.exponentialRampToValueAtTime(0.35, start + 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
        osc.connect(gain);
        gain.connect(master);
        osc.start(start);
        osc.stop(start + dur + 0.05);
      });

      const rumble = ctx.createOscillator();
      const rumbleGain = ctx.createGain();
      rumble.type = "triangle";
      rumble.frequency.setValueAtTime(55, t);
      rumbleGain.gain.setValueAtTime(0.0001, t);
      rumbleGain.gain.exponentialRampToValueAtTime(0.2, t + 0.1);
      rumbleGain.gain.exponentialRampToValueAtTime(0.001, t + 1.8);
      rumble.connect(rumbleGain);
      rumbleGain.connect(master);
      rumble.start(t);
      rumble.stop(t + 2);
    } catch (_) {
      /* audio optional */
    }
  }

  function renderSplash() {
    document.title = PORTFOLIO.splashName;
    document.body.innerHTML = `
      <div class="netflix-splash" id="netflixSplash">
        <div class="splash-glow"></div>
        <h1 class="splash-logo" id="splashLogo">${PORTFOLIO.splashName}</h1>
        <p class="splash-hint">Click to enter</p>
      </div>`;

    const splash = document.getElementById("netflixSplash");
    splash.addEventListener("click", () => {
      if (splash.classList.contains("playing")) return;
      splash.classList.add("playing");
      playIntroSound();
      document.getElementById("splashLogo").classList.add("zoom-out");

      setTimeout(() => {
        splash.classList.add("fade-out");
        setTimeout(renderProfileSelection, 700);
      }, 1800);
    });
  }

  function renderProfileSelection() {
    document.title = "Who's Watching? | Ramansh";
    const grid = Object.entries(PORTFOLIO.profiles)
      .map(
        ([id, p]) => `
        <a href="profile/${id}/" class="profile-link red-glow-target">
          <div class="profile-avatar">${createProfileFace(p.color)}</div>
          <span class="profile-name">${p.label}</span>
        </a>`
      )
      .join("");

    document.body.innerHTML = `
      <main class="profile-page">
        <h1>Who's Watching?</h1>
        <div class="profiles-grid">${grid}</div>
        <a href="profile/recruiter/" class="manage-profiles red-glow-target">Browse as Recruiter</a>
      </main>`;
  }

  function renderBrowsePage(profileId) {
    const profile = PORTFOLIO.profiles[profileId];
    if (!profile) {
      window.location.href = "../../index.html";
      return;
    }

    document.title = `${PORTFOLIO.name} | ${profile.label}`;
    document.body.dataset.profile = profileId;

    const basePath = "../../";

    document.body.innerHTML = `
      <nav class="navbar" id="navbar">
        <div class="nav-left">
          <a href="${basePath}index.html" class="nav-logo">${PORTFOLIO.shortName}</a>
          <button class="mobile-nav-toggle" id="mobileToggle" aria-label="Menu">☰</button>
          <ul class="nav-links" id="navLinks">
            <li><a href="#hero" class="active red-glow-target">Home</a></li>
            <li><a href="#" data-section="experience" class="red-glow-target">Professional</a></li>
            <li><a href="#" data-section="skills" class="red-glow-target">Skills</a></li>
            <li><a href="#" data-section="projects" class="red-glow-target">Projects</a></li>
            <li><a href="#" data-section="contact" class="red-glow-target">Hire Me</a></li>
          </ul>
        </div>
        <div class="nav-right">
          <button class="nav-profile-btn" id="profileSwitcher" aria-label="Switch profile">
            <div class="profile-avatar">${createProfileFace(profile.color)}</div>
          </button>
        </div>
      </nav>

      <div class="profile-dropdown" id="profileDropdown"></div>

      <section class="hero" id="hero">
        <div class="hero-bg">
          <div class="hero-bg-fallback" style="background-image:url('${profile.heroImage}')"></div>
          ${
            profile.heroGif
              ? `<img class="hero-bg-gif" src="${basePath}${profile.heroGif}" alt="" loading="eager" onerror="this.onerror=null;this.src='${profile.heroGifUrl || ""}'">`
              : ""
          }
        </div>
        <div class="hero-content">
          <h1 class="hero-title">${PORTFOLIO.name}</h1>
          <p class="hero-tagline">${profile.tagline}</p>
          <p class="hero-summary">${PORTFOLIO.summary}</p>
          <div class="hero-buttons">
            <a href="${basePath}assets/resume/Ramansh_Kaushik_Resume.pdf" class="btn-play red-glow-target" id="resumeBtn" target="_blank" rel="noopener">
              ${PLAY_ICON} Resume
            </a>
            <a href="${PORTFOLIO.linkedin}" class="btn-info red-glow-target" target="_blank" rel="noopener">
              ${INFO_ICON} LinkedIn
            </a>
          </div>
        </div>
      </section>

      <div class="content-rows" id="contentRows"></div>

      <footer class="footer">
        <p>&copy; ${new Date().getFullYear()} ${PORTFOLIO.name}. Built with a Netflix twist.</p>
      </footer>

      <div class="modal-overlay" id="modalOverlay">
        <div class="modal" id="modal">
          <div class="modal-hero" id="modalHero"></div>
          <button class="modal-close" id="modalClose" aria-label="Close">&times;</button>
          <div class="modal-body">
            <h2 class="modal-title" id="modalTitle"></h2>
            <div class="modal-content" id="modalContent"></div>
          </div>
        </div>
      </div>

      <div class="lightbox" id="lightbox">
        <button class="lightbox-close" id="lightboxClose" aria-label="Close">&times;</button>
        <img id="lightboxImg" src="" alt="Certificate">
        <p class="lightbox-caption" id="lightboxCaption"></p>
      </div>`;

    renderRows(profile);
    renderProfileDropdown(profileId);
    bindEvents(profileId, basePath);
  }

  function renderRows(profile) {
    const container = document.getElementById("contentRows");
    const rows = [
      { title: `Today's Top Picks for ${profile.label.toLowerCase()}`, sections: profile.topPicks },
      { title: `Continue Watching for ${profile.label.toLowerCase()}`, sections: profile.continueWatching },
    ];

    container.innerHTML = rows
      .map(
        (row, i) => `
      <section class="content-row">
        <h2 class="row-title">${row.title}</h2>
        <div class="row-slider" data-row="${i}">
          <button class="row-arrow left" aria-label="Scroll left">‹</button>
          <div class="row-track">
            ${row.sections.map((s) => renderCard(s)).join("")}
          </div>
          <button class="row-arrow right" aria-label="Scroll right">›</button>
        </div>
      </section>`
      )
      .join("");
  }

  function resolveMediaUrl(path, basePath = "../../") {
    if (!path) return "";
    if (path.startsWith("http")) return path;
    return `${basePath}${path}`;
  }

  function sectionMedia(section, preferGif = true) {
    const staticBg = resolveMediaUrl(section.cardBg || section.image);
    if (section.useGif === false) return staticBg;
    const gif = section.gif ? resolveMediaUrl(section.gif) : "";
    return preferGif && gif ? gif : staticBg;
  }

  function renderCard(sectionId) {
    const section = PORTFOLIO.sections[sectionId];
    if (!section) return "";
    const staticBg = resolveMediaUrl(section.cardBg || section.image);
    return `
      <article class="row-card red-glow-target" data-section="${sectionId}" tabindex="0">
        <div class="row-card-glow"></div>
        <div class="row-card-bg">
          <div class="row-card-fallback" style="background-image:url('${staticBg}')"></div>
          <div class="row-card-overlay"></div>
        </div>
        <span class="row-card-label">${section.title}</span>
      </article>`;
  }

  function renderProfileDropdown(currentId) {
    const dropdown = document.getElementById("profileDropdown");
    const links = Object.entries(PORTFOLIO.profiles)
      .map(
        ([id, p]) => `
        <a href="${id === currentId ? "#" : "../" + id + "/"}"
           class="${id === currentId ? "current" : ""}">
          <div class="mini-avatar profile-avatar">${createProfileFace(p.color)}</div>
          ${p.label}
        </a>`
      )
      .join("");

    dropdown.innerHTML = `
      ${links}
      <hr>
      <a href="../../index.html">Switch Profiles</a>`;
  }

  function openModal(sectionId) {
    const section = PORTFOLIO.sections[sectionId];
    if (!section) return;

    const heroImg = sectionMedia(section, true);

    document.getElementById("modalHero").style.backgroundImage = `url('${heroImg}')`;
    document.getElementById("modalTitle").textContent = section.title;
    document.getElementById("modalContent").innerHTML = getSectionContent(sectionId);
    document.getElementById("modalOverlay").classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    document.getElementById("modalOverlay").classList.remove("open");
    document.body.style.overflow = "";
  }

  function getSectionContent(sectionId) {
    const section = PORTFOLIO.sections[sectionId];

    switch (sectionId) {
      case "skills":
        return section.categories
          .map(
            (cat) => `
          <div class="skill-group">
            <h4>${cat.name}</h4>
            <div class="skill-tags">
              ${cat.items.map((s) => `<span class="skill-tag">${s}</span>`).join("")}
            </div>
          </div>`
          )
          .join("");

      case "projects":
        return section.items
          .map(
            (p) => `
          <div class="project-item">
            <h4>${p.name}</h4>
            <p class="project-meta">${p.date}</p>
            <ul>${p.details.map((d) => `<li>${d}</li>`).join("")}</ul>
            <div class="tech-tags">${p.tech.map((t) => `<span class="tech-tag">${t}</span>`).join("")}</div>
          </div>`
          )
          .join("");

      case "experience":
        return section.items
          .map(
            (e) => `
          <div class="exp-item">
            <h4>${e.role}</h4>
            <p class="exp-meta">${e.company} · ${e.date}</p>
            <ul>${e.details.map((d) => `<li>${d}</li>`).join("")}</ul>
          </div>`
          )
          .join("");

      case "certifications":
        return `
          <div class="cert-grid">
            ${section.items
              .map(
                (c, i) => `
              <div class="cert-card red-glow-target" data-cert-index="${i}">
                <div class="cert-thumb">
                  <img src="../../${c.image}" alt="${c.name}" loading="lazy"
                    onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
                  <div class="cert-thumb-fallback" style="display:none">🏆</div>
                </div>
                <div class="cert-info">
                  <h4>${c.name}</h4>
                  <p>${c.issuer} · ${c.date}</p>
                </div>
              </div>`
              )
              .join("")}
          </div>`;

      case "publications": {
        const pubImg = sectionMedia(section, false);
        return section.items
          .map(
            (p) => `
          <div class="pub-item">
            <div class="pub-image-wrap">
              <img src="${pubImg}" alt="Research papers and newspapers" class="pub-image" loading="lazy">
            </div>
            <h4>${p.title}</h4>
            <p>${p.authors}</p>
            <p>${p.venue}</p>
            <div class="pub-badges">${p.badges.map((b) => `<span class="pub-badge">${b}</span>`).join("")}</div>
          </div>`
          )
          .join("");
      }

      case "education":
        return section.items
          .map(
            (e) => `
          <div class="edu-item">
            <h4>${e.school}</h4>
            <p class="exp-meta">${e.degree}</p>
            <p>${e.date} · ${e.location}</p>
          </div>`
          )
          .join("");

      case "contact":
        return `
          <div class="contact-grid">
            <a href="mailto:${PORTFOLIO.email}" class="contact-item">
              <div class="contact-icon">✉</div>
              <div><strong>${PORTFOLIO.email}</strong><span>Email</span></div>
            </a>
            <a href="tel:${PORTFOLIO.phone.replace(/-/g, "")}" class="contact-item">
              <div class="contact-icon">📞</div>
              <div><strong>${PORTFOLIO.phone}</strong><span>Phone</span></div>
            </a>
            <a href="${PORTFOLIO.linkedin}" class="contact-item" target="_blank" rel="noopener">
              <div class="contact-icon">in</div>
              <div><strong>LinkedIn</strong><span>Connect professionally</span></div>
            </a>
            <a href="${PORTFOLIO.github}" class="contact-item" target="_blank" rel="noopener">
              <div class="contact-icon">{ }</div>
              <div><strong>GitHub</strong><span>View projects & code</span></div>
            </a>
            <div class="contact-item">
              <div class="contact-icon">📍</div>
              <div><strong>${PORTFOLIO.location}</strong><span>Location</span></div>
            </div>
          </div>`;

      default:
        return "<p>Content coming soon.</p>";
    }
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCaption").textContent = caption;
    lb.classList.add("open");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    document.getElementById("lightbox").classList.remove("open");
    document.body.style.overflow = "";
  }

  function bindEvents(profileId, basePath) {
    const navbar = document.getElementById("navbar");

    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.scrollY > 50);
    });

    document.querySelectorAll(".row-card").forEach((card) => {
      card.addEventListener("click", () => openModal(card.dataset.section));
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openModal(card.dataset.section);
        }
      });
    });

    document.querySelectorAll(".row-slider").forEach((slider) => {
      const track = slider.querySelector(".row-track");
      slider.querySelector(".row-arrow.left")?.addEventListener("click", () => {
        track.scrollBy({ left: -track.clientWidth * 0.75, behavior: "smooth" });
      });
      slider.querySelector(".row-arrow.right")?.addEventListener("click", () => {
        track.scrollBy({ left: track.clientWidth * 0.75, behavior: "smooth" });
      });
    });

    document.getElementById("modalClose").addEventListener("click", closeModal);
    document.getElementById("modalOverlay").addEventListener("click", (e) => {
      if (e.target === e.currentTarget) closeModal();
    });

    document.getElementById("modalContent").addEventListener("click", (e) => {
      const card = e.target.closest(".cert-card");
      if (!card) return;
      const idx = parseInt(card.dataset.certIndex, 10);
      const cert = PORTFOLIO.sections.certifications.items[idx];
      openLightbox(`../../${cert.image}`, `${cert.name} — ${cert.issuer}`);
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });

    const profileDropdown = document.getElementById("profileDropdown");

    document.getElementById("profileSwitcher").addEventListener("click", (e) => {
      e.stopPropagation();
      profileDropdown.classList.toggle("open");
    });

    profileDropdown.addEventListener("click", (e) => e.stopPropagation());

    document.addEventListener("click", () => {
      profileDropdown.classList.remove("open");
    });

    document.getElementById("navLinks").addEventListener("click", (e) => {
      const link = e.target.closest("[data-section]");
      if (link) {
        e.preventDefault();
        openModal(link.dataset.section);
      }
    });

    const mobileToggle = document.getElementById("mobileToggle");
    const navLinks = document.getElementById("navLinks");
    mobileToggle?.addEventListener("click", () => {
      navLinks.classList.toggle("mobile-open");
    });

    document.getElementById("resumeBtn")?.addEventListener("click", (e) => {
      const pdfPath = `${basePath}assets/resume/Ramansh_Kaushik_Resume.pdf`;
      const pngPath = `${basePath}assets/resume/Ramansh_Kaushik_Resume.png`;

      fetch(pdfPath, { method: "HEAD" })
        .then((r) => {
          if (!r.ok) {
            e.preventDefault();
            fetch(pngPath, { method: "HEAD" }).then((pngRes) => {
              if (pngRes.ok) {
                openLightbox(pngPath, `${PORTFOLIO.name} — Resume`);
              } else {
                openModal("contact");
              }
            });
          }
        })
        .catch(() => {
          e.preventDefault();
          openLightbox(pngPath, `${PORTFOLIO.name} — Resume`);
        });
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") {
        closeModal();
        closeLightbox();
      }
    });
  }

  function init() {
    const profileId = document.body.dataset.profile;
    const page = document.body.dataset.page;

    if (profileId) {
      renderBrowsePage(profileId);
    } else if (page === "splash") {
      renderSplash();
    } else if (page === "profiles") {
      renderProfileSelection();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
