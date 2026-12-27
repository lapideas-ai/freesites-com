import type { ReactNode } from "react";
import Link from "next/link";

export function LegalChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <header
        style={{
          background: "#1a2f4a",
          color: "#fff",
          padding: "14px 24px",
        }}
      >
        <div
          style={{
            maxWidth: 820,
            margin: "0 auto",
            display: "flex",
            justifyContent: "space-between",
            gap: 16,
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <Link href="/" style={{ color: "#fff", fontWeight: 900, textDecoration: "none", fontSize: 22 }}>
            <span style={{ color: "#5ba3e0" }}>Free</span>Sites
          </Link>
          <nav aria-label="Main navigation" style={{ display: "flex", gap: 16, flexWrap: "wrap" }}>
            <Link href="/submit" style={{ color: "#d6e4f5", fontWeight: 700, textDecoration: "none" }}>
              Submit a FREE site
            </Link>
            <Link href="/" style={{ color: "#d6e4f5", fontWeight: 700, textDecoration: "none" }}>
              Home
            </Link>
          </nav>
        </div>
      </header>
      {children}
      <footer
        style={{
          borderTop: "1px solid #c9c7bf",
          padding: "24px",
          textAlign: "center",
          fontSize: 13,
        }}
      >
        <div style={{ display: "flex", justifyContent: "center", gap: 16, flexWrap: "wrap" }}>
          <Link href="/submit">Submit a FREE site</Link>
          <Link href="/privacy">Privacy Policy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
          <Link href="/start-a-business">Start a Business</Link>
          <Link href="/cluetips">ClueTips</Link>
          <a href="mailto:admin@freesites.com">Contact</a>
        </div>
        <p style={{ marginTop: 12 }}>© 2026 FreeSites.com LLC · 124 Dan Troy Dr., Buffalo, NY 14221</p>
      </footer>
    </>
  );
}
