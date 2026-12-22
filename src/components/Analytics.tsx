"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import type { Analytics as FirebaseAnalytics } from "firebase/analytics";

/**
 * Firebase web config for the savvo-31ead project. Not a secret: Firebase web config ships to every visitor's
 * browser by design. Restrict the API key to this site's domains in Google Cloud (APIs & Services > Credentials).
 */
const firebaseConfig = {
  apiKey: "AIzaSyBm-G_AtVvf8NIQvouJAUIaDSC1iMA4H4o",
  authDomain: "savvo-31ead.firebaseapp.com",
  projectId: "savvo-31ead",
  storageBucket: "savvo-31ead.firebasestorage.app",
  messagingSenderId: "212877180336",
  appId: "1:212877180336:web:02ddd7d494ef126208ea75",
  measurementId: "G-EMHD24323D",
};

/**
 * Page views through Firebase (Google) Analytics. Loads after the page, only on the live site (never on
 * localhost), with Google signals and ad personalisation off. One page_view per route, including in-page
 * navigation, which Next.js does without a full reload.
 */
export function Analytics() {
  const pathname = usePathname();
  const analytics = useRef<FirebaseAnalytics | null>(null);
  const log = useRef<((a: FirebaseAnalytics, path: string) => void) | null>(null);

  useEffect(() => {
    const host = window.location.hostname;
    if (host === "localhost" || host === "127.0.0.1" || host.endsWith(".local")) return;
    let cancelled = false;
    (async () => {
      const [{ initializeApp, getApps }, fa] = await Promise.all([import("firebase/app"), import("firebase/analytics")]);
      if (cancelled || !(await fa.isSupported())) return;
      const app = getApps()[0] ?? initializeApp(firebaseConfig);
      const a = fa.initializeAnalytics(app, {
        config: { send_page_view: false, allow_google_signals: false, allow_ad_personalization_signals: false },
      });
      analytics.current = a;
      log.current = (inst, path) =>
        fa.logEvent(inst, "page_view", { page_path: path, page_location: window.location.href, page_title: document.title });
      log.current(a, window.location.pathname);
    })().catch(() => {});
    return () => {
      cancelled = true;
    };
  }, []);

  // Later navigations (the first page view is sent once Firebase has loaded).
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    if (analytics.current && log.current) log.current(analytics.current, pathname);
  }, [pathname]);

  return null;
}
