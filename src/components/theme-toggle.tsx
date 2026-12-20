"use client";

import { Icon } from "./icons";

/** Runs before paint (inlined in <head>) so the saved theme applies without a flash. */
export const themeScript = `try{var t=localStorage.getItem("theme");if(t==="dark"||(!t&&matchMedia("(prefers-color-scheme: dark)").matches))document.documentElement.classList.add("dark")}catch(e){}`;

export function ThemeToggle() {
  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    localStorage.setItem("theme", dark ? "dark" : "light");
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="rounded-md p-2 text-fg-muted hover:bg-bg-muted hover:text-fg"
    >
      <Icon name="sun" className="hidden dark:block" />
      <Icon name="moon" className="block dark:hidden" />
    </button>
  );
}
