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

/** One endless strip of names; the list is repeated once so the loop is seamless. */
function Row({ items, reverse = false, label }: { items: string[]; reverse?: boolean; label: string }) {
  return (
    <div className="marquee-wrap overflow-hidden py-1.5 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
      <ul
        className={`marquee flex w-max gap-3 px-1.5 ${reverse ? "marquee-reverse" : ""}`}
        style={{ ["--marquee-duration" as string]: `${items.length * 3.2}s` }}
        aria-label={label}
      >
        {[...items, ...items].map((name, i) => {
          const copy = i >= items.length;
          return (
            <li
              key={i}
              data-copy={copy || undefined}
              aria-hidden={copy || undefined}
              className="flex items-center gap-2.5 rounded-full bg-surface py-2 pr-5 pl-2 text-[15px] font-medium whitespace-nowrap text-heading ring-1 ring-line"
            >
              <span className="grid size-7 place-items-center rounded-full bg-mint/40 text-[12px] font-bold text-accent" aria-hidden>
                {name.replace(/^\+ /, "").charAt(0).toUpperCase()}
              </span>
              {name}
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function WorksWith() {
  return (
    <section className="bg-paper py-24 sm:py-28">
      <Reveal className="mx-auto max-w-3xl px-5 text-center">
        <h2 className="text-[32px] leading-[1.1] font-extrabold tracking-[-0.025em] text-heading sm:text-[44px]">
          Works with your bank and payment apps
        </h2>
      </Reveal>
      <div className="mt-10 space-y-3">
        <p className="text-center text-[15px] font-semibold text-ink2">Bank SMS</p>
        <Row items={banks} label="Bank SMS formats Savvo reads" />
        <p className="pt-4 text-center text-[15px] font-semibold text-ink2">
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
