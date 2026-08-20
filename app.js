// app.js - Theme system for Grade Calculator
// Multiple themes: dark (default), purple, ocean, sunset, forest

const THEMES = [
  { id: 'dark',   label: '🌙 Dark',    icon: '🌙' },
  { id: 'purple', label: '💜 Purple',  icon: '💜' },
  { id: 'ocean',  label: '🌊 Ocean',   icon: '🌊' },
  { id: 'sunset', label: '🌅 Sunset',  icon: '🌅' },
  { id: 'forest', label: '🌿 Forest',  icon: '🌿' },
];

let currentThemeIndex = 0;

/**
 * Apply a specific theme by ID.
 */
function applyTheme(themeId) {
  document.documentElement.setAttribute('data-theme', themeId);
  localStorage.setItem('theme', themeId);
  currentThemeIndex = THEMES.findIndex(t => t.id === themeId);
  if (currentThemeIndex === -1) currentThemeIndex = 0;
  updateThemeButton();
}

/**
 * Cycle to the next theme.
 */
function toggleTheme() {
  currentThemeIndex = (currentThemeIndex + 1) % THEMES.length;
  const nextTheme = THEMES[currentThemeIndex];
  applyTheme(nextTheme.id);
}

/**
 * Update the toggle button label to show the NEXT theme.
 */
function updateThemeButton() {
  const btn = document.getElementById('themeToggle');
  if (!btn) return;
  const nextIndex = (currentThemeIndex + 1) % THEMES.length;
  const next = THEMES[nextIndex];
  btn.textContent = next.label;
}

/**
 * Apply the stored theme on page load.
 */
function applyStoredTheme() {
  const stored = localStorage.getItem('theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const themeId = stored || (prefersDark ? 'dark' : 'dark');
  applyTheme(themeId);
}

// Auto-apply on script load (runs before window.onload too)
applyStoredTheme();
