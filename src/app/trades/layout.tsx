import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FREE SmartSites by trade",
  description:
    "Choose a trade to start a FREE SmartSite with FreeSites, a FREE website builder and hub for Main Street businesses.",
  alternates: { canonical: "https://freesites.com/trades" },
};

export default function TradesLayout({ children }: { children: React.ReactNode }) {
  return children;
}
