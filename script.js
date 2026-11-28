(() => {
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  if (!themeToggle) {
    return;
  }

  // ปรับข้อความบนปุ่มสลับโหมดสว่าง/มืดได้ที่นี่
  const LABELS = {
    light: "โหมดมืด",
    dark: "โหมดสว่าง",
  };

  function applyTheme(theme) {
    root.setAttribute("data-bs-theme", theme);
    const isDark = theme === "dark";
    themeToggle.textContent = isDark ? LABELS.dark : LABELS.light;
    themeToggle.setAttribute("aria-pressed", String(isDark));
  }

  applyTheme(root.getAttribute("data-bs-theme") === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-bs-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
  });
})();
