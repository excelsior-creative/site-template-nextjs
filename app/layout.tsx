import type { Metadata } from "next";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import site from "@/content/site.json";
import "./globals.css";

export const metadata: Metadata = {
  description: site.description,
  metadataBase: new URL(site.url),
  openGraph: {
    description: site.description,
    images: ["/images/og.png"],
    siteName: site.name,
    type: "website",
  },
  title: {
    default: `${site.name} | ${site.tagline}`,
    template: `%s | ${site.name}`,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang={site.locale}>
      <body className="flex min-h-screen flex-col">
        <a
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2"
          href="#main"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main className="flex-1" id="main">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
