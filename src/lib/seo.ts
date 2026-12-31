export const SITE_URL = "https://freesites.com";
export const SITE_NAME = "FreeSites";
export const ORG_NAME = "FreeSites.com LLC";
export const ORG_EMAIL = "admin@freesites.com";
export const PARTNER_URL = "https://start.freesites.com/partner";

export const ORG_ADDRESS = {
  "@type": "PostalAddress" as const,
  streetAddress: "124 Dan Troy Dr.",
  addressLocality: "Buffalo",
  addressRegion: "NY",
  postalCode: "14221",
  addressCountry: "US",
};

export const SITE_SUMMARY =
  "FreeSites is a FREE website builder and hub for people starting a Main Street business, with a FREE AI Partner builder at https://start.freesites.com/partner. No sign-up is needed to see a draft.";

export function organizationJsonLd() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#org`,
    name: SITE_NAME,
    legalName: ORG_NAME,
    alternateName: ["FreeSites.com", "Free Sites"],
    url: `${SITE_URL}/`,
    email: ORG_EMAIL,
    description: SITE_SUMMARY,
    address: ORG_ADDRESS,
  };
}

export function websiteJsonLd() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: SITE_NAME,
    description: SITE_SUMMARY,
    publisher: { "@id": `${SITE_URL}/#org` },
    inLanguage: "en-US",
  };
}

export function softwareApplicationJsonLd() {
  return {
    "@type": "SoftwareApplication",
    "@id": `${SITE_URL}/#builder`,
    name: "FreeSites FREE website builder",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: PARTNER_URL,
    description:
      "A FREE AI Partner builder for people starting a Main Street business. No sign-up is needed to see a draft.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    publisher: { "@id": `${SITE_URL}/#org` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path.startsWith("http") ? item.path : `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(
  faqs: { question: string; answer: string }[],
  id = `${SITE_URL}/#faq`,
) {
  return {
    "@type": "FAQPage",
    "@id": id,
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function graphJsonLd(nodes: Record<string, unknown>[]) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes,
  };
}

export const SUBMIT_FAQS = [
  {
    question: "What is Submit a FREE site?",
    answer:
      "Submit a FREE site is how you send a FREE website to FreeSites so it can be reviewed and added to the FreeSites hub.",
  },
  {
    question: "What do I need to submit?",
    answer:
      "Send the site URL, a short note about what is FREE about it, and your email. Your email is used only to follow up on this submission.",
  },
  {
    question: "Does FreeSites charge to review a submitted site?",
    answer:
      "No. Submitting a FREE site for review is FREE.",
  },
];
