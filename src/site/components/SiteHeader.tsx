import { Link } from "@tanstack/react-router";

/** Section links until the Work, Experience and About pages exist. */
export function SiteHeader() {
  return (
    <header className="site-header wrap">
      <Link
        to="/"
        className="site-name"
      >
        Ryan Canfield
      </Link>
      <nav aria-label="Main">
        <a href="/#work">Work</a>
        <a href="/#projects">Projects</a>
        <a href="/#leadership">Leadership</a>
      </nav>
    </header>
  );
}
