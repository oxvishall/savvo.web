import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { IntroLoader } from "@/components/IntroLoader";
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

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.fullName} · ${site.tagline}`, template: `%s · ${site.name}` },
  description: site.description,
  applicationName: site.name,
  keywords: ["UPI", "expense tracker", "budget", "bank SMS", "India", "personal finance", "privacy", "open source"],
  openGraph: {
    type: "website",
    siteName: site.name,
    title: site.fullName,
    description: site.description,
  },
  twitter: { card: "summary_large_image", title: site.fullName, description: site.description },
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
        <IntroLoader />
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
