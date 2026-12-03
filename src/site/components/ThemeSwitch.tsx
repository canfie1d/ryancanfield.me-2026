import { currentTheme, setTheme } from "~/site/theme";

/** The label stays the same in both themes, so server and browser HTML always match. */
export function ThemeSwitch() {
  return (
    <button
      type="button"
      className="theme-switch"
      onClick={() => setTheme(currentTheme() === "dark" ? "light" : "dark")}
    >
      Switch light or dark
    </button>
  );
}
