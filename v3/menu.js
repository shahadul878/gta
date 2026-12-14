// Mobile menu button and submenu toggles. Desktop also opens submenus on hover and focus.
(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  const items = [...document.querySelectorAll(".has-sub")];

  const setOpen = (item, isOpen) => {
    item.classList.toggle("open", isOpen);
    item.querySelector(".sub-toggle").setAttribute("aria-expanded", String(isOpen));
  };

  items.forEach((item) => {
    item.querySelector(".sub-toggle").addEventListener("click", () => {
      const isOpen = !item.classList.contains("open");
      items.forEach((other) => setOpen(other, other === item && isOpen));
    });
  });

  // The nav's class can also be cleared elsewhere, so mirror it onto the button.
  new MutationObserver(() => {
    toggle.setAttribute("aria-expanded", String(nav.classList.contains("open")));
  }).observe(nav, { attributes: true, attributeFilter: ["class"] });

  toggle.addEventListener("click", () => nav.classList.toggle("open"));

  const closeAll = () => {
    items.forEach((item) => setOpen(item, false));
    nav.classList.remove("open");
  };

  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    closeAll();
    document.activeElement.blur();
  });

  document.addEventListener("click", (event) => {
    if (!event.target.closest(".site-header") || event.target.closest(".nav a")) closeAll();
  });
})();
