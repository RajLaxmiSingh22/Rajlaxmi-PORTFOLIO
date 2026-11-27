export function initNavigation() {
  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-links");
  const themeToggle = document.querySelector(".theme-toggle");
  const siteHeader = menuToggle.closest(".site-header");
  let bodyOverflowBeforeOpen = "";

  function closeMenu(restoreFocus = false) {
    if (navMenu.classList.contains("open")) {
      navMenu.classList.remove("open");
      siteHeader.classList.remove("menu-open");
      document.body.style.overflow = bodyOverflowBeforeOpen;
    }
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    if (restoreFocus) menuToggle.focus();
  }

  menuToggle.addEventListener("click", () => {
    if (navMenu.classList.contains("open")) {
      closeMenu();
      return;
    }
    bodyOverflowBeforeOpen = document.body.style.overflow;
    navMenu.classList.add("open");
    siteHeader.classList.add("menu-open");
    document.body.style.overflow = "hidden";
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Close menu");
    navMenu.querySelector("a")?.focus();
  });

  navMenu.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && navMenu.classList.contains("open")) {
      closeMenu(true);
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...navMenu.querySelectorAll("a, button")];
    if (!focusable.length) return;
    if (event.shiftKey && document.activeElement === focusable[0]) {
      event.preventDefault();
      focusable.at(-1).focus();
    } else if (!event.shiftKey && document.activeElement === focusable.at(-1)) {
      event.preventDefault();
      focusable[0].focus();
    }
  });

  navMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => closeMenu()));

  function applyTheme(theme) {
    document.body.classList.toggle("light", theme === "light");
    try { localStorage.setItem("theme", theme); } catch {}
    const targetTheme = theme === "light" ? "dark" : "light";
    themeToggle.textContent = theme === "light" ? "☾" : "☀";
    themeToggle.setAttribute("aria-label", `Switch to ${targetTheme} theme`);
    themeToggle.title = `Switch to ${targetTheme} theme`;
  }

  let savedTheme = "dark";
  try {
    savedTheme = localStorage.getItem("theme") ||
      (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  } catch {}
  applyTheme(savedTheme);
  themeToggle.addEventListener("click", () => {
    const next = document.body.classList.contains("light") ? "dark" : "light";
    applyTheme(next);
    window.showToast?.(`theme set to ${next}`);
  });
}
