import { Link } from "@tanstack/react-router";
import { ThemeSwitch } from "./ThemeSwitch";

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link
        to="/"
        className="site-name"
      >
        Ryan Canfield
      </Link>
      <ThemeSwitch />
    </header>
  );
}
