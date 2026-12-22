import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Data safety",
  description:
    "Savvo collects no data and shares no data. Bank SMS, payment alerts and your payments are processed on your phone only.",
  alternates: { canonical: "/data-safety" },
};

const onDevice: [string, string][] = [
  ["Financial info: purchase history", "Payments logged from bank SMS, payment alerts and what you add yourself"],
  ["Financial info: other", "Account last digits and balances read from bank SMS; your income and budget"],
  ["Messages: SMS", "Bank and biller messages, to log payments (never messages from people)"],
  ["App activity: other", "When listed payment apps were opened (Usage access, optional)"],
  ["App info: other", "Settings, categories, XP, badges and unlocked features"],
];

export default function DataSafetyPage() {
  return (
    <LegalPage
      title="Data safety"
      updated={site.policyUpdated}
      lead={
        <p>
          Savvo collects no data and shares no data. Everything it reads is processed and kept on your phone, and the
          app has no internet permission to send it anywhere.
        </p>
      }
    >
      <p>
        This page follows the sections of Google Play&apos;s Data safety form. The full details are in the{" "}
        <a href="/privacy">privacy policy</a>.
      </p>

      <h2>Data collected</h2>
      <p>
        <strong>None.</strong> Savvo doesn&apos;t send any data from your phone to us or anyone else, so nothing is
        collected in Google Play&apos;s sense.
      </p>

      <h2>Data shared with third parties</h2>
      <p>
        <strong>None.</strong> There are no advertising, analytics or crash-reporting SDKs. Data only leaves your phone
        when you export a report and choose where to send it.
      </p>

      <h2>Data processed only on your phone</h2>
      <p>Savvo uses this data on the device to do its job. It never leaves the phone.</p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Data type</th>
              <th>What it is used for</th>
            </tr>
          </thead>
          <tbody>
            {onDevice.map(([type, use]) => (
              <tr key={type}>
                <td>{type}</td>
                <td>{use}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>Security practices</h2>
      <div className="table-wrap">
        <table>
          <tbody>
            <tr>
              <td>
                <strong>Data sent over the internet</strong>
              </td>
              <td>Never: the Android app has no internet permission.</td>
            </tr>
            <tr>
              <td>
                <strong>Where data is kept</strong>
              </td>
              <td>Savvo&apos;s private storage on your phone; Android backup and device transfer are off.</td>
            </tr>
            <tr>
              <td>
                <strong>You can delete your data</strong>
              </td>
              <td>
                Yes: delete payments in the app, clear Savvo&apos;s storage or uninstall (
                <a href="/delete-data">how</a>).
              </td>
            </tr>
            <tr>
              <td>
                <strong>Account</strong>
              </td>
              <td>None: there is no sign-up and nothing to delete on our side.</td>
            </tr>
            <tr>
              <td>
                <strong>Source code</strong>
              </td>
              <td>
                Open source under the {site.license} license, so anyone can check this:{" "}
                <a href={site.repo}>{site.repo.replace("https://", "")}</a>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>Permissions</h2>
      <p>
        Which Android permissions Savvo asks for, why, and what it never does with them:{" "}
        <a href="/permissions">Permissions</a>.
      </p>
    </LegalPage>
  );
}
