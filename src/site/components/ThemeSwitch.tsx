import { currentTheme, setTheme } from "~/site/theme";

/**
 * Both icons are always in the HTML and CSS shows the right one, so server and
 * browser HTML match whatever the theme.
 */
export function ThemeSwitch() {
  return (
    <button
      type="button"
      className="theme-switch"
      aria-label="Switch light or dark mode"
      title="Switch light or dark mode"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      <svg className="icon-moon" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
      </svg>
      <svg className="icon-sun" viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </svg>
    </button>
  );
}
