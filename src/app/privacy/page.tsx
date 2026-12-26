import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description:
    "Savvo keeps your SMS and payments on your phone. It has no account and never sells or shares your data. Only anonymous usage stats are sent, and you can turn them off.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy policy"
      updated={site.policyUpdated}
      lead={
        <p>
          Savvo works on your phone. It has no account, and your bank messages, payments, payees and amounts never
          leave your device. The only thing it sends is anonymous usage stats (which screens and features are used),
          which you can turn off. We never sell or share your data.
        </p>
      }
    >
      <p>
        This policy covers the Savvo app for Android ({site.fullName}, package <code>com.oxvishall.savvo</code>) and
        this website. Savvo is made by {site.developer}. Questions:{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>.
      </p>

      <h2>What Savvo reads, and why</h2>
      <p>
        Savvo&apos;s job is to log your payments without you typing them. To do that it reads a few things on your
        phone. All of it is processed and stored on the phone only.
      </p>

      <h3>Bank SMS (SMS permission)</h3>
      <ul>
        <li>
          Savvo reads messages only from <strong>business senders</strong> (IDs with letters, like VM-HDFCBK). It
          never reads or stores messages from people.
        </li>
        <li>
          From each bank or biller message it takes the amount, who was paid or who paid you, the last digits of the
          account, the balance and the reference number, and keeps the original message so you can see where a
          payment came from.
        </li>
        <li>On first setup it reads the last 6 months of bank messages; after that, new ones as they arrive.</li>
        <li>
          If you let Savvo confirm saved payments, it also notices a new bank message while it&apos;s closed and logs
          the payment a couple of minutes later. This happens on the phone too.
        </li>
        <li>
          You can turn bank SMS off in <strong>Settings → Permissions</strong> and still add payments by hand.
        </li>
      </ul>

      <h3>Payment app alerts (Notification access, optional)</h3>
      <ul>
        <li>
          Only alerts from a fixed list of payment and banking apps (such as Google Pay, PhonePe, Paytm and your
          bank&apos;s app) are read, and only those that mention an amount.
        </li>
        <li>Alerts that turn out not to be payments are dropped and never stored.</li>
        <li>Savvo never reads alerts from chat, social or any other apps.</li>
      </ul>

      <h3>When payment apps were open (Usage access, optional)</h3>
      <ul>
        <li>
          Savvo reads only when the listed payment apps were opened and closed, to ask &ldquo;Did you pay with Google
          Pay?&rdquo; when nothing was logged.
        </li>
        <li>It never sees what was on screen and never looks at other apps.</li>
        <li>Nothing is stored except your &ldquo;No&rdquo; answers, so you aren&apos;t asked twice.</li>
      </ul>

      <h3>Notifications Savvo shows you (optional)</h3>
      <ul>
        <li>
          A quiet note when a payment was saved, an evening reminder about small payments, and a word when a recap is
          ready. Each has its own switch in <strong>Settings → Notifications</strong>.
        </li>
        <li>They are made on your phone. Savvo has no server that sends notifications, and never shows ads in them.</li>
      </ul>

      <h3>What you enter</h3>
      <p>
        Your monthly income, budget, salary day, categories, notes and payments you add yourself, plus app settings
        such as theme, XP, badges and unlocked features.
      </p>

      <h2>Where your data is stored</h2>
      <ul>
        <li>In a database inside Savvo&apos;s private storage on your phone, protected by Android&apos;s app sandbox.</li>
        <li>
          Android&apos;s automatic backup to Google Drive and device-to-device transfer are turned off for Savvo, so your
          history is never copied off the phone without you choosing to.
        </li>
        <li>We recommend protecting your phone with a screen lock.</li>
      </ul>

      <h2>Sharing</h2>
      <p>
        Savvo doesn&apos;t share your data with anyone. Your payments only leave the phone when <strong>you</strong>{" "}
        send something, and the app or person you send it to then has that copy:
      </p>
      <ul>
        <li>
          <strong>A report</strong> (Excel or PDF) you export, sent wherever you choose in Android&apos;s share sheet.
        </li>
        <li>
          <strong>A card</strong> you share or save: a recap of a week, month or year, or something Savvo noticed. It
          can show categories, percentages, dates and how many payments you made. Amounts are left out unless you turn
          them on for that recap. Cards never include your messages, account numbers, notes or who you paid, except
          food delivery apps by name. A saved card goes to your phone&apos;s pictures, where other apps you allow can
          see it.
        </li>
      </ul>
      <p>
        Savvo contains no advertising or crash-reporting SDKs. The only third-party service is Firebase Analytics for
        the anonymous usage stats described below. Google Play installs and updates the app and handles any
        purchases; Google&apos;s own privacy policy covers what Google Play collects.
      </p>

      <h2>Usage stats</h2>
      <p>
        To learn which features people use, the app sends anonymous usage stats through Google&apos;s Firebase
        Analytics: when the app is opened, which tab is shown, and six events (finishing setup, turning on bank SMS,
        adding a payment by hand, unlocking a feature, exporting a report, and sharing or saving a card, with only the
        kind of card, such as &ldquo;week&rdquo;). Firebase adds a random app instance ID,
        your device model, Android version and approximate location (city or country, worked out from your IP address).
      </p>
      <p>
        Usage stats <strong>never</strong> include your messages, payees, amounts, account numbers, balances or
        anything you type, and Savvo doesn&apos;t use the advertising ID. Turn them off any time in{" "}
        <strong>Settings → Data → Share usage stats</strong>. Google keeps this data for up to 14 months; its use is
        covered by{" "}
        <a href="https://policies.google.com/privacy" rel="noopener">
          Google&apos;s privacy policy
        </a>
        .
      </p>
      <p>
        This website uses the same Firebase Analytics to count page views. It sets Google Analytics cookies, with
        Google signals and ad personalisation turned off.
      </p>

      <h2>Keeping and deleting your data</h2>
      <p>
        Your data stays on your phone until you delete it. You can delete single payments in the app, clear all of
        Savvo&apos;s data from Android&apos;s settings, or uninstall the app, which removes everything because there are
        no backups. Step-by-step instructions are on <a href="/delete-data">Delete your data</a>. We hold no copy of
        your payments or messages. To have your anonymous usage stats deleted, email us and we&apos;ll delete them
        from Firebase.
      </p>

      <h2>Children</h2>
      <p>
        Savvo is meant for adults managing their own money and is not directed at children. We don&apos;t knowingly
        process any child&apos;s data, and as the app holds everything on the device, none reaches us.
      </p>

      <h2>Future features</h2>
      <p>
        We plan optional features such as encrypted backup to your own Google Drive and AI help with categories and
        questions. Any feature that sends data off your phone will be off by default, explained clearly before you turn
        it on, and added to this policy first.
      </p>

      <h2>Changes to this policy</h2>
      <p>
        If this policy changes, we&apos;ll update it here with a new date and mention important changes in the
        app&apos;s release notes.
      </p>

      <h2>Contact</h2>
      <p>
        For questions, requests or complaints about privacy, email{" "}
        <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>. We usually reply within a few days.
      </p>
    </LegalPage>
  );
}
