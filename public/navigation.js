(() => {
  const root = document.documentElement;
  const legacy = new Set(["expertises", "parcours", "methode", "contact"]);
  const menu = document.querySelector(".mobile-menu");
  const themeButton = document.querySelector("[data-theme-button]");
  const pathFor = { en: "/", fr: "/fr/", es: "/es/" };

  function viewFromHash() {
    const fragment = location.hash.slice(1);
    const available = root.dataset.visibleSpaces.split(" ");
    if (fragment === "journey") return "journey";
    if (fragment === "main") return root.dataset.view || "home";
    if (available.includes("presentation") && (fragment === "presentation" || legacy.has(fragment))) return "presentation";
    if (available.includes("nautic-development") && fragment === "nautic-development") return "nautic-development";
    return "home";
  }

  function syncView(focus) {
    const view = viewFromHash();
    const fragment = location.hash.slice(1);
    const preservedHash = fragment === "journey" || fragment === "presentation" || fragment === "nautic-development" || legacy.has(fragment)
      ? location.hash
      : "";
    root.dataset.view = view;
    for (const link of document.querySelectorAll("[data-space-link]")) {
      if (link.dataset.spaceLink === view) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
    for (const link of document.querySelectorAll("[data-locale-link]")) {
      link.href = pathFor[link.dataset.localeLink] + preservedHash;
    }
    if (menu) menu.open = false;
    if (focus) {
      if (location.hash === "#main") {
        document.getElementById("main")?.focus({ preventScroll: true });
        return;
      }
      const heading = document.getElementById(view === "journey" ? "journey-title" : view === "home" ? "home-title" : view === "presentation" ? "presentation-title" : "nautic-title");
      heading?.focus({ preventScroll: true });
      if (legacy.has(location.hash.slice(1))) {
        document.getElementById(location.hash.slice(1))?.scrollIntoView();
      } else {
        scrollTo({ top: 0, behavior: "instant" });
      }
    }
  }

  function syncTheme() {
    themeButton?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
  }

  themeButton?.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("champly-theme", root.dataset.theme); } catch {}
    syncTheme();
  });
  for (const link of document.querySelectorAll("[data-nautic-target]")) {
    link.addEventListener("click", (event) => {
      const target = document.getElementById(link.dataset.nauticTarget);
      if (!target || root.dataset.view !== "nautic-development") return;
      event.preventDefault();
      target.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth", block: "start" });
      target.focus({ preventScroll: true });
    });
  }
  addEventListener("hashchange", () => syncView(true));
  syncView(false);
  syncTheme();
  if (legacy.has(location.hash.slice(1))) {
    requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
  }
})();
