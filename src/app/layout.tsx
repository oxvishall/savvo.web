import { Analytics } from "@/components/Analytics";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// The app's own pair (OFL, see src/fonts), self-hosted: Tenor Sans for headings and numbers, Figtree for the rest.
const tenor = localFont({ variable: "--font-tenor", display: "swap", src: "../fonts/TenorSans-Regular.ttf" });
const figtree = localFont({
  variable: "--font-figtree",
  display: "swap",
  src: "../fonts/Figtree-Variable.ttf",
  weight: "300 900",
});

const title = site.seoTitle;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: title, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: [...site.keywords],
  authors: [{ name: "oxvishall", url: "https://github.com/oxvishall" }],
  creator: "oxvishall",
  publisher: site.name,
  category: "finance",
  alternates: { canonical: "/", types: { "text/plain": [{ url: "/llms.txt", title: "Savvo for LLMs" }] } },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  openGraph: {
    type: "website",
    url: "/",
    siteName: site.name,
    locale: "en_IN",
    title,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title, description: site.description },
  formatDetection: { telephone: false, email: false, address: false },
  // Google Search Console ownership (URL-prefix property https://savvo.oxvishall.xyz/). Keep it, or Search Console unverifies the site.
  verification: { google: "XivdeB2Hw_MmKawjCSBWiFIEvZcA-wDBHYfd5T3hVUM" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#a8e6cf" },
    { media: "(prefers-color-scheme: dark)", color: "#0f3d2e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${tenor.variable} ${figtree.variable} antialiased`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh font-sans">
        <SmoothScroll />
        {children}
        <Analytics />
      </body>
    </html>
  );
}
