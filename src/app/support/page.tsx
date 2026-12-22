import type { Metadata } from "next";
import Link from "next/link";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Support",
  description: "Get help with Savvo: email, report a bug on GitHub, or read the FAQ.",
  alternates: { canonical: "/support" },
};

export default function SupportPage() {
  return (
    <LegalPage
      title="Support"
      lead={
        <p>
          Something not working, or a payment logged wrong? Email{" "}
          <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> and we&apos;ll help, usually within a few
          days.
        </p>
      }
    >
      <h2>Ways to reach us</h2>
      <div className="table-wrap">
        <table>
          <tbody>
            <tr>
              <td>
                <strong>Email</strong>
              </td>
              <td>
                <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>: questions, privacy requests, anything.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Report a bug</strong>
              </td>
              <td>
                <a href={`${site.repo}/issues`}>GitHub issues</a>: public, so others with the same problem can follow it.
              </td>
            </tr>
            <tr>
              <td>
                <strong>Common questions</strong>
              </td>
              <td>
                <Link href="/#faq">FAQ</Link> on the home page.
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2>A payment was missed or logged wrong</h2>
      <p>The quickest way to get it fixed is to send us the message it came from, with the private parts removed:</p>
      <ul>
        <li>Replace account and card numbers (keep only the format, e.g. &ldquo;XX1234&rdquo; → &ldquo;XX0000&rdquo;).</li>
        <li>Replace names and UPI ids with made-up ones.</li>
        <li>Keep the bank&apos;s wording, amounts and the sender ID (like VM-HDFCBK) as they are.</li>
      </ul>
      <p>
        Please don&apos;t post real bank messages unedited, on GitHub or anywhere public. Also tell us your phone model
        and the Savvo version (Settings → About → Version).
      </p>

      <h2>Privacy and your data</h2>
      <p>
        Savvo keeps everything on your phone, so we can&apos;t see or recover your data. To delete it, see{" "}
        <a href="/delete-data">Delete your data</a>; for what the app reads and why, see the{" "}
        <a href="/privacy">privacy policy</a>.
      </p>
    </LegalPage>
  );
}
