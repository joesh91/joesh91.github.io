(function () {
  "use strict";

  const data = window.portfolioData;
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function escapeHtml(value) {
    const div = document.createElement("div");
    div.textContent = String(value);
    return div.innerHTML;
  }

  function applyProfile() {
    const profile = data.profile;
    document.title = `${profile.name} — ${profile.title}`;
    document.getElementById("ownerName").textContent = profile.name;
    document.getElementById("footerName").textContent = profile.name;
    document.getElementById("heroIntro").textContent = profile.intro;

    if (profile.email) {
      const copyEmail = document.getElementById("copyEmail");
      copyEmail.dataset.email = profile.email;
      copyEmail.textContent = profile.email;
    }
    if (profile.github) {
      const link = document.getElementById("githubLink");
      link.href = profile.github;
      link.removeAttribute("aria-disabled");
      link.textContent = "Visit GitHub";
    }
    if (profile.linkedin) {
      const link = document.getElementById("linkedinLink");
      link.href = profile.linkedin;
      link.removeAttribute("aria-disabled");
      link.textContent = "Visit LinkedIn";
    }
    if (profile.cv) {
      const cvLink = document.getElementById("cvLink");
      cvLink.href = profile.cv;
      cvLink.removeAttribute("aria-disabled");
      cvLink.removeAttribute("title");
    }

    const socialRoot = document.getElementById("heroSocials");
    const socials = [
      profile.github ? { href: profile.github, icon: "fa-brands fa-github", label: "GitHub" } : null,
      profile.linkedin ? { href: profile.linkedin, icon: "fa-brands fa-linkedin-in", label: "LinkedIn" } : null,
      profile.email ? { href: `mailto:${profile.email}`, icon: "fa-solid fa-envelope", label: "Email" } : null
    ].filter(Boolean);
    socialRoot.innerHTML = socials.map(item =>
      `<a class="social-link" href="${escapeHtml(item.href)}" target="${item.href.startsWith("mailto:") ? "_self" : "_blank"}" rel="noopener noreferrer" aria-label="${item.label}"><i class="${item.icon}" aria-hidden="true"></i></a>`
    ).join("");

    const footerLinks = document.getElementById("footerLinks");
    footerLinks.innerHTML = [
      profile.github ? `<a href="${escapeHtml(profile.github)}" target="_blank" rel="noopener noreferrer">GitHub</a>` : "",
      profile.linkedin ? `<a href="${escapeHtml(profile.linkedin)}" target="_blank" rel="noopener noreferrer">LinkedIn</a>` : ""
    ].join("");
  }

  function renderSkills() {
    document.getElementById("skillGrid").innerHTML = data.skills.map(skill => `
      <article class="skill-card reveal">
        <div class="skill-card-head">
          <i class="fa-solid ${escapeHtml(skill.icon)}" aria-hidden="true"></i>
          <span class="skill-status ${skill.status === "Exploring" || skill.status === "Learning" ? "exploring" : ""}">${escapeHtml(skill.status)}</span>
        </div>
        <span class="skill-id" aria-label="Skill ID ${escapeHtml(skill.id)}">${escapeHtml(skill.id)}</span>
        <h3>${escapeHtml(skill.category)}</h3>
        <div class="skill-tags">${skill.items.map(item => `<span class="skill-tag">${escapeHtml(item)}</span>`).join("")}</div>
      </article>
    `).join("");
  }

  function renderProjects() {
    document.getElementById("projectGrid").innerHTML = data.projects.map(project => `
      <article class="project-card reveal" data-category="${escapeHtml(project.category)}" data-project-id="${escapeHtml(project.id)}">
        <div class="project-visual" aria-hidden="true">
          <span class="project-number">/${escapeHtml(project.number)}</span>
          <i class="fa-solid ${escapeHtml(project.visual)}"></i>
        </div>
        <div class="project-body">
          <span class="project-status">${escapeHtml(project.status)}</span>
          <h3>${escapeHtml(project.title)}</h3>
          <p>${escapeHtml(project.overview)}</p>
          <div class="project-tech">${project.technologies.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          <button class="project-link" type="button" data-project-id="${escapeHtml(project.id)}">View details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
        </div>
      </article>
    `).join("");
  }

  function renderWorkflow() {
    document.getElementById("workflowList").innerHTML = data.workflow.map((step, index) => `
      <article class="workflow-step reveal">
        <span>${String(index + 1).padStart(2, "0")}</span>
        <i class="fa-solid ${escapeHtml(step.icon)}" aria-hidden="true"></i>
        <h3>${escapeHtml(step.title)}</h3>
      </article>
    `).join("");
  }

  function renderExperience() {
    document.getElementById("experienceTimeline").innerHTML = data.experience.map(item => `
      <article class="timeline-item reveal">
        <span class="timeline-meta">${escapeHtml(item.period)}</span>
        <h3>${escapeHtml(item.role)}</h3>
        <h4>${escapeHtml(item.organization)}</h4>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `).join("");
  }

  function renderEducation() {
    document.getElementById("educationGrid").innerHTML = data.education.map(item => `
      <article class="education-card reveal">
        <i class="fa-solid fa-graduation-cap" aria-hidden="true"></i>
        <span>${escapeHtml(item.period)}</span>
        <h3>${escapeHtml(item.degree)}</h3>
        <h4>${escapeHtml(item.institution)}</h4>
        <p>${escapeHtml(item.description)}</p>
      </article>
    `).join("");
  }

  function renderInterests() {
    document.getElementById("interestGrid").innerHTML = data.interests.map(item => `
      <article class="interest-card reveal">
        <i class="fa-solid ${escapeHtml(item.icon)}" aria-hidden="true"></i>
        <h3>${escapeHtml(item.title)}</h3>
      </article>
    `).join("");
  }

  function setupTheme() {
    const toggle = document.querySelector(".theme-toggle");
    const stored = localStorage.getItem("portfolio-theme");
    const initial = stored || "dark";
    applyTheme(initial);
    toggle.addEventListener("click", () => {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      applyTheme(next);
      localStorage.setItem("portfolio-theme", next);
    });
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const toggle = document.querySelector(".theme-toggle");
    const isDark = theme === "dark";
    toggle.innerHTML = `<i class="fa-solid ${isDark ? "fa-sun" : "fa-moon"}" aria-hidden="true"></i>`;
    toggle.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').setAttribute("content", isDark ? "#050816" : "#EAFCFF");
  }

  function setupNavigation() {
    const header = document.querySelector(".site-header");
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.querySelector(".nav-menu");
    const navLinks = Array.from(document.querySelectorAll(".nav-link"));

    navToggle.addEventListener("click", () => {
      const open = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    });
    navLinks.forEach(link => link.addEventListener("click", () => {
      navMenu.classList.remove("open");
      navToggle.classList.remove("active");
      navToggle.setAttribute("aria-expanded", "false");
    }));

    const sections = navLinks.map(link => document.querySelector(link.getAttribute("href"))).filter(Boolean);
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
        }
      });
    }, { rootMargin: "-35% 0px -55%", threshold: 0 });
    sections.forEach(section => observer.observe(section));

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 20);
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const progress = height > 0 ? (window.scrollY / height) * 100 : 0;
      document.getElementById("scrollProgress").style.width = `${progress}%`;
      document.getElementById("backToTop").classList.toggle("visible", window.scrollY > 700);
    }, { passive: true });
  }

  function setupReveal() {
    const elements = document.querySelectorAll(".reveal");
    if (reducedMotion) {
      elements.forEach(element => element.classList.add("visible"));
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    elements.forEach(element => observer.observe(element));
  }

  function setupRoleTyping() {
    if (reducedMotion) return;
    const roles = data.profile.roles;
    const target = document.getElementById("roleText");
    let roleIndex = 0;
    let characterIndex = roles[0].length;
    let deleting = true;

    function tick() {
      const role = roles[roleIndex];
      target.textContent = role.slice(0, characterIndex);
      if (deleting) {
        if (characterIndex > 0) {
          characterIndex--;
        } else {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
        }
      } else {
        characterIndex++;
        if (characterIndex > roles[roleIndex].length) {
          deleting = true;
          characterIndex = roles[roleIndex].length;
        }
      }
      setTimeout(tick, deleting ? (characterIndex === 0 ? 900 : 48) : 75);
    }
    setTimeout(tick, 1400);
  }

  function setupProjectFilters() {
    const buttons = document.querySelectorAll(".filter-button");
    buttons.forEach(button => button.addEventListener("click", () => {
      buttons.forEach(item => item.classList.remove("active"));
      button.classList.add("active");
      const filter = button.dataset.filter;
      document.querySelectorAll(".project-card").forEach(card => {
        card.classList.toggle("hidden", filter !== "all" && card.dataset.category !== filter);
      });
    }));
  }

  function setupProjectModal() {
    const modal = document.getElementById("projectModal");
    const content = document.getElementById("modalContent");
    const closeButton = modal.querySelector(".modal-close");

    function closeModal() {
      modal.close();
      document.body.classList.remove("modal-open");
    }

    document.getElementById("projectGrid").addEventListener("click", event => {
      const button = event.target.closest(".project-link");
      if (!button) return;
      const project = data.projects.find(item => item.id === button.dataset.projectId);
      if (!project) return;
      content.innerHTML = `
        <div class="modal-content">
          <span class="modal-kicker">Project ${escapeHtml(project.number)} / ${escapeHtml(project.status)}</span>
          <h2 id="modalTitle">${escapeHtml(project.title)}</h2>
          <p>${escapeHtml(project.details)}</p>
          <div class="project-tech">${project.technologies.map(item => `<span>${escapeHtml(item)}</span>`).join("")}</div>
          <div class="modal-actions">
            ${project.github ? `<a class="button button-secondary" href="${escapeHtml(project.github)}" target="_blank" rel="noopener noreferrer"><i class="fa-brands fa-github"></i> GitHub</a>` : `<button class="button button-secondary" type="button" disabled title="GitHub link not verified">GitHub not added</button>`}
            ${project.live ? `<a class="button button-primary" href="${escapeHtml(project.live)}" target="_blank" rel="noopener noreferrer">Visit live site</a>` : `<button class="button button-secondary" type="button" disabled title="Live link not verified">Live link not added</button>`}
          </div>
        </div>`;
      modal.showModal();
      document.body.classList.add("modal-open");
      closeButton.focus();
    });
    closeButton.addEventListener("click", closeModal);
    modal.addEventListener("click", event => {
      if (event.target === modal) closeModal();
    });
  }

  function setupContactForm() {
    const form = document.getElementById("contactForm");
    const status = document.getElementById("formStatus");
    form.addEventListener("submit", event => {
      event.preventDefault();
      const fields = Array.from(form.querySelectorAll("[required]"));
      let valid = true;
      fields.forEach(field => {
        const isValid = field.checkValidity();
        field.classList.toggle("invalid", !isValid);
        if (!isValid) valid = false;
      });
      if (!valid) {
        status.textContent = "Please complete all fields with valid information.";
        fields.find(field => !field.checkValidity())?.focus();
        return;
      }
      const recipient = data.profile.email;
      if (!recipient) {
        status.textContent = "Email recipient is not configured yet. The form is ready for your email address.";
        return;
      }
      const formData = new FormData(form);
      const subject = encodeURIComponent(formData.get("subject"));
      const body = encodeURIComponent(`Name: ${formData.get("name")}\nEmail: ${formData.get("email")}\n\n${formData.get("message")}`);
      status.textContent = "Opening your email application with a pre-filled draft.";
      window.location.href = `mailto:${recipient}?subject=${subject}&body=${body}`;
    });
  }

  function setupUtilities() {
    document.getElementById("copyrightYear").textContent = new Date().getFullYear();
    document.getElementById("backToTop").addEventListener("click", () => window.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" }));
    document.getElementById("copyEmail").addEventListener("click", async event => {
      const email = event.currentTarget.dataset.email;
      if (!email) {
        showToast("Add a verified email address in assets/js/data.js");
        return;
      }
      try {
        await navigator.clipboard.writeText(email);
        showToast("Email address copied");
      } catch (_error) {
        showToast("Copy failed — select the email address manually");
      }
    });
  }

  function showToast(message) {
    const toast = document.getElementById("toast");
    toast.textContent = message;
    toast.classList.add("visible");
    window.clearTimeout(showToast.timeout);
    showToast.timeout = window.setTimeout(() => toast.classList.remove("visible"), 2600);
  }

  function setupAmbientCanvas() {
    const canvas = document.getElementById("ambientCanvas");
    if (!canvas || reducedMotion) return;
    const context = canvas.getContext("2d");
    let particles = [];
    function resize() {
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = window.innerWidth * ratio;
      canvas.height = window.innerHeight * ratio;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      particles = Array.from({ length: Math.min(55, Math.floor(window.innerWidth / 24)) }, () => ({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        vx: (Math.random() - .5) * .12,
        vy: (Math.random() - .5) * .12,
        radius: Math.random() * 1.2 + .3
      }));
    }
    function draw() {
      context.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach(particle => {
        particle.x += particle.vx;
        particle.y += particle.vy;
        if (particle.x < 0 || particle.x > window.innerWidth) particle.vx *= -1;
        if (particle.y < 0 || particle.y > window.innerHeight) particle.vy *= -1;
        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = getComputedStyle(document.documentElement).getPropertyValue("--text-secondary");
        context.fill();
      });
      requestAnimationFrame(draw);
    }
    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  applyProfile();
  renderSkills();
  renderProjects();
  renderWorkflow();
  renderExperience();
  renderEducation();
  renderInterests();
  setupTheme();
  setupNavigation();
  setupReveal();
  setupRoleTyping();
  setupProjectFilters();
  setupProjectModal();
  setupContactForm();
  setupUtilities();
  setupAmbientCanvas();
})();
