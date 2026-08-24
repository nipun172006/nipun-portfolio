import Link from "next/link";
import { profile } from "../data/profile";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="shell footer-top">
        <div>
          <p className="footer-kicker">The next system starts with a conversation.</p>
          <h2>Build carefully.<br /><em>Keep moving.</em></h2>
        </div>
        <nav className="footer-links" aria-label="Footer links">
          <Link href="/projects">All projects <span aria-hidden="true">↗</span></Link>
          {profile.resumePath && <a href={profile.resumePath} download="Nipun_Patel_Thumu_Resume.pdf">Résumé <span aria-hidden="true">↓</span></a>}
          <a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
        </nav>
      </div>
      <div className="shell footer-bottom">
        <p>© 2026 Nipun Patel Thumu</p>
        <p>Backend · Applied AI · Full stack</p>
        <span>Hyderabad ↔ Bengaluru</span>
      </div>
      <div className="footer-word" aria-hidden="true">NIPUN</div>
    </footer>
  );
}
