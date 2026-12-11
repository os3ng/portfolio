const root = document.documentElement;
const toggle = document.querySelector("[data-theme-toggle]");
const themeColor = document.querySelector('meta[name="theme-color"]');

function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // The current page still responds when browser storage is unavailable.
  }
}

function setTheme(theme) {
  root.dataset.theme = theme;
  const isLight = theme === "light";
  toggle.textContent = isLight ? "☾" : "☀";
  toggle.setAttribute("aria-label", isLight ? "Switch to dark theme" : "Switch to light theme");
  themeColor.content = isLight ? "#f3f0f8" : "#090d16";
}

setTheme(root.dataset.theme === "light" ? "light" : "dark");
toggle.hidden = false;
toggle.addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  setTheme(next);
  remember("portfolio-theme", next);
});

const motion = document.querySelector(".motion");
if (motion) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function updateMotionControl() {
    const paused = root.dataset.motion === "paused";
    const label = paused ? "Resume background animation" : "Pause background animation";
    motion.hidden = reducedMotion.matches;
    motion.textContent = paused ? "▷" : "Ⅱ";
    motion.setAttribute("aria-label", label);
    motion.title = label;
  }

  updateMotionControl();
  reducedMotion.addEventListener("change", updateMotionControl);
  motion.addEventListener("click", () => {
    const next = root.dataset.motion === "paused" ? "playing" : "paused";
    root.dataset.motion = next;
    remember("portfolio-motion", next);
    updateMotionControl();
  });
}

const filters = document.querySelector(".filters");
if (filters) {
  const buttons = Array.from(filters.querySelectorAll("[data-filter]"));
  const entries = Array.from(document.querySelectorAll("[data-entry]"));
  const status = document.querySelector("[data-filter-status]");
  filters.hidden = false;

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.setAttribute("aria-pressed", String(item === button)));
      entries.forEach((entry) => {
        entry.hidden = button.dataset.filter !== "all" && entry.dataset.entry !== button.dataset.filter;
      });
      const count = entries.filter((entry) => !entry.hidden).length;
      status.textContent = count === 1 ? "1 entry shown" : `${count} entries shown`;
    });
  });
}
