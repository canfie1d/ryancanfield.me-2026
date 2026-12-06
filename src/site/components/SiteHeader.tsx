import { Link } from "@tanstack/react-router";

export function SiteHeader({ showWriting }: { showWriting: boolean }) {
  return (
    <header className="site-header wrap">
      <Link to="/" className="site-name">
        Ryan Canfield
      </Link>
      <nav aria-label="Main">
        <Link to="/work">Work</Link>
        <Link to="/experience">Experience</Link>
        {showWriting && <Link to="/writing">Writing</Link>}
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
