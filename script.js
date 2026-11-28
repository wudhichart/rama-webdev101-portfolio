const themeToggleButton = document.getElementById("theme-toggle");
const rootElement = document.documentElement;

function updateThemeButton(currentTheme) {
  if (!themeToggleButton) return;

  const isDark = currentTheme === "dark";
  /* แก้ไขข้อความบนปุ่มสลับโหมดสว่าง/มืดได้ที่นี่ */
  themeToggleButton.textContent = isDark ? "โหมดสว่าง" : "โหมดมืด";
  themeToggleButton.setAttribute("aria-pressed", String(isDark));
}

if (themeToggleButton) {
  themeToggleButton.addEventListener("click", () => {
    const currentTheme = rootElement.getAttribute("data-bs-theme") === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";

    rootElement.setAttribute("data-bs-theme", nextTheme);
    updateThemeButton(nextTheme);
  });

  updateThemeButton(rootElement.getAttribute("data-bs-theme") || "light");
}
