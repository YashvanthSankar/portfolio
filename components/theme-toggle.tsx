"use client";

import { useEffect, useSyncExternalStore } from "react";

type Theme = "light" | "dark";

const listeners = new Set<() => void>();
const notify = () => listeners.forEach((fn) => fn());

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

function current(): Theme {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

/** Keep the browser chrome (theme-color) in step with the page. */
export function syncThemeColor() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (meta) meta.content = current() === "light" ? "#ffffff" : "#000000";
}

/** Flip the theme and remember it. Also used by the command menu. */
export function toggleTheme() {
  const next: Theme = current() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  syncThemeColor();
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* private mode — the attribute still holds for this visit */
  }
  notify();
}

/**
 * Light / dark switch. The choice is written to `data-theme` on <html>
 * and to localStorage; the inline script in app/layout.tsx replays it
 * before first paint so there is no flash. With no stored choice the
 * site is black.
 */
export function ThemeToggle() {
  /* `null` on the server and during hydration, so the label never lies. */
  const theme = useSyncExternalStore(subscribe, current, () => null);
  useEffect(syncThemeColor, []);

  const next = theme === "dark" ? "Light" : "Dark";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={`Switch to ${next.toLowerCase()} theme`}
      title={`${next} theme`}
      className="nav-link"
    >
      {theme === null ? "Theme" : next}
    </button>
  );
}
