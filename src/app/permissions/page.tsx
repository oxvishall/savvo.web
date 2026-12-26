import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Permissions",
  description:
    "Why Savvo asks for SMS, Notification access, Usage access and notifications, what it reads, and what it never does. No contacts, location or camera.",
  alternates: { canonical: "/permissions" },
};

const asks: { name: string; why: string; reads: string; never: string; needed: string }[] = [
  {
    name: "SMS (read and receive)",
    why: "Logs each payment from your bank's message, so you never type expenses.",
    reads:
      "Messages from business senders only (like VM-HDFCBK): amount, payee, account last digits, balance. If saved-payment notifications are on, Savvo also notices a new bank message while it's closed, and logs the payment a couple of minutes later.",
    never: "Reads or stores messages from people, or sends any SMS.",
    needed: "For automatic logging. Without it, you add payments by hand.",
  },
  {
    name: "Notification access",
    why: "Catches small payments banks don't text about, from the payment app's alert.",
    reads: "Alerts from a fixed list of payment and banking apps that mention an amount.",
    never: "Reads chat, social or other apps' alerts, or keeps alerts that aren't payments.",
    needed: "Optional. Turn it on in onboarding or in Settings → Permissions.",
  },
  {
    name: "Usage access",
    why: "Asks \u201cDid you pay with Google Pay?\u201d when an app sends no alert for money you sent.",
    reads: "When listed payment apps were opened and closed.",
    never: "Sees what was on screen, or looks at any other app.",
    needed: "Optional. Turn it on in onboarding or in Settings → Permissions.",
  },
  {
    name: "Notifications (showing you a note)",
    why: "Tells you a payment was saved, asks once in the evening about small payments, and says when a recap is ready.",
    reads: "Nothing. This only lets Savvo show notifications, which are made on your phone.",
    never: "Sends ads or promotions, or messages from a server.",
    needed: "Optional. Each kind has its own switch in Settings → Notifications.",
  },
];

export default function PermissionsPage() {
  return (
    <LegalPage
      title="Permissions"
      updated={site.policyUpdated}
      lead={
        <p>
          Savvo asks for four permissions: three to log your payments automatically, and one to show you
          notifications. You can say no to any of them. Everything they give access to stays on your phone.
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
      <p>
        Android also lists a few small permissions it grants without asking. Savvo uses them to bring your reminders
        back after the phone restarts and to vibrate on taps.
      </p>

      <h2>Turning access off</h2>
      <p>
        In Savvo, <strong>Settings → Permissions</strong> shows which ones are on and takes you to the right place to
        change each. You can also do it in Android:
      </p>
      <ul>
        <li>
          <strong>SMS:</strong> Android Settings → Apps → Savvo → Permissions → SMS.
        </li>
        <li>
          <strong>Notification access:</strong> Android Settings → Apps → Special app access → Notification access →
          Savvo.
        </li>
        <li>
          <strong>Usage access:</strong> Android Settings → Apps → Special app access → Usage access → Savvo.
        </li>
        <li>
          <strong>Notifications:</strong> Android Settings → Apps → Savvo → Notifications.
        </li>
      </ul>
      <p>
        Menu names vary a little between phone makers. Payments already logged stay until you delete them (
        <a href="/delete-data">how</a>).
      </p>
    </LegalPage>
  );
}
