import { Link } from "@tanstack/react-router";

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
        <Link to="/work">Work</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
