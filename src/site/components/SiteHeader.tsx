import { Link } from "@tanstack/react-router";
import { RESUME_URL } from "~/site/content/home";

export function SiteHeader({ showWriting }: { showWriting: boolean }) {
  return (
    <header className="site-header wrap">
      <Link to="/" className="site-name">
        Ryan Canfield
      </Link>
      <nav aria-label="Main">
        <Link to="/work">Work</Link>
        <Link to="/experience">Experience</Link>
        <Link to="/about">About</Link>
        {showWriting && <Link to="/writing">Writing</Link>}
        <a href={RESUME_URL}>Resume</a>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}
