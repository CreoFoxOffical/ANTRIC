"use client";

import { usePathname } from "next/navigation";
import { Header } from "./header";
import { Footer } from "./footer";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const admin = usePathname().startsWith("/admin");
  return (
    <>
      {!admin && <Header />}
      <div id="main-content" tabIndex={-1}>
        {children}
      </div>
      {!admin && <Footer />}
    </>
  );
}
