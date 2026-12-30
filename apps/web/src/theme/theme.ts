export const THEME_PREFERENCES = ["light", "dark", "system"] as const;
export type ThemePreference = (typeof THEME_PREFERENCES)[number];
export type EffectiveTheme = "light" | "dark";

const STORAGE_KEY = "theme";

let preference: ThemePreference = "system";
let mediaQuery: MediaQueryList | null = null;
let initialized = false;

function systemTheme(): EffectiveTheme {
  mediaQuery ??= window.matchMedia("(prefers-color-scheme: dark)");
  return mediaQuery.matches ? "dark" : "light";
}

function readStoredPreference(): ThemePreference {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return THEME_PREFERENCES.find((value) => value === stored) ?? "system";
  } catch {
    // Storage can be unavailable (private browsing); fall back to system.
    return "system";
  }
}

function applyTheme(): void {
  const effective: EffectiveTheme =
    preference === "system" ? systemTheme() : preference;
  document.documentElement.dataset.theme = effective;
}

function handleSystemChange(): void {
  if (preference === "system") {
    applyTheme();
  }
}

export function getThemePreference(): ThemePreference {
  return preference;
}

export function setThemePreference(next: ThemePreference): void {
  preference = next;
  try {
    localStorage.setItem(STORAGE_KEY, next);
  } catch (error) {
    // Keep the in-memory choice even when persistence is unavailable.
    console.warn(
      "theme: preference not persisted (storage unavailable)",
      error,
    );
  }
  applyTheme();
}

export function initTheme(): void {
  if (initialized) {
    return;
  }
  initialized = true;
  mediaQuery ??= window.matchMedia("(prefers-color-scheme: dark)");
  mediaQuery.addEventListener("change", handleSystemChange);
  preference = readStoredPreference();
  applyTheme();
}
