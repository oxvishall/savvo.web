import { Reveal } from "@/components/ui";

// Kept in step with the app: SMS formats with tests in sms_parser_test.dart, and payment_apps.dart.
const banks = ["HDFC Bank", "SBI", "ICICI Bank", "Axis Bank", "SBI Card", "Paytm", "+ a generic reader for other banks"];
const apps = [
  "Google Pay",
  "PhonePe",
  "Paytm",
  "BHIM",
  "Amazon Pay",
  "CRED",
  "MobiKwik",
  "Freecharge",
  "super.money",
  "Navi",
  "HDFC Bank",
  "YONO SBI",
  "BHIM SBI Pay",
  "iMobile",
  "Axis Mobile",
  "Kotak",
];

function Row({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="mx-auto flex max-w-4xl flex-wrap justify-center gap-2 px-5" aria-label={label}>
      {items.map((name) => (
        <li key={name} className="rounded-full bg-white px-4 py-2 text-[14.5px] font-medium text-forest ring-1 ring-forest/10">
          {name}
        </li>
      ))}
    </ul>
  );
}

export function WorksWith() {
  return (
    <section className="bg-paper py-24 sm:py-28">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-forest sm:text-[44px]">
          Works with your bank and payment apps
        </h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        <p className="text-center text-[13px] font-bold tracking-[0.16em] text-ink2 uppercase">Bank SMS</p>
        <Row items={banks} label="Bank SMS formats Savvo reads" />
        <p className="pt-4 text-center text-[13px] font-bold tracking-[0.16em] text-ink2 uppercase">
          Payment app alerts
        </p>
        <Row items={apps} label="Payment apps whose alerts Savvo can read" />
      </div>
      <p className="mx-auto mt-8 max-w-xl px-5 text-center text-[12.5px] text-ink2">
        Names belong to their owners. Savvo isn&apos;t affiliated with or endorsed by any bank or payment app.
      </p>
    </section>
  );
}
