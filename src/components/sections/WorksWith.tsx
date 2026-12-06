import { Eyebrow, Reveal } from "@/components/ui";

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

function Row({ items, reverse = false, label }: { items: string[]; reverse?: boolean; label: string }) {
  const list = [...items, ...items];
  return (
    <div className="marquee-wrap relative overflow-hidden py-2 [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
      <ul
        className={`marquee flex w-max gap-3 ${reverse ? "marquee-reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: `${items.length * 4}s` }}
        aria-label={label}
      >
        {list.map((name, i) => (
          <li
            key={i}
            aria-hidden={i >= items.length}
            className="rounded-full bg-white px-5 py-3 text-[15px] font-semibold whitespace-nowrap text-forest ring-1 ring-forest/5"
          >
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function WorksWith() {
  return (
    <section className="bg-paper py-24 sm:py-28">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <Eyebrow>Works with</Eyebrow>
        <h2 className="mt-3 text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-forest sm:text-[44px]">
          The banks and apps you already use.
        </h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        <p className="text-center text-[13px] font-bold tracking-[0.16em] text-ink2 uppercase">Bank SMS</p>
        <Row items={banks} label="Bank SMS formats Savvo reads" />
        <p className="pt-4 text-center text-[13px] font-bold tracking-[0.16em] text-ink2 uppercase">
          Payment app alerts
        </p>
        <Row items={apps} reverse label="Payment apps whose alerts Savvo can read" />
      </div>
      <p className="mx-auto mt-8 max-w-xl px-5 text-center text-[12.5px] text-ink2">
        Names belong to their owners. Savvo isn&apos;t affiliated with or endorsed by any bank or payment app.
      </p>
    </section>
  );
}
