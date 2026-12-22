import Link from "next/link";
import { GuidePage, guideMetadata } from "@/components/GuidePage";
import { guide } from "@/lib/guides";

const g = guide("track-upi-expenses-automatically");
export const metadata = guideMetadata(g);

export default function Page() {
  return (
    <GuidePage
      guide={g}
      lead={
        <p>
          UPI made paying easy and keeping track hard. A month of chai, auto rides, groceries and bills can be 80 small
          payments across two or three apps. Here are four ways to keep track, from free and manual to fully automatic.
        </p>
      }
    >
      <h2>1. Read your bank statement once a month</h2>
      <p>
        Every UPI payment debits a bank account, so your statement is the one complete list. Download it from net
        banking as a PDF or spreadsheet at the end of the month and add up each kind of spending.
      </p>
      <p>
        <strong>Good:</strong> free, and nothing is missed. <strong>Not so good:</strong> payees show up as UPI IDs and
        reference numbers (<code>UPI/DR/412345678901/SWIGGY</code>), so sorting 80 lines takes an evening, and you only
        find out about overspending after the month is over.
      </p>

      <h2>2. Use the history in your UPI app</h2>
      <p>
        Google Pay, PhonePe and Paytm all show past payments with names and dates, and some add simple spending
        summaries. It&apos;s quick to check, but each app only knows its own payments. If you pay with two apps, or
        also use cards and net banking, no single app has the full picture.
      </p>

      <h2>3. Keep a spreadsheet or a manual expense app</h2>
      <p>
        Writing each payment down right after you pay gives you full control over names and categories, and the habit
        itself makes you think twice. The catch is consistency: most people stop after a couple of weeks, and the small
        payments are the first ones to be skipped.
      </p>

      <h2>4. Let an expense tracker read your bank SMS</h2>
      <p>
        Indian banks text you for almost every debit: the amount, the account, and usually the payee or UPI ID. An
        SMS-based expense tracker reads those messages and logs each payment for you, so the list fills itself in. A
        good one also:
      </p>
      <ul>
        <li>sorts payments into categories, and remembers when you correct one;</li>
        <li>leaves out transfers between your own accounts, so they don&apos;t count as spending;</li>
        <li>
          catches small payments your bank didn&apos;t text about (see{" "}
          <Link href="/guides/find-missing-upi-payments">finding missing UPI payments</Link>);
        </li>
        <li>doesn&apos;t log the same payment twice when the bank and the UPI app both send a message.</li>
      </ul>
      <p>
        Because it reads your messages, be picky about which one you install. It should read only messages from banks
        and payment services, never your personal chats, and keep your payments on your phone.{" "}
        <Link href="/guides/ad-free-expense-tracker">Why your expense tracker should be ad-free</Link> has a short
        checklist.
      </p>

      <h2>Which one should you pick?</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Method</th>
              <th>Effort</th>
              <th>Catches everything?</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Bank statement</td>
              <td>An evening a month</td>
              <td>Yes, but late</td>
            </tr>
            <tr>
              <td>UPI app history</td>
              <td>Low</td>
              <td>Only that app&apos;s payments</td>
            </tr>
            <tr>
              <td>Spreadsheet / manual app</td>
              <td>Every payment</td>
              <td>Only what you remember</td>
            </tr>
            <tr>
              <td>SMS-based tracker</td>
              <td>Confirm now and then</td>
              <td>Nearly all, as they happen</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p>
        If you already check your statement every month, keep doing it. If you&apos;ve tried spreadsheets and given up,
        an automatic tracker is the one you&apos;re most likely to stick with.
      </p>
    </GuidePage>
  );
}
