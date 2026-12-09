import { useState } from "react";
import {
  ArrowRight,
  Ban,
  BadgePercent,
  Check,
  Clock,
  CreditCard,
  Layers,
  Music2,
  PhoneCall,
  RadioTower,
  TrendingDown,
  Trophy,
  Users,
  Wrench,
} from "lucide-react";
import { Reveal } from "./reveal";
import { SITE_PHONE } from "@/lib/site-contact";

/* ------------------------------ Help topics ------------------------------- */

const helpTopics = [
  {
    id: "billing",
    icon: CreditCard,
    label: "Billing Problem",
    points: [
      "Charged more than you expected",
      "Understand monthly and yearly prices",
      "Change your card or ask about a charge",
    ],
    cta: "Call about billing",
  },
  {
    id: "cancel",
    icon: Ban,
    label: "Cancel My Plan",
    points: [
      "Learn how cancelling works",
      "Stop your plan from renewing",
      "Move your service to a new car or radio",
    ],
    cta: "Call to cancel",
  },
  {
    id: "plans",
    icon: Music2,
    label: "Plans and Prices",
    points: [
      "Ask about yearly plans that cost less",
      "Plans for one car, many cars or a business",
      "Ask about current offers and channels",
    ],
    cta: "Call about plans",
  },
  {
    id: "signal",
    icon: RadioTower,
    label: "Radio Not Working",
    points: [
      "Fix “No Signal”, “Check Antenna” or loading messages",
      "Learn how to test your radio on Channel 184",
      "Ask for a signal refresh or to turn your radio on",
    ],
    cta: "Call for help",
  },
  {
    id: "parts",
    icon: Wrench,
    label: "Parts",
    points: [
      "Car antennas and power cords",
      "Dashboard docks and holders",
      "Advice on what fits your car",
    ],
    cta: "Call about parts",
  },
];

