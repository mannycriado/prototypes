"use client";

import { useSyncExternalStore } from "react";
import { tokens } from "@/design/tokens";

const storageKey = tokens.theme.storageKey;

function subscribe(onStoreChange: () => void) {
  function onStorage(event: StorageEvent) {
    if (event.key !== storageKey) return;
    const next = event.newValue === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-mc", next);
    onStoreChange();
  }

  window.addEventListener("mc-theme", onStoreChange);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener("mc-theme", onStoreChange);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  return document.documentElement.getAttribute("data-mc") === "light" ? "light" : "dark";
}

function getServerSnapshot() {
  return "dark" as const;
}

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const light = theme === "light";

  function toggle() {
    const next = getSnapshot() === "light" ? "dark" : "light";
    document.documentElement.setAttribute("data-mc", next);
    try {
      localStorage.setItem(storageKey, next);
    } catch {
      // Storage can be blocked. The attribute still applies for this visit.
    }
    window.dispatchEvent(new Event("mc-theme"));
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={light}
      className="squircle inline-flex h-[var(--btn-h-sm)] items-center rounded-[var(--btn-r-sm)] border border-line bg-fill px-4 font-ui text-label font-semibold text-ink transition-colors duration-fast ease-settle hover:border-line-strong focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-chili"
    >
      <span className="light:hidden">Dark</span>
      <span className="hidden light:inline">Light</span>
    </button>
  );
}
