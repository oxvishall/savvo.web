import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Permissions",
  description:
    "Why Savvo asks for SMS, Notification access and Usage access, what it reads, and what it never does. No contacts, location or camera.",
  alternates: { canonical: "/permissions" },
};

const asks: { name: string; why: string; reads: string; never: string; needed: string }[] = [
  {
    name: "SMS (read and receive)",
    why: "Logs each payment from your bank's message, so you never type expenses.",
    reads: "Messages from business senders only (like VM-HDFCBK): amount, payee, account last digits, balance.",
    never: "Reads or stores messages from people, or sends any SMS.",
    needed: "For automatic logging. Without it, you add payments by hand.",
  },
  {
    name: "Notification access",
    why: "Catches small payments banks don't text about, from the payment app's alert.",
    reads: "Alerts from a fixed list of payment and banking apps that mention an amount.",
    never: "Reads chat, social or other apps' alerts, or keeps alerts that aren't payments.",
    needed: "Optional. Turn on in onboarding or Settings.",
  },
  {
    name: "Usage access",
    why: "Asks \u201cDid you pay with Google Pay?\u201d when an app sends no alert for money you sent.",
    reads: "When listed payment apps were opened and closed.",
    never: "Sees what was on screen, or looks at any other app.",
    needed: "Optional. Turn on in onboarding or Settings.",
  },
];

export default function PermissionsPage() {
  return (
    <LegalPage
      title="Permissions"
      updated={site.policyUpdated}
      lead={
        <p>
          Savvo asks for three permissions, all to log your payments automatically, and two of them are optional.
          Everything they give access to stays on your phone.
        </p>
      }
    >
      {asks.map((a) => (
        <section key={a.name}>
          <h2>{a.name}</h2>
          <div className="table-wrap">
            <table>
              <tbody>
                <tr>
                  <td>
                    <strong>Why</strong>
                  </td>
                  <td>{a.why}</td>
                </tr>
                <tr>
                  <td>
                    <strong>What it reads</strong>
                  </td>
                  <td>{a.reads}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Never</strong>
                  </td>
                  <td>{a.never}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Needed?</strong>
                  </td>
                  <td>{a.needed}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      ))}

      <h2>What Savvo doesn&apos;t ask for</h2>
      <p>
        No contacts, location, camera, microphone, phone calls or files. Internet access is used only to send
        anonymous usage stats (which you can turn off in Settings); your messages and payments are never sent.
      </p>

      <h2>Turning access off</h2>
      <ul>
        <li>
          <strong>SMS:</strong> Savvo&apos;s Settings → Bank SMS, or Android Settings → Apps → Savvo → Permissions → SMS.
        </li>
        <li>
          <strong>Notification access:</strong> Android Settings → Apps → Special app access → Notification access →
          Savvo.
        </li>
        <li>
          <strong>Usage access:</strong> Android Settings → Apps → Special app access → Usage access → Savvo.
        </li>
      </ul>
      <p>
        Menu names vary a little between phone makers. Payments already logged stay until you delete them (
        <a href="/delete-data">how</a>).
      </p>
    </LegalPage>
  );
}
