/* ==========================================================================
   Portfolio Interactive Controller
   Navigation, Scroll-Spy, Filtering, Project Modal, Design Lightbox, Contact
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initDynamicYear();
  initMobileNavigation();
  initScrollSpy();
  initRevealObserver();
  renderDesignGallery("All");
  initProjectFiltering();
  initDesignFiltering();
  initProjectModal();
  initDesignLightbox();
  initCopyEmail();
  initContactForm();
});

/* 1. Dynamic Copyright Year */
function initDynamicYear() {
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* 2. Accessible Mobile Drawer Navigation */
function initMobileNavigation() {
  const menuBtn = document.getElementById("mobile-menu-btn");
  const drawer = document.getElementById("mobile-drawer");
  if (!menuBtn || !drawer) return;

  const drawerLinks = drawer.querySelectorAll("a");

  function setMenuState(isOpen) {
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    drawer.classList.toggle("is-open", isOpen);
    drawer.setAttribute("aria-hidden", String(!isOpen));
    document.body.style.overflow = isOpen ? "hidden" : "";
  }

  menuBtn.addEventListener("click", () => {
    const currentlyOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenuState(!currentlyOpen);
  });

  drawerLinks.forEach((link) => {
    link.addEventListener("click", () => setMenuState(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setMenuState(false);
      menuBtn.focus();
    }
  });
}

/* 3. Scroll-Spy Active Navigation Links */
function initScrollSpy() {
  const sections = document.querySelectorAll("main section[id]");
  const navLinks = document.querySelectorAll(".nav-link, .mobile-nav-link");
  if (!sections.length || !navLinks.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            const matches = link.getAttribute("href") === `#${id}`;
            link.classList.toggle("active", matches);
            if (matches) {
              link.setAttribute("aria-current", "page");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        }
      });
    },
    {
      rootMargin: "-35% 0px -55% 0px",
      threshold: 0
    }
  );

  sections.forEach((section) => observer.observe(section));
}

/* 4. Subtle Scroll Reveal Observer */
function initRevealObserver() {
  const reveals = document.querySelectorAll(".reveal");
  if (!reveals.length) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefersReduced) {
    reveals.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  reveals.forEach((el) => observer.observe(el));
}

/* 5. Projects Category Filtering */
function initProjectFiltering() {
  const buttons = document.querySelectorAll("[data-project-filter]");
  const groups = document.querySelectorAll("[data-project-group]");
  if (!buttons.length || !groups.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-project-filter");

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });

      groups.forEach((group) => {
        const groupType = group.getAttribute("data-project-group");
        const shouldShow = filter === "all" || filter === groupType;
        group.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });
}

/* 6. Project Technical Detail Modal */
function initProjectModal() {
  const modal = document.getElementById("project-modal");
  const closeBtn = document.getElementById("project-modal-close");
  const modalTitle = document.getElementById("project-modal-title");
  const modalBody = document.getElementById("project-modal-body");
  const triggers = document.querySelectorAll("[data-open-project]");
  if (!modal || !closeBtn || !modalTitle || !modalBody) return;

  let lastFocused = null;

  function openProject(projectId) {
    const project = PORTFOLIO_DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocused = document.activeElement;
    modalTitle.textContent = project.title;

    const statusHtml = project.statusBadge
      ? `<span class="badge-concept">${project.statusBadge}</span>`
      : "";

    const specsList = project.specs.map((item) => `<li>${item}</li>`).join("");
    const techChips = project.techStack
      .map((tech) => `<span class="tech-chip">${tech}</span>`)
      .join("");

    const repoLink = project.githubUrl
      ? `<div style="margin-top:1.5rem;">
           <a href="${project.githubUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
             View Source on GitHub
           </a>
         </div>`
      : "";

    modalBody.innerHTML = `
      <div class="project-badges">
        <span class="badge-tag">${project.tag}</span>
        ${statusHtml}
      </div>
      <p style="color: var(--text-secondary); font-size: var(--text-sm);">${project.overview}</p>
      <h4 class="modal-section-title">System Architecture</h4>
      <p style="color: var(--text-secondary); font-size: var(--text-sm);">${project.architectureSummary}</p>
      <h4 class="modal-section-title">Engineering Specifications &amp; Workflow</h4>
      <ul class="modal-list">${specsList}</ul>
      <h4 class="modal-section-title">Technologies &amp; Domains</h4>
      <div class="project-tech">${techChips}</div>
      ${repoLink}
    `;

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    closeBtn.focus();
  }

  function closeProject() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused) lastFocused.focus();
  }

  triggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openProject(btn.getAttribute("data-open-project"));
    });
  });

  closeBtn.addEventListener("click", closeProject);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeProject();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeProject();
    }
  });
}

/* 7. Graphic Design Portfolio Rendering & Filtering */
let activeDesignList = [...PORTFOLIO_DATA.designs];
let currentLightboxIndex = 0;

function renderDesignGallery(category) {
  const grid = document.getElementById("design-grid");
  if (!grid) return;

  activeDesignList =
    category === "All"
      ? [...PORTFOLIO_DATA.designs]
      : PORTFOLIO_DATA.designs.filter((item) => item.category === category);

  grid.innerHTML = activeDesignList
    .map(
      (item, index) => `
      <article class="design-card" tabindex="0" role="button" aria-label="Inspect ${item.title}" data-design-index="${index}">
        <div class="design-thumb">
          <img src="${item.image}" alt="${item.title} — ${item.category}" loading="lazy" />
          <div class="design-overlay">
            <span class="badge-concept">Inspect Brief</span>
            <span style="font-family: var(--font-mono); font-size: 0.72rem; color: var(--text-primary);">0${index + 1}</span>
          </div>
        </div>
        <div class="design-meta">
          <div class="design-cat">${item.category}</div>
          <h3 class="design-title">${item.title}</h3>
        </div>
      </article>
    `
    )
    .join("");

  grid.querySelectorAll("[data-design-index]").forEach((card) => {
    const openHandler = () => {
      const idx = Number(card.getAttribute("data-design-index"));
      openLightbox(idx, card);
    };
    card.addEventListener("click", openHandler);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openHandler();
      }
    });
  });
}

