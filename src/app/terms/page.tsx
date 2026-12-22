import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of use",
  description: "The terms for using the Savvo app and this website.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of use"
      updated={site.policyUpdated}
      lead={
        <p>
          Savvo is a free, open-source expense tracker that helps you see where your money goes. By installing or using
          it you agree to these terms.
        </p>
      }
    >
      <h2>Using Savvo</h2>
      <ul>
        <li>Savvo is for keeping track of your own spending, on a phone you own or are allowed to use.</li>
        <li>
          You choose what it can read (bank SMS, payment alerts, usage access) and can turn each off at any time (
          <a href="/permissions">Permissions</a>).
        </li>
        <li>How Savvo handles your data is described in the <a href="/privacy">privacy policy</a>.</li>
      </ul>

      <h2>Not financial advice</h2>
      <p>
        Savvo organises your payments and points out patterns, such as spending that is creeping up. It is not a bank,
        doesn&apos;t move money and doesn&apos;t give financial, tax or investment advice.
      </p>

      <h2>Accuracy</h2>
      <p>
        Savvo reads payments from messages written by banks, billers and payment apps, whose formats vary and change.
        It can miss a payment, log one twice or pick the wrong category. Check important numbers against your bank
        statement, and correct anything that looks wrong in the app.
      </p>

      <h2>Your data and your phone</h2>
      <p>
        Your data stays on your phone and is yours. Keeping your phone secure, and keeping your own copy of reports you
        need, is up to you. Uninstalling the app or clearing its storage deletes the data for good.
      </p>

      <h2>Open source</h2>
      <p>
        Savvo&apos;s source code is published under the {site.license} license at{" "}
        <a href={site.repo}>{site.repo.replace("https://", "")}</a>. The license&apos;s terms apply to the code; these
        terms apply to the app as distributed on Google Play and to this website. The Savvo name and logo are not
        licensed for use on other apps.
      </p>

      <h2>Paid features</h2>
      <p>
        Savvo is free. If optional paid features are added later, they will be sold through Google Play, and Google
        Play&apos;s terms and refund policies will apply to those purchases.
      </p>

      <h2>No warranty</h2>
      <p>
        Savvo is provided &ldquo;as is&rdquo;, without warranties of any kind. To the extent the law allows, we
        aren&apos;t liable for losses arising from using the app, including decisions made from its numbers.
      </p>

      <h2>Changes</h2>
      <p>
        We may update the app and these terms. Changes are posted here with a new date; continuing to use Savvo after a
        change means you accept the updated terms.
      </p>

      <h2>Law</h2>
      <p>These terms are governed by the laws of India.</p>

      <h2>Contact</h2>
      <p>
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>
      </p>
    </LegalPage>
  );
}
