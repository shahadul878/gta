// Client preview only: the other pages and the form backend do not exist yet.
// Remove the <script> tag for preview.js when building the real site.
(() => {
  const SECTIONS = {
    top: "body",
    about: ".why-grid",
    services: ".services-grid",
    opportunities: ".featured",
    process: ".process",
    resources: ".resources",
    contact: ".contact",
  };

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
    Object.entries(SECTIONS).map(([id, selector]) => {
      const match = document.querySelector(selector);
      const section = match.closest("section") || match;
      section.id = id;
      section.style.scrollMarginTop = HEADER_OFFSET;
      return [id, section];
    })
  );

  document.querySelectorAll('a[href^="/"], a[href="#"]').forEach((link) => {
    const id = TARGETS[link.getAttribute("href")];
    // A link to the section it already sits in would look dead, so explain instead.
    const hasTarget = id && (id === "top" || !sections[id].contains(link));
    link.setAttribute("href", hasTarget ? `#${id}` : "#");
    link.addEventListener("click", (event) => {
      document.querySelector(".nav").classList.remove("open");
      if (hasTarget) return;
      event.preventDefault();
      notify(PAGE_NOTICE);
    });
  });

  document.querySelector(".form").addEventListener("submit", (event) => {
    event.preventDefault();
    event.target.reset();
    notify(FORM_NOTICE);
  });
})();
