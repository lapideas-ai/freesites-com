/* eslint-disable @next/next/no-html-link-for-pages */
import type { Metadata } from "next";
import "../sites-v3.css";
import { LegalChrome } from "@/components/legal-chrome";
import { JsonLd } from "@/components/json-ld";
import { breadcrumbJsonLd, graphJsonLd, organizationJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Affiliate Disclosure",
  description: "Affiliate Disclosure for FreeSites.com LLC.",
  alternates: { canonical: "https://freesites.com/affiliate-disclosure" },
};


export default function AffiliateDisclosure(){return <LegalChrome><JsonLd data={graphJsonLd([organizationJsonLd(), breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Affiliate Disclosure", path: "/affiliate-disclosure" }])])} /><main className="legal-page"><div className="legal-page-inner"><a className="wordmark" href="/"><span>Free</span>Sites</a><p className="section-num">AFFILIATE DISCLOSURE</p><h1>Affiliate Disclosure</h1><p>FreeSites.com LLC believes the best tools are the ones that help you get the best result—not necessarily the ones that pay us.</p><p>Some links on FreeSites.com may be affiliate or referral links. If you click one of these links, sign up for a service, or make a purchase, FreeSites.com LLC may receive a referral fee or commission. There is generally no additional cost to you.</p><p>Affiliate relationships do not determine which tools, platforms, products, or services FreeSites.com LLC evaluates, discusses, or recommends. Website-building technology is changing rapidly, and we continually evaluate different options based on what we believe may be useful to our visitors and customers.</p><p>Some products and services discussed on FreeSites.com may be FREE, offer FREE plans or trials, or include optional paid products, services, or upgrades. Pricing, features, terms, availability, and eligibility are determined by the applicable third-party provider and may change at any time.</p><p>FreeSites.com LLC is an independent company. References to third-party companies, products, platforms, trademarks, or services do not imply sponsorship, partnership, affiliation, or endorsement unless we specifically state otherwise.</p><p>When FreeSites.com LLC has an affiliate or referral relationship that may result in compensation, we aim to disclose that relationship clearly and appropriately.</p><p>Our goal is simple: help you find useful ways to build, launch, and grow your website—and be transparent when FreeSites.com LLC may benefit financially from a recommendation.</p><section><h2>Short disclosure for pages with affiliate links</h2><p>Affiliate Disclosure: FreeSites.com LLC may earn a referral fee or commission when you use certain links or offers we recommend, generally at no additional cost to you. Affiliate relationships do not determine our recommendations.</p></section><a className="back-link" href="/">← Back to FreeSites</a></div></main></LegalChrome>}
