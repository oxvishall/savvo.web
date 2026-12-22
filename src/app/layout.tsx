import { Analytics } from "@/components/Analytics";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

// Poppins, the app's own font (OFL, see src/fonts/OFL-Poppins.txt), self-hosted.
const poppins = localFont({
  variable: "--font-poppins",
  display: "swap",
  src: [
    { path: "../fonts/Poppins-Regular.ttf", weight: "400" },
    { path: "../fonts/Poppins-Medium.ttf", weight: "500" },
    { path: "../fonts/Poppins-SemiBold.ttf", weight: "600" },
    { path: "../fonts/Poppins-Bold.ttf", weight: "700" },
    { path: "../fonts/Poppins-ExtraBold.ttf", weight: "800" },
  ],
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
    { media: "(prefers-color-scheme: light)", color: "#d6f3e6" },
    { media: "(prefers-color-scheme: dark)", color: "#0d1412" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" data-theme="light" suppressHydrationWarning className={`${poppins.variable} antialiased`}>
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
