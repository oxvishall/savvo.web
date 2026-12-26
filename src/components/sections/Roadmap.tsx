import { Reveal } from "@/components/ui";
import { site } from "@/lib/site";

// From the build plan's open items; nothing here is shipped yet.
const items: { when: "Next" | "Later"; title: string; body: string }[] = [
  ...(site.launched
    ? []
    : [
        {
          when: "Next" as const,
          title: "Out on the Play Store",
          body: "Friends are testing it every day for two weeks first.",
        },
      ]),
  {
    when: "Next",
    title: "Quick add by voice",
    body: "Say “doodh wale ko 600 diye” and get ₹600 in Groceries, today.",
  },
  {
    when: "Later",
    title: "Ask about your money",
    body: "“How much on food in November?” Answered from totals and categories only.",
  },
  {
    when: "Later",
    title: "iPhone, through Shortcuts",
    body: "iPhones don’t let apps read SMS, so a one-minute setup will forward bank messages to Savvo.",
  },
  {
    when: "Later",
    title: "Backup, if you want it",
    body: "Encrypted, in your own Google Drive, to move to a new phone. Off until you turn it on.",
  },
];

export function Roadmap() {
  return (
    <section className="bg-page pt-24 lg:pt-40">
      <div className="wrap grid gap-x-[7vw] gap-y-10 lg:grid-cols-[1fr_1.35fr]">
        <Reveal className="lg:sticky lg:top-[16svh] lg:self-start">
          <h2 className="display h2">What’s next</h2>
          <p className="lead mt-5 max-w-[26em] text-ink2">Everything above works in the app today. These don’t yet.</p>
        </Reveal>
        <ol className="border-t border-rule">
          {items.map((it) => (
            <li
              key={it.title}
              data-row
              className="grid gap-x-8 gap-y-1 border-b border-rule py-6 sm:grid-cols-[72px_1fr] lg:py-7"
            >
              <span className="pt-1 text-[16px] font-medium text-deep">{it.when}</span>
              <div>
                <h3 className="display h3">{it.title}</h3>
                <p className="mt-1.5 max-w-[34em] text-[17px] leading-[1.5] text-ink2">{it.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