function initDesignFiltering() {
  const buttons = document.querySelectorAll("[data-design-filter]");
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const category = btn.getAttribute("data-design-filter");
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderDesignGallery(category);
    });
  });
}

/* 8. Keyboard-Accessible Design Lightbox Modal */
let lightboxLastTrigger = null;

function openLightbox(index, triggerEl) {
  const modal = document.getElementById("design-lightbox");
  if (!modal || !activeDesignList.length) return;

  lightboxLastTrigger = triggerEl || document.activeElement;
  currentLightboxIndex = index;
  updateLightboxContent();

  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";

  const closeBtn = document.getElementById("lightbox-close");
  if (closeBtn) closeBtn.focus();
}

function updateLightboxContent() {
  const item = activeDesignList[currentLightboxIndex];
  if (!item) return;

  document.getElementById("lightbox-title").textContent = item.title;
  document.getElementById("lightbox-category").textContent = `${item.category}  •  ${item.tools}`;
  const img = document.getElementById("lightbox-image");
  img.src = item.image;
  img.alt = `${item.title} preview`;
  document.getElementById("lightbox-brief").textContent = item.brief;
  document.getElementById("lightbox-counter").textContent =
    `${currentLightboxIndex + 1} / ${activeDesignList.length}`;
}

function initDesignLightbox() {
  const modal = document.getElementById("design-lightbox");
  const closeBtn = document.getElementById("lightbox-close");
  const prevBtn = document.getElementById("lightbox-prev");
  const nextBtn = document.getElementById("lightbox-next");
  if (!modal || !closeBtn || !prevBtn || !nextBtn) return;

  function closeLightbox() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lightboxLastTrigger) lightboxLastTrigger.focus();
  }

  function showPrev() {
    currentLightboxIndex =
      (currentLightboxIndex - 1 + activeDesignList.length) % activeDesignList.length;
    updateLightboxContent();
  }

  function showNext() {
    currentLightboxIndex = (currentLightboxIndex + 1) % activeDesignList.length;
    updateLightboxContent();
  }

  closeBtn.addEventListener("click", closeLightbox);
  prevBtn.addEventListener("click", showPrev);
  nextBtn.addEventListener("click", showNext);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (!modal.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") showPrev();
    if (e.key === "ArrowRight") showNext();
  });
}

/* 9. Click-to-Copy Direct Email */
function initCopyEmail() {
  const copyBtn = document.getElementById("copy-email-btn");
  if (!copyBtn) return;

  const email = "imranibnehossain085@gmail.com";

  copyBtn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(email);
      copyBtn.textContent = "Copied!";
      setTimeout(() => {
        copyBtn.textContent = "Copy";
      }, 2200);
    } catch {
      copyBtn.textContent = "Select & Copy";
    }
  });
}

/* 10. Static-Compatible Contact Form (Formspree / Web3Forms Ready) */
function initContactForm() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  const statusBox = document.getElementById("form-status");
  const submitBtn = document.getElementById("contact-submit-btn");

  const fields = [
    { id: "contact-name", errorId: "error-name", message: "Please enter your name." },
    { id: "contact-email", errorId: "error-email", message: "Please enter a valid email address." },
    { id: "contact-subject", errorId: "error-subject", message: "Please enter a subject." },
    { id: "contact-message", errorId: "error-message", message: "Please enter your message (at least 10 characters)." }
  ];

  function validateField(field) {
    const input = document.getElementById(field.id);
    const errorEl = document.getElementById(field.errorId);
    const val = input.value.trim();
    let valid = Boolean(val);

    if (field.id === "contact-email") {
      valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
    }
    if (field.id === "contact-message") {
      valid = val.length >= 10;
    }

    errorEl.textContent = valid ? "" : field.message;
    input.setAttribute("aria-invalid", String(!valid));
    return valid;
  }

  fields.forEach((f) => {
    const el = document.getElementById(f.id);
    el.addEventListener("blur", () => validateField(f));
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    statusBox.className = "form-status";
    statusBox.textContent = "";

    const isFormValid = fields.map(validateField).every(Boolean);
    if (!isFormValid) return;

    const endpoint = form.getAttribute("action");
    if (!endpoint || endpoint.includes("YOUR_FORM_ID")) {
      statusBox.textContent =
        "Form validation passed. To activate live email delivery, replace YOUR_FORM_ID in index.html with your Formspree or Web3Forms endpoint.";
      statusBox.classList.add("is-visible", "success");
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const formData = new FormData(form);
      const response = await fetch(endpoint, {
        method: "POST",
        body: formData,
        headers: { Accept: "application/json" }
      });

      if (response.ok) {
        form.reset();
        statusBox.textContent = "Thank you! Your message has been delivered to Imran.";
        statusBox.classList.add("is-visible", "success");
      } else {
        throw new Error("Submission failed");
      }
    } catch {
      statusBox.textContent =
        "Unable to send right now. Please email imranibnehossain085@gmail.com directly.";
      statusBox.classList.add("is-visible", "error");
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
}
