(() => {
  const header = document.querySelector(".site-header");
  const inner = document.querySelector(".header-inner");
  const menu = document.getElementById("site-menu");
  const button = document.querySelector(".menu-button");
  if (!header || !inner || !menu || !button) return;

  const hasPopover = Object.hasOwn(HTMLElement.prototype, "popover");
  let lastWidth = inner.clientWidth;

  const setWide = (wide) => {
    const wasOpen = hasPopover ? menu.matches(":popover-open") : menu.classList.contains("is-open");
    header.classList.toggle("is-wide", wide);
    if (wide) {
      if (hasPopover) menu.removeAttribute("popover");
      menu.classList.add("is-inline");
      menu.classList.remove("is-open");
    } else {
      menu.classList.remove("is-inline");
      if (hasPopover) {
        menu.setAttribute("popover", "auto");
        if (wasOpen && typeof menu.showPopover === "function") menu.showPopover();
      }
    }
  };

  const measure = (force) => {
    const width = inner.clientWidth;
    if (!force && !header.classList.contains("is-wide") && width <= lastWidth) {
      lastWidth = width;
      return;
    }
    lastWidth = width;
    header.classList.add("is-measuring", "is-wide");
    const fits = inner.scrollWidth <= inner.clientWidth + 1;
    setWide(fits);
    requestAnimationFrame(() => header.classList.remove("is-measuring"));
  };

  const ro = new ResizeObserver(() => measure(false));
  ro.observe(header);
  ro.observe(menu);
  measure(true);
  document.fonts?.ready?.then(() => measure(true));

  if (!hasPopover) {
    button.addEventListener("click", () => {
      if (header.classList.contains("is-wide")) return;
      const open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", (event) => {
      if (header.classList.contains("is-wide")) return;
      if (!header.contains(event.target)) {
        menu.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        menu.classList.remove("is-open");
        button.setAttribute("aria-expanded", "false");
      }
    });
  } else {
    menu.addEventListener("toggle", () => {
      button.setAttribute("aria-expanded", menu.matches(":popover-open") ? "true" : "false");
    });
  }
})();
