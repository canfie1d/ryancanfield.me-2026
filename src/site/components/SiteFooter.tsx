import { PLAY_BASE } from "~/play/paths";
import { ThemeSwitch } from "./ThemeSwitch";

export function SiteFooter() {
  return (
    <footer className="site-footer wrap">
      <a href="https://www.linkedin.com/in/ryanmcanfield">LinkedIn</a>
      <a href="https://github.com/canfie1d">GitHub</a>
      {/* A full page load on purpose: the playground has its own global styles. */}
      <a
        href={PLAY_BASE}
        rel="nofollow"
      >
        Playground
      </a>
      <ThemeSwitch />
    </footer>
  );
}