export function HelpTopics() {
  const fallback = helpTopics[0]!;
  const [active, setActive] = useState(fallback.id);
  const topic = helpTopics.find((t) => t.id === active) ?? fallback;

  return (
    <section id="help-topics" className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
      <Reveal>
        <p className="eyebrow">Pick a Topic</p>
        <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
          What do you need help with?
        </h2>
      </Reveal>

      <Reveal delay={120}>
        <div className="panel mt-12 grid overflow-hidden lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.3fr)]">
          <div
            role="tablist"
            aria-label="Help topics"
            className="flex gap-2 overflow-x-auto border-b border-border p-3 lg:flex-col lg:overflow-visible lg:border-r lg:border-b-0 lg:p-5"
          >
            {helpTopics.map((t) => {
              const selected = t.id === active;
              return (
                <button
                  key={t.id}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="help-topic-panel"
                  onClick={() => setActive(t.id)}
                  className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3.5 text-left text-sm font-bold transition-colors duration-200 lg:w-full ${
                    selected
                      ? "bg-primary text-primary-foreground shadow-md"
                      : "text-foreground/80 hover:bg-primary/10"
                  }`}
                >
                  <t.icon className="size-5 shrink-0" />
                  <span className="whitespace-nowrap">{t.label}</span>
                </button>
              );
            })}
          </div>

          <div
            key={topic.id}
            id="help-topic-panel"
            role="tabpanel"
            className="animate-fade-in flex flex-col justify-center gap-6 p-7 sm:p-10 lg:p-14"
          >
            <span className="grid size-14 place-items-center rounded-2xl bg-primary/12">
              <topic.icon className="size-7 text-primary" />
            </span>
            <h3 className="text-2xl font-bold sm:text-3xl">{topic.label}</h3>
            <ul className="space-y-3">
              {topic.points.map((p) => (
                <li key={p} className="flex items-start gap-3 text-sm text-foreground/90">
                  <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                  {p}
                </li>
              ))}
            </ul>
            <a
              href={`tel:${SITE_PHONE.raw}`}
              className="inline-flex w-fit flex-wrap items-center gap-2 rounded-full bg-primary px-7 py-3.5 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.02]"
            >
              {topic.cta} · {SITE_PHONE.display} <ArrowRight className="size-4" />
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

/* --------------------------------- Savings -------------------------------- */

const featuredSaving = {
  icon: BadgePercent,
  title: "Save on Your Plan",
  body: "Yearly plans can cost less than paying month by month. Ask us what you may qualify for.",
};

const savingsIdeas = [
  {
    icon: Users,
    title: "Save as a Family",
    body: "Put more than one radio on a plan and pay less overall.",
  },
  {
    icon: Trophy,
    title: "Sports for Less",
    body: "Ask about current offers on sports channels.",
  },
  {
    icon: TrendingDown,
    title: "Pay Less Each Month",
    body: "See if there is a plan that costs you less every month.",
  },
  {
    icon: Layers,
    title: "Easy Savings",
    body: "Put your radios together on one plan, and we'll help you find the best price.",
  },
];

export function SavingsSection() {
  return (
    <section
      id="savings"
      className="relative isolate overflow-hidden"
      style={{ background: "oklch(0.15 0.012 60)" }}
    >
      <div
        className="pointer-events-none absolute -top-32 -right-24 -z-10 size-[28rem] rounded-full opacity-30"
        style={{
          background: "radial-gradient(circle, oklch(0.72 0.18 55) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="eyebrow" style={{ color: "oklch(0.85 0.15 65)" }}>
            Save Money
          </p>
          <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
            Ways to pay less for your radio
          </h2>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-white/70">
            Ask us which of these you may qualify for.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-[1.1fr_1fr_1fr]">
          <Reveal className="sm:col-span-2 lg:col-span-1 lg:row-span-2">
            <div
              className="flex h-full flex-col justify-between gap-12 rounded-3xl p-8 sm:p-10"
              style={{
                background: "linear-gradient(150deg, oklch(0.72 0.19 58), oklch(0.55 0.2 40))",
                boxShadow: "0 30px 60px -20px oklch(0.65 0.19 55 / 45%)",
              }}
            >
              <featuredSaving.icon className="size-10 text-white" />
              <div>
                <h3 className="text-2xl font-extrabold text-white sm:text-3xl">
                  {featuredSaving.title}
                </h3>
                <p className="mt-4 text-sm leading-relaxed text-white/90 sm:text-base">
                  {featuredSaving.body}
                </p>
                <a
                  href={`tel:${SITE_PHONE.raw}`}
                  className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-black transition-transform duration-200 hover:scale-[1.03]"
                >
                  Ask by phone · {SITE_PHONE.display} <ArrowRight className="size-4" />
                </a>
              </div>
            </div>
          </Reveal>

          {savingsIdeas.map((s, i) => (
            <Reveal key={s.title} delay={80 + i * 80}>
              <div
                className="h-full rounded-3xl p-7"
                style={{
                  background: "oklch(1 0 0 / 6%)",
                  border: "1px solid oklch(1 0 0 / 12%)",
                }}
              >
                <span
                  className="grid size-11 place-items-center rounded-xl"
                  style={{ background: "oklch(0.72 0.18 55 / 22%)" }}
                >
                  <s.icon className="size-5" style={{ color: "oklch(0.88 0.13 70)" }} />
                </span>
                <h3 className="mt-5 text-lg font-bold text-white">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/70">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <p className="mt-8 max-w-3xl text-xs leading-relaxed text-white/50">
            Offers change over time and may not be available to everyone. Prices on this page are
            not promises.
          </p>
          <p
            className="mt-4 rounded-xl px-5 py-3 text-center text-xs font-bold"
            style={{
              background: "oklch(0.55 0.2 25 / 18%)",
              border: "1px solid oklch(0.65 0.2 25 / 35%)",
              color: "oklch(0.85 0.1 25)",
            }}
          >
            Note: Plans are sold separately from the radio itself.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- Call desk ------------------------------- */

const callReasons = [
  "Turn on your radio",
  "Ask about a charge",
  "Get help cancelling",
  "Cancel your plan",
];

export function CallDesk() {
  return (
    <section id="call-desk" className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
      <div
        className="relative overflow-hidden rounded-[2.25rem] p-8 sm:p-12 lg:p-16"
        style={{
          background: "linear-gradient(135deg, oklch(0.16 0.014 60), oklch(0.24 0.04 50))",
          boxShadow: "0 40px 80px -30px oklch(0 0 0 / 0.5)",
        }}
      >
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full opacity-30"
          style={{
            background: "radial-gradient(circle, oklch(0.72 0.18 55) 0%, transparent 70%)",
            filter: "blur(50px)",
          }}
        />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <Reveal>
              <p className="eyebrow" style={{ color: "oklch(0.85 0.15 65)" }}>
                Need Help?
              </p>
              <h2 className="mt-5 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                Give us a call
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
                We can help with turning on your radio, signal problems, billing and plans. Call
                the number below and tell us what's going on.
              </p>
            </Reveal>
            <Reveal delay={100}>
              <ul className="mt-8 flex flex-wrap gap-3">
                {callReasons.map((r) => (
                  <li key={r}>
                    <a
                      href={`tel:${SITE_PHONE.raw}`}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold text-white transition-colors duration-200 hover:bg-white/20"
                      style={{
                        background: "oklch(1 0 0 / 10%)",
                        border: "1px solid oklch(0.72 0.18 55 / 50%)",
                      }}
                    >
                      <PhoneCall className="size-3.5" style={{ color: "oklch(0.85 0.15 65)" }} />
                      {r}
                    </a>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <div
              className="rounded-3xl p-8 text-center sm:p-10"
              style={{
                background: "oklch(0.1 0.01 60 / 70%)",
                border: "1px solid oklch(0.72 0.18 55 / 45%)",
                boxShadow: "0 0 50px oklch(0.72 0.18 55 / 20%)",
              }}
            >
              <p className="text-[0.7rem] font-bold tracking-[0.22em] text-white/60 uppercase">
                Toll-free number
              </p>
              <a
                href={`tel:${SITE_PHONE.raw}`}
                className="mt-4 block font-display text-3xl font-extrabold tracking-tight text-white transition-transform duration-200 hover:scale-[1.03] sm:text-4xl"
              >
                {SITE_PHONE.display}
              </a>
              <a
                href={`tel:${SITE_PHONE.raw}`}
                className="mt-6 inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold text-white"
                style={{
                  background: "linear-gradient(135deg, oklch(0.72 0.19 58), oklch(0.58 0.22 42))",
                  boxShadow: "0 4px 24px oklch(0.65 0.19 55 / 45%)",
                }}
              >
                <PhoneCall className="size-4" /> Call now
              </a>
              <p className="mt-6 flex items-start justify-center gap-2 text-xs leading-relaxed text-white/60">
                <Clock className="mt-0.5 size-3.5 shrink-0" />
                Toll-free · Mon–Fri 8 AM–8 PM ET · Sat 9 AM–5 PM ET
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------- Setup and moving radios ------------------------ */

const setupSteps = [
  {
    n: "01",
    title: "Find your radio ID",
    body: "Every satellite radio has an ID. We show you where to find it on the screen or on the tuner label.",
  },
  {
    n: "02",
    title: "Get your details ready",
    body: "Keep your radio ID, your account details and the car's year, make and model handy.",
  },
  {
    n: "03",
    title: "Set up or move your radio",
    body: "Setting up a new radio or moving one to a new car? We explain what to do, and when your service plan needs updating.",
  },
  {
    n: "04",
    title: "Check the signal",
    body: "Once it is on, we help you confirm the channels play well and the antenna has a clear view of the sky.",
  },
];

export function SetupGuide() {
  return (
    <section id="setup" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="eyebrow">Setup and Moving</p>
          <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
            Setting up, or moving your radio to a new car
          </h2>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            New radio, new car, or a different tuner kit? Here is what to have ready and how we can
            help you through it.
          </p>
        </Reveal>

        <ol className="mt-14 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {setupSteps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 100}>
              <div className="panel h-full p-7">
                <span className="font-display text-xs font-bold tracking-[0.2em] text-primary">
                  {s.n}
                </span>
                <h3 className="mt-3 text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>

        <Reveal delay={200}>
          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-2xl border border-border bg-background/50 p-6 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
              Not sure which step you are on? Call us and we will guide you. Changes to your service
              plan are made with your service provider.
            </p>
            <a
              href={`tel:${SITE_PHONE.raw}`}
              className="inline-flex shrink-0 items-center gap-2 text-sm font-bold text-primary"
            >
              Call {SITE_PHONE.display} <ArrowRight className="size-4" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
