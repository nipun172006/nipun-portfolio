import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="site-footer shell">
      <p>© 2026 Nipun Patel Thumu</p>
      <p>Backend · Applied AI · Full stack</p>
      <Link href="/projects">View all projects →</Link>
    </footer>
  );
}

