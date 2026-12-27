import type { Metadata } from "next";
import Link from "next/link";
import { SubmitFreeSiteForm } from "@/components/submit-free-site-form";
import { JsonLd } from "@/components/json-ld";
import {
  SITE_URL,
  SUBMIT_FAQS,
  breadcrumbJsonLd,
  faqJsonLd,
  graphJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";
import "./submit.css";

export const metadata: Metadata = {
  title: "Submit a FREE site",
  description:
    "Submit a FREE site to FreeSites so it can be reviewed and added. Send the site URL, what is FREE about it, and an optional email.",
  alternates: { canonical: `${SITE_URL}/submit` },
  openGraph: {
    title: "Submit a FREE site | FreeSites",
    description:
      "Submit a FREE site to FreeSites so it can be reviewed and added to the hub.",
    url: `${SITE_URL}/submit`,
  },
};

export default function SubmitPage() {
  return (
    <div className="submit-page">
      <JsonLd
        data={graphJsonLd([
          organizationJsonLd(),
          websiteJsonLd(),
          softwareApplicationJsonLd(),
          breadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Submit a FREE site", path: "/submit" },
          ]),
          faqJsonLd(SUBMIT_FAQS, `${SITE_URL}/submit#faq`),
          {
            "@type": "WebPage",
            "@id": `${SITE_URL}/submit#webpage`,
            url: `${SITE_URL}/submit`,
            name: "Submit a FREE site",
            description:
              "Submit a FREE site to FreeSites so it can be reviewed and added. Send the site URL, what is FREE about it, and an optional email.",
            isPartOf: { "@id": `${SITE_URL}/#website` },
          },
        ])}
      />
      <header className="submit-nav">
        <div className="shell">
          <Link className="submit-wordmark" href="/" aria-label="FreeSites home">
            <span>Free</span>Sites
          </Link>
          <nav aria-label="Main navigation">
            <Link href="/submit">Submit a FREE site</Link>
            <a className="nav-cta" href="https://start.freesites.com/partner?src=submit">
              Start FREE
            </a>
          </nav>
        </div>
      </header>

      <main className="submit-main" id="main">
        <h1>Submit a FREE site</h1>
        <p className="submit-lead">
          Submit a FREE site to FreeSites so it can be reviewed and added to the hub. Share the site URL and what is FREE about it. Email is optional. FreeSites is a FREE website builder and hub for people starting a Main Street business.
        </p>
        <SubmitFreeSiteForm />

        <section className="submit-faq" id="faq">
          <h2>Questions about submitting a FREE site</h2>
          {SUBMIT_FAQS.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>
      </main>

      <footer className="submit-footer">
        <div className="shell">
          <Link className="submit-wordmark" href="/" style={{ color: "#1a2f4a" }}>
            <span>Free</span>Sites
          </Link>
          <p>© 2026 FreeSites.com LLC · 124 Dan Troy Dr., Buffalo, NY 14221 · admin@freesites.com</p>
          <div className="flinks">
            <Link href="/submit">Submit a FREE site</Link>
            <Link href="/privacy">Privacy Policy</Link>
            <Link href="/terms">Terms</Link>
            <Link href="/affiliate-disclosure">Affiliate Disclosure</Link>
            <Link href="/start-a-business">Start a Business</Link>
            <Link href="/cluetips">ClueTips</Link>
            <a href="mailto:admin@freesites.com">Contact</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
