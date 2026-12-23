import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { SmartOperatorMount } from "@/components/smart-operator-mount";
import { JsonLd } from "@/components/json-ld";
import {
  SITE_SUMMARY,
  graphJsonLd,
  organizationJsonLd,
  softwareApplicationJsonLd,
  websiteJsonLd,
} from "@/lib/seo";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://freesites.com"),
  title: {
    default: "FreeSites — FREE website builder and hub for Main Street businesses",
    template: "%s | FreeSites",
  },
  description: SITE_SUMMARY,
  openGraph: {
    siteName: "FreeSites",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
  other: {
    "llms-txt": "https://freesites.com/llms.txt",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
        <link rel="describedby" href="https://freesites.com/llms.txt" />
      </head>
      <body className="min-h-full flex flex-col">
        {children}
        <SmartOperatorMount />
        <Script
          id="ghl-a2p-chat-widget"
          src="https://widgets.leadconnectorhq.com/loader.js"
          data-resources-url="https://widgets.leadconnectorhq.com/chat-widget/loader.js"
          data-widget-id="6abe96d970d7ac2dd03ef342"
          strategy="afterInteractive"
        />
        <Script
          id="hl-external-tracking"
          src="https://pay.freesites.com/js/external-tracking.js"
          data-tracking-id="tk_d6afa53a20de4fc499b2942ebbcf272a"
          strategy="afterInteractive"
        />
        <JsonLd
          data={graphJsonLd([
            organizationJsonLd(),
            websiteJsonLd(),
            softwareApplicationJsonLd(),
          ])}
        />
      </body>
    </html>
  );
}
