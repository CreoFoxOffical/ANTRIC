import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";
import { SiteChrome } from "@/components/site-chrome";
import { StoreProvider } from "@/components/store";
import { DemoProvider } from "@/components/demo-provider";
import { siteUrl } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "ANTRIC — Clothing for the everyday",
    template: "%s | ANTRIC",
  },
  description:
    "Discover contemporary clothing, everyday essentials and considered collections from ANTRIC.",
  openGraph: {
    siteName: "ANTRIC",
    type: "website",
    locale: "en_IN",
    title: "ANTRIC — Clothing for the everyday",
    description:
      "Considered essentials, streetwear and contemporary collections.",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ANTRIC — Clothing for the everyday",
    description:
      "Considered essentials, streetwear and contemporary collections.",
    images: ["/opengraph-image"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <DemoProvider>
            <a className="skip-link" href="#main-content">
              Skip to content
            </a>
            <SiteChrome>{children}</SiteChrome>
          </DemoProvider>
        </StoreProvider>
      </body>
    </html>
  );
}
