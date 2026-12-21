(() => {
  "use strict";

  const root = document.documentElement;
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const valid = (value) => ["auto", "dark", "light"].includes(value);

  function readPreference() {
    try {
      const shared = localStorage.getItem("kanba-theme");
      if (valid(shared)) return shared;
      const legacy = localStorage.getItem("theme");
      const oldFF = localStorage.getItem("ffmt5-theme");
      const value = valid(legacy) && legacy !== "auto" ? legacy : oldFF || legacy || "auto";
      return valid(value) ? value : "auto";
    } catch {
      return "auto";
    }
  }

  let preference = readPreference();
  let control = null;

  function resolved() {
    return preference === "auto" ? (media.matches ? "dark" : "light") : preference;
  }

  function savePreference() {
    try {
      localStorage.setItem("kanba-theme", preference);
      localStorage.setItem("ffmt5-theme", preference);
      localStorage.setItem("theme", resolved());
    } catch {}
  }

  function updateControl() {
    if (!control) return;
    const mode = resolved();
    const labels = {
      auto: document.documentElement.lang === "ar" ? "تلقائي" : "Auto",
      dark: document.documentElement.lang === "ar" ? "داكن" : "Dark",
      light: document.documentElement.lang === "ar" ? "فاتح" : "Light"
    };
    const icons = { auto: "◐", dark: "☾", light: "☀" };
    control.textContent = icons[preference] + " " + labels[preference];
    control.title = document.documentElement.lang === "ar"
      ? "المظهر الحالي: " + labels[preference] + " · اضغط للتبديل"
      : "Appearance: " + labels[preference] + " · Click to change";
    control.setAttribute("aria-label", control.title);
    control.setAttribute("aria-pressed", String(preference !== "auto"));
    control.dataset.mode = preference;
  }

  function applyTheme(save = false) {
    const mode = resolved();
    root.dataset.theme = mode;
    root.style.colorScheme = mode;
    if (document.body) {
      document.body.dataset.theme = mode;
      document.body.classList.toggle("light-theme", mode === "light");
      document.body.classList.toggle("dark-theme", mode === "dark");
      document.body.classList.toggle("theme-light", mode === "light");
      document.body.classList.toggle("theme-dark", mode === "dark");
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = mode === "light" ? "#E8E1D5" : "#1B2936";
    updateControl();
    if (save) savePreference();
  }

  function mountThemeControl() {
    if (document.getElementById("kanba-theme-control")) return;
    control = document.createElement("button");
    control.type = "button";
    control.id = "kanba-theme-control";
    control.className = "kanba-theme-control";
    control.addEventListener("click", () => {
      preference = preference === "auto" ? "dark" : preference === "dark" ? "light" : "auto";
      applyTheme(true);
    });

    const toolbar = document.querySelector(".site-tools");
    if (toolbar) {
      toolbar.appendChild(control);
      control.classList.add("in-toolbar");
    } else {
      document.body.appendChild(control);
    }
    updateControl();
  }

  function pageKey() {
    const parts = location.pathname.toLowerCase().split("/").filter(Boolean);
    let key = parts.length ? parts[parts.length - 1].replace(/\.html$/, "") : "index";
    if (key === "index") key = parts.length > 1 ? parts[parts.length - 2] : "index";
    if (key === "ffmt5") key = "funded";
    return key || "index";
  }

  function safeHref(raw) {
    const value = String(raw || "#").trim();
    if (/^(https?:)?\/\//i.test(value) || /^(mailto:|tel:|#)/i.test(value)) return value;
    return "/" + value.replace(/^\/+/, "");
  }

  async function mountFooter() {
    let host = document.getElementById("footer");
    if (!host) {
      host = document.createElement("div");
      host.id = "footer";
      document.body.appendChild(host);
    }
    host.classList.add("kanba-footer-host");
    try {
      const response = await fetch("/js/footer.json", { cache: "force-cache" });
      if (!response.ok) throw new Error("footer.json unavailable");
      const data = await response.json();
      if (!Array.isArray(data.tabs)) throw new Error("Invalid footer data");

      const footer = document.createElement("footer");
      footer.className = "kanba-footer";
      const content = document.createElement("div");
      content.className = "kanba-footer-content";
      const tabs = document.createElement("nav");
      tabs.className = "kanba-footer-tabs";
      tabs.setAttribute("aria-label", "Site navigation");

      const current = pageKey();
      for (const item of data.tabs) {
        const link = document.createElement("a");
        link.className = "kanba-footer-link";
        const external = Boolean(item.external) || /^https?:\\/\\//i.test(String(item.url || ""));
        link.href = safeHref(item.url);
        link.textContent = String(item.label || "");
        link.dataset.page = String(item.page || "").toLowerCase();
        if (item.external || /^https?:\/\//i.test(link.href)) {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
        if (link.dataset.page === current || (current === "ffmt5" && link.dataset.page === "funded")) {
          link.classList.add("active");
          link.setAttribute("aria-current", "page");
        }
        tabs.appendChild(link);
      }

      const copyright = document.createElement("div");
      copyright.className = "kanba-footer-copy";
      copyright.textContent = String(data.copyright || "");
      const welcome = document.createElement("div");
      welcome.className = "kanba-footer-welcome";
      welcome.textContent = String(data.welcome || "");

      content.append(tabs, copyright, welcome);
      footer.appendChild(content);
      host.replaceChildren(footer);
    } catch (error) {
      console.warn("Kanba footer:", error);
    }
  }

  applyTheme();
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => {
      mountThemeControl();
      mountFooter();
      applyTheme();
    }, { once: true });
  } else {
    mountThemeControl();
    mountFooter();
    applyTheme();
  }

  media.addEventListener?.("change", () => {
    if (preference === "auto") applyTheme();
  });
  window.addEventListener("storage", (event) => {
    if (event.key === "kanba-theme" && valid(event.newValue)) {
      preference = event.newValue;
      applyTheme();
      savePreference();
    }
  });
})();