import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Delete your data",
  description:
    "How to delete payments in Savvo, clear all of its data or uninstall it. Savvo has no account and keeps no copy of your data.",
  alternates: { canonical: "/delete-data" },
};

export default function DeleteDataPage() {
  return (
    <LegalPage
      title="Delete your data"
      updated={site.policyUpdated}
      lead={
        <p>
          All of Savvo&apos;s data lives on your phone, so you delete it there. There is no account and we keep no copy,
          so there is nothing to request from us.
        </p>
      }
    >
      <h2>Delete one payment</h2>
      <ol>
        <li>Open Savvo and go to the Activity tab.</li>
        <li>
          Swipe the payment to the right, or open it and tap <strong>Delete payment</strong>.
        </li>
        <li>
          Changed your mind? Tap <strong>Undo</strong> on the message that appears.
        </li>
      </ol>

      <h2>Delete everything</h2>
      <p>Either of these removes all payments, categories, settings, XP and unlocks:</p>
      <ul>
        <li>
          <strong>Clear Savvo&apos;s storage:</strong> Android Settings → Apps → Savvo → Storage → Clear storage (or Clear
          data). Savvo starts fresh the next time you open it.
        </li>
        <li>
          <strong>Uninstall Savvo:</strong> press and hold the app icon → Uninstall, or remove it from the Play Store.
        </li>
      </ul>
      <div className="callout">
        <p style={{ marginTop: 0 }}>
          This can&apos;t be undone. Android backup is turned off for Savvo, so deleted data can&apos;t be restored from a
          backup either. If you want to keep a copy, export a report first (Settings → Export to Excel or PDF).
        </p>
      </div>

      <h2>Stop Savvo reading new messages</h2>
      <p>
        Turn off bank SMS, payment app alerts or usage access in Savvo&apos;s Settings → Permissions, or as described on{" "}
        <a href="/permissions">Permissions</a>. Payments already logged stay until you delete them.
      </p>

      <h2>Reports and cards you sent or saved</h2>
      <p>
        Excel or PDF reports you exported, and cards you shared or saved to your pictures, are separate files. They
        stay wherever you saved or sent them; delete them there.
      </p>

      <h2>Questions</h2>
      <p>
        Email <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>
    </LegalPage>
  );
}
