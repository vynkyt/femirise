(() => {
  const page = document.body.dataset.page || "home";
  const EMAIL = "femirisen@gmail.com";
  const JOIN_FORM = "https://forms.gle/o4HiS9R29F6Bs83t7";
  const VOLUNTEER_API = "https://script.google.com/macros/s/AKfycbxodC3YG290c0z0FbwSFbLjNc-RQUnvCWKu2pXB6gj--rBJOaRDR6XIU9SL5IVm13b0yw/exec";

  const icon = (name, cls = "ic") => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

  const sprite = `<svg class="sprite" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg">
<symbol id="i-menu" viewBox="0 0 24 24"><path d="M3 6h18M3 12h18M3 18h18"/></symbol>
<symbol id="i-close" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></symbol>
<symbol id="i-sun" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"/></symbol>
<symbol id="i-moon" viewBox="0 0 24 24"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></symbol>
<symbol id="i-arrow-right" viewBox="0 0 24 24"><path d="M4 12h16M14 6l6 6-6 6"/></symbol>
<symbol id="i-arrow-left" viewBox="0 0 24 24"><path d="M20 12H4M10 6l-6 6 6 6"/></symbol>
<symbol id="i-arrow-up" viewBox="0 0 24 24"><path d="M12 20V4M6 10l6-6 6 6"/></symbol>
<symbol id="i-chevron-down" viewBox="0 0 24 24"><path d="M6 9l6 6 6-6"/></symbol>
<symbol id="i-external" viewBox="0 0 24 24"><path d="M14 3h7v7M21 3l-9 9M10 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/></symbol>
<symbol id="i-heart" viewBox="0 0 24 24"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 0 0-7.8 7.8l1 1L12 21l7.8-7.6 1-1a5.5 5.5 0 0 0 0-7.8z"/></symbol>
<symbol id="i-users" viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></symbol>
<symbol id="i-book" viewBox="0 0 24 24"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></symbol>
<symbol id="i-spark" viewBox="0 0 24 24"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/></symbol>
<symbol id="i-mic" viewBox="0 0 24 24"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2M12 19v4M8 23h8"/></symbol>
<symbol id="i-calendar" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></symbol>
<symbol id="i-shield" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></symbol>
<symbol id="i-file" viewBox="0 0 24 24"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M16 13H8M16 17H8M10 9H8"/></symbol>
<symbol id="i-lock" viewBox="0 0 24 24"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></symbol>
<symbol id="i-alert" viewBox="0 0 24 24"><path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/></symbol>
<symbol id="i-mail" viewBox="0 0 24 24"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M20 6L9 17l-5-5"/></symbol>
<symbol id="i-globe" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 0 20M12 2a15.3 15.3 0 0 0 0 20"/></symbol>
<symbol id="i-clock" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/></symbol>
<symbol id="i-instagram" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/></symbol>
<symbol id="i-tiktok" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></symbol>
<symbol id="i-x" viewBox="0 0 24 24"><path d="M4 4l7.5 9.5L4.5 20H7l5.5-5.5L17 20h3l-7.8-10L19.5 4H17l-5.2 5.2L7 4H4z"/></symbol>
<symbol id="i-linkedin" viewBox="0 0 24 24"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></symbol>
<symbol id="i-facebook" viewBox="0 0 24 24"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></symbol>
</svg>`;

  const nav = [
    ["about", "About", "about.html"],
    ["programs", "Programs", "programs.html"],
    ["workshops", "Workshops", "workshops.html"],
    ["volunteer", "Volunteer", "volunteer.html"],
    ["blog", "Blog", "blog.html"],
    ["safety", "Safety", "safety.html"]
  ];
  const safetyPages = ["safety", "code-of-conduct", "privacy-and-terms", "safeguarding", "incident-report"];
  const activePage = safetyPages.includes(page) ? "safety" : page;

  const header = `<a class="skip-link" href="#main">Skip to content</a>
<div class="progress" id="progress"></div>
<header class="site-header">
  <div class="wrap header-inner">
    <a class="brand" href="index.html" aria-label="FemiRISE home">
      <img class="logo logo-light" src="logo-assets/logo-purple.png" alt="FemiRISE — An Oasis for Women" width="162" height="46">
      <img class="logo logo-dark" src="logo-assets/logo-white.png" alt="FemiRISE — An Oasis for Women" width="162" height="46">
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Main navigation">
      ${nav.map(([key, label, href]) => `<a href="${href}"${activePage === key ? ' class="active" aria-current="page"' : ""}>${label}</a>`).join("")}
      <a class="nav-donate" href="donate.html"${activePage === "donate" ? ' aria-current="page"' : ""}>Donate</a>
    </nav>
    <div class="header-tools">
      <button class="theme-toggle" id="theme-toggle" type="button" aria-label="Switch colour theme" aria-pressed="false">
        ${icon("moon", "ic icon-moon")}${icon("sun", "ic icon-sun")}
      </button>
      <button class="nav-toggle" id="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open navigation">
        ${icon("menu", "ic icon-menu")}${icon("close", "ic icon-close")}
      </button>
    </div>
  </div>
</header>`;

  const footer = `<footer class="site-footer">
  <div class="wrap">
    <div class="footer-grid">
      <div class="footer-brand-col">
        <div class="footer-brand">
          <img src="logo-assets/icon-white.png" alt="" width="48" height="48">
          <b>FemiRISE</b>
        </div>
        <p class="footer-blurb">A student-led feminist nonprofit creating room for women to learn, lead, and rise together. An oasis for women.</p>
        <div class="footer-socials">
          <a href="https://instagram.com/femiriseorg" target="_blank" rel="noopener" aria-label="FemiRISE on Instagram">${icon("instagram")}</a>
          <a href="https://tiktok.com/@femirise" target="_blank" rel="noopener" aria-label="FemiRISE on TikTok">${icon("tiktok")}</a>
          <a href="https://twitter.com/femiriseorg" target="_blank" rel="noopener" aria-label="FemiRISE on X">${icon("x")}</a>
          <a href="https://linkedin.com/company/femirise" target="_blank" rel="noopener" aria-label="FemiRISE on LinkedIn">${icon("linkedin")}</a>
          <a href="https://facebook.com/femirise" target="_blank" rel="noopener" aria-label="FemiRISE on Facebook">${icon("facebook")}</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Explore</h4>
        <a href="about.html">About</a>
        <a href="programs.html">Programs</a>
        <a href="workshops.html">Workshops</a>
        <a href="blog.html">Blog</a>
      </div>
      <div class="footer-col">
        <h4>Take part</h4>
        <a href="volunteer.html">Volunteer</a>
        <a href="donate.html">Donate</a>
        <a href="safety.html">Safety</a>
        <a href="incident-report.html">Report an incident</a>
        <a href="mailto:${EMAIL}">${EMAIL}</a>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© <span data-year>2026</span> FemiRISE. All rights reserved.</span>
      <span>Made with care · <a href="privacy-and-terms.html">Privacy &amp; Terms</a></span>
    </div>
  </div>
</footer>
<button class="back-top" id="back-top" type="button" aria-label="Back to top">${icon("arrow-up")}</button>`;

  function inject() {
    document.body.insertAdjacentHTML("afterbegin", sprite);
    const headerMount = document.getElementById("site-header");
    const footerMount = document.getElementById("site-footer");
    if (headerMount) headerMount.innerHTML = header;
    if (footerMount) footerMount.innerHTML = footer;
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = String(new Date().getFullYear());
    });
    setupTheme();
    setupNavigation();
    setupScroll();
    setupReveal();
    setupVolunteer();
    setupDonation();
    setupIncident();
  }

  function setupTheme() {
    const root = document.documentElement;
    const button = document.getElementById("theme-toggle");
    let theme = root.getAttribute("data-theme");
    if (!theme) {
      try {
        theme = localStorage.getItem("femirise-theme") || "light";
      } catch {
        theme = "light";
      }
      root.setAttribute("data-theme", theme);
    }
    if (button) {
      button.setAttribute("aria-pressed", String(theme === "night"));
      button.addEventListener("click", () => {
        const next = root.getAttribute("data-theme") === "night" ? "light" : "night";
        root.setAttribute("data-theme", next);
        button.setAttribute("aria-pressed", String(next === "night"));
        try {
          localStorage.setItem("femirise-theme", next);
        } catch {}
      });
    }
  }

  function setupNavigation() {
    const toggle = document.getElementById("nav-toggle");
    const headerEl = document.querySelector(".site-header");
    const links = document.querySelectorAll(".site-nav a");
    const close = () => {
      document.body.classList.remove("nav-open");
      if (toggle) {
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      }
    };
    if (toggle) {
      toggle.addEventListener("click", () => {
        const open = document.body.classList.toggle("nav-open");
        toggle.setAttribute("aria-expanded", String(open));
        toggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      });
    }
    links.forEach((link) => link.addEventListener("click", close));
    document.addEventListener("click", (event) => {
      if (!document.body.classList.contains("nav-open")) return;
      if (headerEl && !headerEl.contains(event.target)) close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });
  }

  function setupScroll() {
    const bar = document.getElementById("progress");
    const top = document.getElementById("back-top");
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      const pct = height > 0 ? Math.min(100, Math.max(0, (window.scrollY / height) * 100)) : 0;
      if (bar) bar.style.width = pct + "%";
      if (top) top.classList.toggle("show", window.scrollY > 520);
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    if (top) top.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
    update();
  }

  function setupReveal() {
    const items = document.querySelectorAll(".reveal");
    if (!items.length) return;
    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("in"));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    items.forEach((item) => observer.observe(item));
  }

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function setupVolunteer() {
    const button = document.getElementById("lookupBtn");
    const input = document.getElementById("volunteerIdInput");
    const result = document.getElementById("lookup-result");
    if (!button || !input || !result) return;

    const lookup = async () => {
      const id = input.value.trim();
      if (!id) {
        input.focus();
        result.innerHTML = '<div class="lu-error">Enter the volunteer ID from your welcome email.</div>';
        return;
      }
      let clientId = "";
      try {
        clientId = localStorage.getItem("volunteer_client_id") || "";
        if (!clientId) {
          clientId = Math.random().toString(36).slice(2, 15);
          localStorage.setItem("volunteer_client_id", clientId);
        }
      } catch {
        clientId = "guest";
      }
      button.disabled = true;
      const original = button.textContent;
      button.textContent = "Checking…";
      result.innerHTML = '<p class="loading">Looking up your contributions…</p>';
      try {
        const url = VOLUNTEER_API + "?id=" + encodeURIComponent(id) + "&clientId=" + encodeURIComponent(clientId);
        const response = await fetch(url);
        if (!response.ok) throw new Error("Network error");
        const payload = await response.json();
        if (!payload.success) {
          const message = payload.error || "We could not find that volunteer ID.";
          result.innerHTML = '<div class="lu-error">' + escapeHtml(message) + '</div>';
          return;
        }
        const data = payload.data || {};
        const hours = Number(data.hours) || 0;
        let badge = "Keep going";
        let badgeClass = "pill";
        if (hours >= 100) {
          badge = "100+ hour champion";
          badgeClass = "pill teal";
        } else if (hours >= 50) {
          badge = "50 hour milestone";
          badgeClass = "pill teal";
        } else if (hours >= 25) {
          badge = "Growing volunteer";
          badgeClass = "pill mauve";
        }
        const contributions = Array.isArray(data.contributions) ? data.contributions : Array.isArray(data.roles) ? data.roles : [];
        const contributionHtml = contributions.length
          ? '<ul class="contrib-list">' + contributions.map((item) => {
              if (typeof item === "string") {
                return '<li><span>' + escapeHtml(item) + "</span></li>";
              }
              const label = item.event || item.title || item.name || item.role || "Contribution";
              const detail = item.role && label !== item.role ? item.role : item.detail || "";
              const date = item.date || item.when || "";
              return '<li><span>' + escapeHtml(label) + (detail ? " · " + escapeHtml(detail) : "") + "</span>" + (date ? '<span class="date">' + escapeHtml(date) + "</span>" : "") + "</li>";
            }).join("") + "</ul>"
          : '<p class="small mb-0">Contribution details are managed by the FemiRISE team. If something looks missing, email us.</p>';
        result.innerHTML = '<div class="card">' +
          '<div class="result-head"><h4>' + escapeHtml(data.name || "FemiRISE volunteer") + '</h4><span class="' + badgeClass + '">' + escapeHtml(badge) + "</span></div>" +
          '<div class="stats"><span class="stat"><b>' + escapeHtml(data.hours || 0) + "</b> hours</span>" +
          '<span class="stat"><b>' + escapeHtml(data.events || 0) + "</b> contributions</span>" +
          '<span class="stat">Last: <b>' + escapeHtml(data.lastDate || "—") + "</b></span></div>" +
          contributionHtml + "</div>";
      } catch (error) {
        const mailto = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("Volunteer record request") + "&body=" + encodeURIComponent("Hello FemiRISE,\n\nMy volunteer ID is " + id + ".\n\nI could not view my record on the website. Please help me check it.\n\nThank you!");
        result.innerHTML = '<div class="lu-error">The volunteer tracker is temporarily unavailable. Please try again in a moment, or <a href="' + mailto + '">email us with your volunteer ID</a>.</div>';
      } finally {
        button.disabled = false;
        button.textContent = original;
      }
    };

    button.addEventListener("click", lookup);
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        lookup();
      }
    });
  }

  function setupDonation() {
    const form = document.getElementById("donate-form");
    if (!form) return;
    const amountInput = document.getElementById("donate-amount");
    const buttons = document.querySelectorAll(".amount");
    const status = document.getElementById("donate-status");
    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        if (amountInput) {
          const amount = button.dataset.amount || "";
          amountInput.value = amount === "Other" ? "" : amount;
          if (amount === "Other") amountInput.focus();
        }
      });
    });
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim();
      const amount = String(data.get("amount") || "").trim();
      const note = String(data.get("note") || "").trim();
      if (!name || !email || !amount) {
        if (status) {
          status.className = "form-status err";
          status.textContent = "Please add your name, email, and a donation amount.";
        }
        return;
      }
      const subject = "Donation pledge — " + name;
      const body = [
        "Hello FemiRISE,",
        "",
        "I would like to make a donation.",
        "",
        "Name: " + name,
        "Email: " + email,
        "Amount: " + amount,
        note ? "Note: " + note : "",
        "",
        "Please send me the secure donation instructions.",
        "",
        "Thank you!"
      ].filter(Boolean).join("\n");
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      if (status) {
        status.className = "form-status ok";
        status.textContent = "Opening your email app with the pledge details. Send the email and we will reply with secure instructions.";
      }
    });
  }

  function setupIncident() {
    const form = document.getElementById("incident-form");
    if (!form) return;
    const status = document.getElementById("incident-status");
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const data = new FormData(form);
      const description = String(data.get("description") || "").trim();
      if (!description) {
        if (status) {
          status.className = "form-status err";
          status.textContent = "Please describe what happened so we can respond.";
        }
        return;
      }
      const fields = [
        ["Name (optional)", data.get("name")],
        ["Email (optional)", data.get("email")],
        ["I am a", data.get("role")],
        ["Type of concern", data.get("type")],
        ["When did it happen?", data.get("when")],
        ["Where did it happen?", data.get("where")],
        ["People involved", data.get("people")],
        ["What happened?", description],
        ["Immediate needs", data.get("needs")],
        ["May we contact you?", data.get("contact")]
      ];
      const body = ["Hello FemiRISE safety team,", "", "I am filing an incident report.", "", ...fields.filter(([, value]) => String(value || "").trim()).map(([label, value]) => label + ": " + String(value).trim()), "", "Please handle this with care and confidentiality.", "", "Thank you."].join("\n");
      window.location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("[Incident Report] Confidential submission") + "&body=" + encodeURIComponent(body);
      if (status) {
        status.className = "form-status ok";
        status.textContent = "Opening your email app. If it does not open, email " + EMAIL + " directly. If anyone is in immediate danger, contact local emergency services first.";
      }
    });
  }

  inject();
})();
