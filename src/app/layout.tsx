import type { Metadata } from "next";
import "@fontsource-variable/manrope";
import "@fontsource/barlow-condensed/700.css";
import "./globals.css";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { StoreProvider } from "@/components/store";

export const metadata: Metadata = {
  title: {
    default: "ANTRIC — Clothing for the everyday",
    template: "%s | ANTRIC",
  },
  description:
    "Discover contemporary clothing, everyday essentials and considered collections from ANTRIC.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <StoreProvider>
          <a className="skip-link" href="#main-content">
            Skip to content
          </a>
          <Header />
          <div id="main-content" tabIndex={-1}>
            {children}
          </div>
          <Footer />
        </StoreProvider>
      </body>
    </html>
  );
}
