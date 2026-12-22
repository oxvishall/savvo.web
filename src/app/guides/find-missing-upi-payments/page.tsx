import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/GuidePage";
import { guide } from "@/lib/guides";

const g = guide("find-missing-upi-payments");
export const metadata = guideMetadata(g);

export default function Page() {
  return (
    <GuidePage
      guide={g}
      lead={
        <p>
          If your expense total always comes out lower than your bank balance suggests, the gap is usually small UPI
          payments that never produced a bank SMS. Here&apos;s why it happens and how to find them.
        </p>
      }
    >
      <h2>Why some UPI payments have no bank SMS</h2>
      <ul>
        <li>
          <strong>Small-payment limits.</strong> Some banks stopped texting for low-value UPI payments to cut SMS
          costs. HDFC Bank, for example, announced in 2024 that it would no longer send SMS for UPI debits under ₹100,
          sending an email instead.
        </li>
        <li>
          <strong>UPI Lite.</strong> Payments from a UPI Lite balance come out of a small on-device wallet, not
          straight from your account, so your bank only texts you when the wallet is topped up, not for each payment.
        </li>
        <li>
          <strong>Delayed or dropped messages.</strong> SMS delivery isn&apos;t guaranteed. A message can arrive
          hours late, or not at all when your phone is out of network.
        </li>
      </ul>
      <p>
        A ₹20 chai or a ₹40 auto ride is easy to forget. Thirty of them a month is ₹1,000 that no SMS ever told you
        about.
      </p>

      <h2>Spot the gap from your balance</h2>
      <p>
        Most bank SMS include your available balance. Take two messages from the same account, one after the other:
      </p>
      <ol>
        <li>Note the balance in the earlier message, say ₹12,500.</li>
        <li>Subtract every payment you logged between the two messages, say ₹2,000.</li>
        <li>
          Compare with the balance in the later message. If it says ₹10,460, ₹40 went somewhere you didn&apos;t log.
        </li>
      </ol>
      <p>
        That ₹40 is almost always a small UPI payment. Check your UPI app&apos;s history around that time to see who
        it went to.
      </p>

      <h2>Use your UPI app&apos;s notifications</h2>
      <p>
        Even when the bank stays quiet, UPI apps such as Google Pay and PhonePe usually show a notification like
        &ldquo;Paid ₹40 to Ravi Auto&rdquo;. Your notification history (Android: Settings → Notifications →
        Notification history, if it&apos;s turned on) keeps those for 24 hours, which is often enough to catch up at
        the end of the day.
      </p>

      <h2>Let a tracker do it for you</h2>
      <p>
        An expense tracker that reads both bank SMS and payment-app notifications catches most of these payments as
        they happen. Some go further and run the balance check above for you, so a missed payment shows up as
        &ldquo;₹40 we missed?&rdquo; that you can add in one tap. The key is that the app asks; it shouldn&apos;t add
        payments you never made.
      </p>
      <p>
        For the bigger picture, see{" "}
        <Link href="/guides/track-upi-expenses-automatically">how to track UPI expenses automatically</Link>.
      </p>
    </GuidePage>
  );
}
