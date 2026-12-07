import { Link } from "@tanstack/react-router";

/** A floating bar that stays over the page as it scrolls. */
export function SiteHeader({ showWriting }: { showWriting: boolean }) {
  return (
    <div className="header-dock">
      <header className="site-header">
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
    </div>
  );
}
