(() => {
  "use strict";
  const views = [...document.querySelectorAll("main > .view")];
  const byId = new Map(views.map(view => [view.id, view]));
  const links = [...document.querySelectorAll("a[data-view]")];
  const pageTitle = "Shauryalok Upadhyay · Software Developer & Author";
  let active;
  function route() {
    const key = window.location.hash.slice(1);
    if (key === "main") return active || "home";
    if (key === "demo" || key === "demo-title") return "evidence-desk";
    return byId.has(key) ? key : "home";
  }
  function show(focus) {
    const next = route();
    const changed = active !== next;
    views.forEach(view => { view.hidden = view.id !== next; });
    links.forEach(link => {
      if (link.dataset.view === next && (link.closest("nav") || link.classList.contains("wordmark"))) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
    active = next;
    const heading = byId.get(next).querySelector("[data-focus]");
    document.title = next === "home" ? pageTitle : heading.innerText.trim().replace(/\s+/g, " ").replace(/\.$/, "") + " · Shauryalok Upadhyay";
    if (changed && focus && window.location.hash !== "#main") {
      window.scrollTo(0, 0);
      heading.focus({ preventScroll: true });
    }
  }
  addEventListener("hashchange", () => show(true));
  show(false);
})();
