import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { SmoothScroll } from "@/components/SmoothScroll";
import { site } from "@/lib/site";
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
  themeColor: "#a8e6cf",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${poppins.variable} antialiased`}>
      <body className="min-h-dvh font-sans">
        <SmoothScroll />
        {children}
      </body>
    </html>
  );
}
