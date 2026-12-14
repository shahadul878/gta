// Client preview only: the other pages and the form backend do not exist yet.
// Remove the <script> tag for preview.js when building the real site.
(() => {
  // Each selector lists the version 1 match first, then the version 2 match.
  const SECTIONS = {
    top: "body",
    about: ".why-grid, #about",
    services: ".services-grid",
    opportunities: ".featured, #listings",
    process: ".process-grid",
    resources: ".resources, #insights",
    contact: ".contact, #contact",
  };

  // A page can add or override targets with element ids (see v3/index.html).
  const TARGETS = {
    "/": "top",
    "/about/": "about",
    "/services/": "services",
    "/business-valuation/": "services",
    "/business-sellers/": "process",
    "/business-buyers/": "process",
    "/listings/": "opportunities",
    "/franchising/": "opportunities",
    "/franchising/for-franchisors/": "process",
    "/blog/": "resources",
    "/about/contact-us/": "contact",
    "/contact/": "contact",
    "/services/business-brokerage/": "services",
    "/services/business-valuation/": "services",
    "/services/mergers-acquisitions/": "services",
    ...window.PREVIEW_TARGETS,
  };

  const PAGE_NOTICE = "This page is not part of the preview yet.";
  const FORM_NOTICE = "Preview only: your details were not sent or saved.";
  const NOTICE_MS = 4000;
  const HEADER_OFFSET = "92px";

  const toast = document.createElement("div");
  toast.setAttribute("role", "status");
  toast.style.cssText =
    "position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:50;" +
    "width:max-content;max-width:calc(100% - 32px);padding:14px 20px;border-radius:3px;" +
    "background:#111d3a;color:#fff;border-left:4px solid #b99555;box-shadow:0 12px 32px #0004;" +
    "font-size:14px;opacity:0;pointer-events:none;transition:opacity .2s";
  document.body.append(toast);

  let hideTimer;
  const notify = (message) => {
    toast.textContent = message;
    toast.style.opacity = "1";
    clearTimeout(hideTimer);
    hideTimer = setTimeout(() => (toast.style.opacity = "0"), NOTICE_MS);
  };

  const sections = Object.fromEntries(
    Object.entries(SECTIONS).flatMap(([id, selector]) => {
      const match = document.querySelector(selector);
      if (!match) return [];
      const section = match.closest("section") || match;
      section.id ||= id;
      section.style.scrollMarginTop = HEADER_OFFSET;
      return [[id, section]];
    })
  );

  document.querySelectorAll('a[href^="/"], a[href="#"]').forEach((link) => {
    const href = link.getAttribute("href");
    // A bare "#" means home, except on the placeholder social icons.
    const id = href === "#" && !link.closest(".socials") ? "top" : TARGETS[href];
    // A link to the section it already sits in would look dead, so explain instead.
    const target = id && (sections[id] || document.getElementById(id));
    const hasTarget = target && (id === "top" || !target.contains(link));
    link.setAttribute("href", hasTarget ? `#${target.id}` : "#");
    link.addEventListener("click", (event) => {
      if (hasTarget) return;
      event.preventDefault();
      notify(PAGE_NOTICE);
    });
  });

  // Close the mobile menu after any menu link, including plain #section links.
  const nav = document.querySelector(".nav");
  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) nav.classList.remove("open");
  });

  // Assigning onsubmit also replaces any inline handler on a form.
  document.querySelectorAll(".form, .contact-form").forEach((form) => {
    form.onsubmit = (event) => {
      event.preventDefault();
      form.reset();
      notify(FORM_NOTICE);
    };
  });

  // Version 2 ships a placeholder menu button, so give it a working dropdown.
  const menuButton = document.querySelector(".mobile-menu");
  if (menuButton) {
    const style = document.createElement("style");
    style.textContent =
      "@media(max-width:760px){.nav.open{display:flex;position:absolute;left:0;right:0;top:100%;" +
      "flex-direction:column;gap:14px;padding:18px 22px;background:#fff;border-bottom:1px solid #e7eaf0}}";
    document.head.append(style);
    menuButton.onclick = () => nav.classList.toggle("open");
  }
})();
