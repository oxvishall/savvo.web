import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/GuidePage";
import { guide } from "@/lib/guides";

const g = guide("ad-free-expense-tracker");
export const metadata = guideMetadata(g);

export default function Page() {
  return (
    <GuidePage
      guide={g}
      lead={
        <p>
          An expense tracker knows where you shop, what you earn and when you&apos;re short of money. That&apos;s
          exactly what advertisers want. Here&apos;s why ads and money apps are a poor mix, and what to check before
          you install one.
        </p>
      }
    >
      <h2>What ads in an app can see</h2>
      <p>
        Free apps usually earn through ad networks. To show you an ad, the app includes the network&apos;s code (an
        SDK), which runs inside the app and typically sends a device identifier, your rough location and how you use
        the app to the network&apos;s servers. Many networks build interest profiles from that, across every app that
        carries their code.
      </p>
      <p>
        Google Play doesn&apos;t allow data from your SMS to be used for ads, and reputable apps follow that. But an
        app that reads your bank messages <em>and</em> runs ad code is asking you to trust that the two never mix. An
        app with no ad code can&apos;t mix them at all.
      </p>

      <h2>Why it matters more for money apps</h2>
      <ul>
        <li>
          <strong>The ads themselves.</strong> Finance apps attract finance ads: instant loans, credit cards, betting.
          Seeing them next to your month-end balance is the worst moment to be sold credit.
        </li>
        <li>
          <strong>Clutter.</strong> Banners and pop-ups push aside the one number you opened the app for: what&apos;s
          left this month.
        </li>
        <li>
          <strong>Incentives.</strong> An app paid by advertisers is designed to keep you scrolling. An app you can
          trust with your money should be designed to get you in and out quickly.
        </li>
      </ul>

      <h2>Five things to check before you install</h2>
      <ol>
        <li>
          <strong>&ldquo;Contains ads&rdquo; on the Play Store page.</strong> It&apos;s shown under the app&apos;s
          name. If it&apos;s there, the app shows ads.
        </li>
        <li>
          <strong>The Data safety section.</strong> Look for &ldquo;Data shared with third parties&rdquo; and whether
          financial info or messages are collected. &ldquo;No data shared&rdquo; is what you want.
        </li>
        <li>
          <strong>Which SMS it reads.</strong> A good tracker reads only messages from banks and payment services
          (sender IDs like <code>AX-HDFCBK</code>), never messages from people. The privacy policy should say so.
        </li>
        <li>
          <strong>Where your payments are stored.</strong> On your phone, or uploaded to the company&apos;s servers?
          Does it need an account to work? Less uploading means less that can leak.
        </li>
        <li>
          <strong>Whether the code is open.</strong> With an open-source app, anyone can check that it does what the
          privacy policy says.
        </li>
      </ol>

      <h2>How do ad-free apps make money?</h2>
      <p>
        Usually through optional paid features, a one-time purchase, donations or grants. Paying a little, or using an
        app funded that way, is the trade: you&apos;re the customer, not the audience being sold.
      </p>
      <p>
        If you&apos;re choosing a tracker now, <Link href="/guides/track-upi-expenses-automatically">this guide</Link>{" "}
        compares the main ways to keep track of UPI spending.
      </p>
    </GuidePage>
  );
}
