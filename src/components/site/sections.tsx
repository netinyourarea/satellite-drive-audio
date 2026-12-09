import { useState } from "react";
import {
  ArrowRight,
  Compass,
  Car,
  KeyRound,
  Headphones,
  ShieldCheck,
  MessageCircle,
  Sparkles,
  LifeBuoy,
  Quote,
  Search,
} from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Reveal } from "./reveal";
import { SITE_PHONE } from "@/lib/site-contact";

import heroInterior from "@/assets/hero-interior.jpg";
import driverInfotainment from "@/assets/driver-infotainment.jpg";
import svcRadio from "@/assets/svc-radio.jpg";
import svcWheel from "@/assets/svc-wheel.jpg";
import svcConsole from "@/assets/svc-console.jpg";
import svcAudio from "@/assets/svc-audio.jpg";
import compatDash from "@/assets/compat-dash.jpg";
import bannerRoad from "@/assets/banner-road.jpg";
import supportPerson from "@/assets/support-person.jpg";
import techCockpit from "@/assets/tech-cockpit.jpg";
import ctaDash from "@/assets/cta-dash.jpg";

/* ---------------------------------- Hero --------------------------------- */

const stats = [
  { value: "Mon–Sat", label: "We're Open" },
  { value: "Free", label: "First Call" },
  { value: "Plain", label: "Simple Answers" },
];

export function Hero() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden"
      style={{ minHeight: "100svh", display: "flex", flexDirection: "column" }}
    >
      {/* ── Full-bleed background image — NO white overlay ── */}
      <img
        src={heroInterior}
        alt="Modern vehicle interior with dashboard and infotainment display"
        width={1600}
        height={1104}
        className="absolute inset-0 -z-20 size-full object-cover object-center"
        style={{ objectPosition: "65% center" }}
      />

      {/* Left-side subtle gradient scrim for contrast */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          background:
            "linear-gradient(to right, oklch(0.06 0.008 60 / 0.94) 0%, oklch(0.06 0.008 60 / 0.78) 42%, oklch(0.06 0.008 60 / 0.1) 68%, transparent 80%)",
        }}
      />
      {/* Top vignette for navbar */}
      <div
        className="absolute inset-x-0 top-0 -z-10 h-36"
        style={{
          background: "linear-gradient(to bottom, oklch(0.06 0.008 60 / 0.7), transparent)",
        }}
      />
      {/* Bottom vignette for smooth transition */}
      <div
        className="absolute inset-x-0 bottom-0 -z-10 h-28"
        style={{
          background: "linear-gradient(to top, var(--color-background), transparent)",
        }}
      />

      {/* ── Main Content Container ── */}
      <div
        className="mx-auto flex w-full max-w-[88rem] flex-1 items-center px-5 lg:px-10"
        style={{ paddingTop: "7.5rem", paddingBottom: "4.5rem" }}
      >
        {/* Left Side Content - Glassmorphic Card Layout */}
        <div
          className="hero-fade-up-1 relative w-full max-w-[580px] overflow-hidden rounded-[2.25rem] p-7 sm:p-9 lg:p-10"
          style={{
            background: "oklch(0.12 0.01 60 / 55%)",
            border: "1px solid oklch(1 0 0 / 14%)",
            backdropFilter: "blur(20px)",
            boxShadow:
              "0 30px 70px -15px oklch(0 0 0 / 0.6), inset 0 1px 0 oklch(1 0 0 / 0.2)",
          }}
        >
          {/* Subtle accent corner glow */}
          <div
            className="pointer-events-none absolute -top-20 -left-20 size-48 rounded-full opacity-30"
            style={{
              background: "radial-gradient(circle, oklch(0.72 0.18 55) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />

          {/* Eyebrow Pill */}
          <div className="hero-fade-up-1 flex items-center">
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-bold tracking-wider uppercase"
              style={{
                background: "oklch(0.72 0.18 55 / 22%)",
                border: "1px solid oklch(0.72 0.18 55 / 45%)",
                color: "oklch(0.9 0.12 70)",
              }}
            >
              <span
                className="size-2 rounded-full animate-pulse"
                style={{ background: "oklch(0.85 0.15 65)", boxShadow: "0 0 8px oklch(0.85 0.15 65)" }}
              />
              Friendly help for your car radio
            </span>
          </div>

          {/* Main Title */}
          <h1
            className="hero-fade-up-2 mt-5 font-extrabold leading-[1.06] tracking-tight"
            style={{ fontSize: "clamp(2.4rem, 4.5vw, 3.6rem)", color: "#ffffff" }}
          >
            Better{" "}
            <span
              style={{
                backgroundImage:
                  "linear-gradient(135deg, oklch(0.92 0.12 75), oklch(0.72 0.19 55))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Car Radio,
            </span>
            <br />
            Better Drives
          </h1>

          {/* Body Paragraph */}
          <p
            className="hero-fade-up-3 mt-4 text-base leading-relaxed"
            style={{ color: "oklch(0.9 0.005 80 / 0.88)" }}
          >
            We help with satellite radio setup, signal problems and car audio upgrades. Call us, tell
            us what you drive, and we'll guide you step by step.
          </p>

          {/* Key Benefit Highlights */}
          <div className="hero-fade-up-3 mt-6 grid gap-2.5 sm:grid-cols-2">
            {[
              "Help for your exact car",
              "Easy-to-follow answers",
              "Independent and unbiased",
              "No pressure to buy",
            ].map((text) => (
              <div key={text} className="flex items-center gap-2.5 text-xs font-semibold text-white/90">
                <span
                  className="grid size-5 shrink-0 place-items-center rounded-full"
                  style={{ background: "oklch(0.72 0.18 55 / 30%)", border: "1px solid oklch(0.72 0.18 55 / 50%)" }}
                >
                  <ShieldCheck className="size-3 text-amber-400" />
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>

          {/* Action CTAs */}
          <div className="hero-fade-up-4 mt-8 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
            <a
              href={`tel:${SITE_PHONE.raw}`}
              className="group inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-bold transition-all duration-200 hover:scale-[1.02]"
              style={{
                background: "linear-gradient(135deg, oklch(0.72 0.19 58), oklch(0.58 0.22 42))",
                color: "#ffffff",
                boxShadow: "0 4px 24px oklch(0.65 0.19 55 / 45%)",
              }}
            >
              Call {SITE_PHONE.display}
              <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
            </a>
          </div>

          {/* Divider */}
          <div className="my-7 h-px w-full" style={{ background: "oklch(1 0 0 / 12%)" }} />

          {/* Bottom Stats Row inside Card */}
          <div className="hero-fade-up-5 grid grid-cols-3 gap-2 text-center">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col">
                <span
                  className="font-display text-lg font-extrabold sm:text-xl"
                  style={{ color: "oklch(0.9 0.12 70)" }}
                >
                  {s.value}
                </span>
                <span className="mt-0.5 text-[0.65rem] font-semibold text-white/60 uppercase tracking-wider">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


/* ---------------------------------- About -------------------------------- */


export function AboutSplit() {
  return (
    <section id="about" className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-20">
        <div>
          <Reveal>
            <p className="eyebrow">About Us</p>
            <h2 className="mt-5 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
              Car radios shouldn't be confusing
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-muted-foreground">
              <p>
                The radio in a car used to be a simple dial. Today it is part of a screen, speakers and
                an antenna, and it's hard to know what yours can do or what would improve it.
              </p>
              <p>
                We help with satellite radio equipment, vehicle audio and everyday questions. Tell us the
                year, make and model of your car, and we'll explain what fits and what your options are.
              </p>
              <p>
                No pressure and no technical words. Just clear answers from people who do this
                every day.
              </p>
            </div>
          </Reveal>
          <Reveal delay={180}>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-border pt-8 sm:grid-cols-3">
              {[
                ["Your car first", "Help based on what you drive"],
                ["Simple words", "No jargon"],
                ["Independent", "Not tied to one company"],
              ].map(([t, d]) => (
                <div key={t}>
                  <dt className="font-display text-sm font-bold text-primary">{t}</dt>
                  <dd className="mt-1 text-xs leading-relaxed text-muted-foreground">{d}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <Reveal delay={120}>
          <div className="relative">
            <div className="zoom-media rounded-[2rem] border border-border">
              <img
                src={driverInfotainment}
                alt="Driver inside a modern vehicle interacting with the infotainment touchscreen"
                loading="lazy"
                width={1200}
                height={1408}
                className="aspect-4/5 w-full object-cover lg:aspect-4/5"
              />
            </div>
            <div className="panel absolute -bottom-6 left-4 max-w-[16rem] p-5 sm:left-8">
              <p className="font-display text-sm font-bold">Made for your car</p>
              <p className="mt-1.5 text-xs leading-relaxed text-muted-foreground">
                We always start with your car, not a sales pitch.
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* -------------------------------- Services -------------------------------- */

const services = [
  {
    n: "01",
    title: "Radio Setup and Equipment",
    body: "Learn how satellite radio works, which tuner kit suits your car, and what you need to get it running.",
    img: svcRadio,
    alt: "Car infotainment screen showing a radio interface at night",
  },
  {
    n: "02",
    title: "Will It Work in My Car?",
    body: "Tell us the year, make and model of your car. We'll explain which radios, head units and speakers may suit it.",
    img: svcWheel,
    alt: "Close-up of steering wheel audio control buttons in a modern car",
  },
  {
    n: "03",
    title: "Signal and Antenna Help",
    body: "Dropouts or a weak signal? We'll talk through antenna placement, cables and the usual causes.",
    img: svcConsole,
    alt: "Center console rotary controller and digital display in a premium car",
  },
  {
    n: "04",
    title: "Help With Your Car Audio",
    body: "Thinking about a touchscreen, speakers or a subwoofer? Or confused by a setting? We'll help you work it out.",
    img: svcAudio,
    alt: "Premium car door speaker grille with ambient lighting",
  },
];

export function Services() {
  return (
    <section id="services" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal>
            <p className="eyebrow">What We Do</p>
            <h2 className="mt-5 max-w-xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
              How we can help
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Four ways we can make your car radio easier to use.
            </p>
          </Reveal>
        </div>

        <ul className="mt-14 space-y-5">
          {services.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 80}>
              <article
                className={`zoom-media panel group grid overflow-hidden lg:grid-cols-[1fr_1.15fr] ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div className="relative min-h-[220px] overflow-hidden lg:min-h-[300px]">
                  <img
                    src={s.img}
                    alt={s.alt}
                    loading="lazy"
                    width={1000}
                    height={750}
                    className="absolute inset-0 size-full object-cover"
                  />
                  {/* Clean image - no white overlay */}
                </div>
                <div className="flex flex-col justify-center gap-4 p-7 sm:p-10 lg:p-14">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-primary">
                    {s.n}
                  </span>
                  <h3 className="text-xl font-bold sm:text-2xl">{s.title}</h3>
                  <p className="max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {s.body}
                  </p>
                  <a
                    href={`tel:${SITE_PHONE.raw}`}
                    className="mt-1 inline-flex w-fit items-center gap-2 text-sm font-bold text-primary transition-transform duration-200 group-hover:translate-x-1"
                  >
                    Call {SITE_PHONE.display} <ArrowRight className="size-4" />
                  </a>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ Compatibility ----------------------------- */

const years = Array.from({ length: 30 }, (_, i) => `${2026 - i}`);
const makes = [
  "Acura",
  "Alfa Romeo",
  "Audi",
  "Bentley",
  "BMW",
  "Buick",
  "Cadillac",
  "Chevrolet",
  "Chrysler",
  "Dodge",
  "Fiat",
  "Ford",
  "Genesis",
  "GMC",
  "Honda",
  "Hyundai",
  "Infiniti",
  "Jaguar",
  "Jeep",
  "Kia",
  "Land Rover",
  "Lexus",
  "Lincoln",
  "Mazda",
  "Mercedes-Benz",
  "Mini",
  "Mitsubishi",
  "Nissan",
  "Polestar",
  "Porsche",
  "Ram",
  "Rivian",
  "Subaru",
  "Tesla",
  "Toyota",
  "Volkswagen",
  "Volvo",
];

export function Compatibility() {
  const [form, setForm] = useState({ year: "", make: "", model: "" });
  const [result, setResult] = useState<string | null>(null);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.year || !form.make || !form.model.trim()) {
      setResult("Please fill in the year, make and model of your car.");
      return;
    }
    setResult(
      `Thank you. We've got your ${form.year} ${form.make} ${form.model.trim()}. Someone will look at it and get back to you with simple answers.`,
    );
  };

  const field =
    "w-full rounded-xl border border-input bg-background/70 px-4 py-3.5 text-sm text-foreground outline-none transition-colors focus:border-primary/70 focus:ring-2 focus:ring-primary/25";

  return (
    <section id="compatibility" className="relative isolate overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <img
          src={compatDash}
          alt="Modern vehicle dashboard with digital instrument cluster at night"
          loading="lazy"
          width={1408}
          height={1008}
          className="size-full object-cover"
        />
        {/* Clean background image with subtle dark vignette for form readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-transparent" />
      </div>

      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-20">
          <div>
            <Reveal>
              <p className="eyebrow">Your Car</p>
              <h2 className="mt-5 text-3xl leading-tight font-extrabold text-white sm:text-4xl lg:text-[2.75rem]">
                Not sure what your car can do?
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85">
                Two cars that look the same can have different radios. Tell us a few details about
                yours and we'll explain what it may be able to do.
              </p>
            </Reveal>
            <Reveal delay={160}>
              <ul className="mt-8 space-y-3">
                {[
                  "Takes less than a minute",
                  "Just your car's year, make and model",
                  "A person reads it and gets back to you",
                ].map((t) => (
                  <li key={t} className="flex items-start gap-3 text-sm text-white/85">
                    <ShieldCheck className="mt-0.5 size-4 shrink-0 text-primary" />
                    {t}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>

          <Reveal delay={140}>
            <form onSubmit={submit} className="panel p-7 sm:p-9">
              <div className="flex items-center gap-3">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary/15">
                  <Search className="size-4 text-primary" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold">Tell Us About Your Car</p>
                  <p className="truncate text-xs text-muted-foreground">
                    Just three quick questions
                  </p>
                </div>
              </div>

              <div className="mt-7 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Year
                    </span>
                    <select
                      className={field}
                      value={form.year}
                      onChange={(e) => setForm({ ...form, year: e.target.value })}
                    >
                      <option value="">Select year</option>
                      {years.map((y) => (
                        <option key={y} value={y}>
                          {y}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="block">
                    <span className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                      Make
                    </span>
                    <select
                      className={field}
                      value={form.make}
                      onChange={(e) => setForm({ ...form, make: e.target.value })}
                    >
                      <option value="">Select make</option>
                      {makes.map((m) => (
                        <option key={m} value={m}>
                          {m}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>
                <label className="block">
                  <span className="mb-2 block text-xs font-semibold tracking-wide text-muted-foreground uppercase">
                    Model
                  </span>
                  <input
                    className={field}
                    placeholder="e.g. Grand Cherokee Limited"
                    value={form.model}
                    onChange={(e) => setForm({ ...form, model: e.target.value })}
                  />
                </label>
              </div>

              <button
                type="submit"
                className="mt-7 w-full rounded-full bg-primary px-6 py-4 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.01]"
              >
                Send
              </button>

              {result && (
                <p className="animate-fade-in mt-5 rounded-xl border border-primary/25 bg-primary/10 p-4 text-sm leading-relaxed text-foreground/90">
                  {result}
                </p>
              )}

              <p className="mt-4 text-[0.7rem] leading-relaxed text-muted-foreground">
                This is general advice. Every car is a little different.
              </p>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- How it works ----------------------------- */

const steps = [
  {
    n: "01",
    title: "Tell us about your car",
    body: "Give us the year, make and model, and what you want from your audio.",
  },
  {
    n: "02",
    title: "Check compatibility",
    body: "We look at what fits your car and explain your options in plain words.",
  },
  {
    n: "03",
    title: "Get clear help",
    body: "We answer your questions and walk you through each step, from setup to signal.",
  },
  {
    n: "04",
    title: "Enquire and enjoy",
    body: "Call us about the equipment you've chosen, then get back on the road with better sound.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="eyebrow">How It Works</p>
          <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
            It's easy to get started
          </h2>
        </Reveal>

        <ol className="mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {steps.map((s, i) => (
            <Reveal as="li" key={s.n} delay={i * 140}>
              <div className="relative lg:pr-6">
                <div className="flex items-center gap-4">
                  <span className="grid size-12 shrink-0 place-items-center rounded-full border border-primary/40 bg-primary/10 font-display text-sm font-bold text-primary">
                    {s.n}
                  </span>
                  <span className="hidden h-px flex-1 bg-gradient-to-r from-primary/50 to-transparent lg:block" />
                </div>
                <h3 className="mt-6 text-lg font-bold">{s.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* --------------------------------- Banner --------------------------------- */

export function CinematicBanner() {
  return (
    <section className="relative isolate overflow-hidden">
      <img
        src={bannerRoad}
        alt="Modern car driving on an open mountain highway at golden hour"
        loading="lazy"
        width={1920}
        height={912}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      {/* Clean vivid road image with dark vignette for crisp text contrast */}
      <div className="absolute inset-0 -z-10 bg-black/50" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-black/70 via-transparent to-black/50" />

      <div className="mx-auto max-w-[88rem] px-5 py-28 text-center lg:px-10 lg:py-44">
        <Reveal>
          <h2 className="mx-auto max-w-3xl text-4xl leading-[1.05] font-extrabold text-white sm:text-5xl lg:text-6xl">
            Good music makes the road shorter.
          </h2>
        </Reveal>
        <Reveal delay={110}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-white/90">
            Whether it's the daily commute or a weekend trip, the right radio and speakers make every
            drive better. We'll help you choose and get them working.
          </p>
        </Reveal>
        <Reveal delay={200}>
          <a
            href={`tel:${SITE_PHONE.raw}`}
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.03]"
          >
            Call {SITE_PHONE.display} <ArrowRight className="size-4" />
          </a>
        </Reveal>
      </div>
    </section>
  );
}

/* --------------------------------- Support -------------------------------- */

const benefits = [
  {
    icon: Compass,
    title: "Clear Answers",
    body: "We explain the equipment and options so you know what you're choosing.",
  },
  {
    icon: Car,
    title: "Made for Your Car",
    body: "We check compatibility for your year, make and model first.",
  },
  {
    icon: Sparkles,
    title: "Easy and Simple",
    body: "Easy to reach by phone, with clear steps and no confusing words.",
  },
  {
    icon: LifeBuoy,
    title: "A Real Person",
    body: "A real person who stays with you until your question is answered.",
  },
];

export function SupportSection() {
  return (
    <section id="support" className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
      <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-20">
        <Reveal>
          <div className="zoom-media rounded-[2rem] border border-border">
            <img
              src={supportPerson}
              alt="Person inside a premium vehicle adjusting the infotainment system"
              loading="lazy"
              width={1200}
              height={1312}
              className="aspect-4/5 w-full object-cover"
            />
          </div>
        </Reveal>

        <div>
          <Reveal delay={80}>
            <p className="eyebrow">Why Choose Us</p>
            <h2 className="mt-5 text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
              Why people call us
            </h2>
          </Reveal>
          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {benefits.map((b, i) => (
              <Reveal as="li" key={b.title} delay={120 + i * 80}>
                <div className="h-full rounded-2xl border border-border bg-surface/50 p-6 transition-colors duration-300 hover:border-primary/40">
                  <span className="grid size-10 place-items-center rounded-xl bg-primary/12">
                    <b.icon className="size-5 text-primary" />
                  </span>
                  <h3 className="mt-5 text-base font-bold">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{b.body}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------- Technology ------------------------------- */

const labels = [
  {
    title: "The screen",
    body: "Where you pick channels and change settings.",
    pos: "left-[6%] top-[10%]",
  },
  {
    title: "Steering wheel buttons",
    body: "Change the station without taking your hands off the wheel.",
    pos: "left-[6%] bottom-[10%]",
  },
  {
    title: "Speakers",
    body: "They decide how good your music sounds.",
    pos: "right-[6%] top-[10%]",
  },
  {
    title: "Phone and apps",
    body: "Play music from your phone, and hear directions.",
    pos: "right-[6%] bottom-[10%]",
  },
];

export function Technology() {
  return (
    <section id="technology" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <Reveal>
            <p className="eyebrow">Inside Your Car</p>
            <h2 className="mt-5 max-w-xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
              Know the parts of your car audio
            </h2>
          </Reveal>
          <Reveal delay={90}>
            <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
              Your car's sound system has a few main parts. Here's what each one does.
            </p>
          </Reveal>
        </div>

        <Reveal delay={140}>
          <div className="relative mt-14 overflow-hidden rounded-[2rem] border border-border">
            <img
              src={techCockpit}
              alt="Wide view of a modern luxury car cockpit with dashboard and infotainment display"
              loading="lazy"
              width={1600}
              height={1008}
              className="aspect-16/10 w-full object-cover"
            />
            {/* Clean cockpit image - no white overlay */}
            <div className="absolute inset-0 hidden lg:block">
              {labels.map((l) => (
                <div
                  key={l.title}
                  className={`absolute w-56 rounded-xl border border-border bg-background/80 p-4 backdrop-blur-md ${l.pos}`}
                >
                  <p className="flex items-center gap-2 font-display text-xs font-bold text-primary">
                    <span className="size-1.5 rounded-full bg-primary" />
                    {l.title}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground">{l.body}</p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:hidden">
          {labels.map((l, i) => (
            <Reveal as="li" key={l.title} delay={i * 70}>
              <div className="h-full rounded-xl border border-border bg-background/50 p-5">
                <p className="font-display text-sm font-bold text-primary">{l.title}</p>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{l.body}</p>
              </div>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ------------------------------ Testimonials ------------------------------ */

const testimonials = [
  {
    quote:
      "I didn't know if my SUV could get satellite radio. They asked a few questions and explained it in a way I understood.",
    name: "Denise R.",
    detail: "Crossover owner · Ohio",
  },
  {
    quote:
      "Nobody rushed me. I asked the same question twice and they answered kindly both times.",
    name: "Marcus T.",
    detail: "Daily commuter · Texas",
  },
  {
    quote:
      "It took one short call. They told me what to do and left the choice up to me.",
    name: "Priya S.",
    detail: "Sedan owner · New Jersey",
  },
];

export function Testimonials() {
  return (
    <section
      id="satellite-radio"
      className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32"
    >
      <Reveal>
        <p className="eyebrow">Kind Words</p>
        <h2 className="mt-5 max-w-2xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
          What people say about us
        </h2>
      </Reveal>

      <ul className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <Reveal as="li" key={t.name} delay={i * 110}>
            <figure className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface/50 p-8 transition-colors duration-300 hover:border-primary/40">
              <Quote className="size-6 text-primary/70" />
              <blockquote className="mt-6 text-sm leading-relaxed text-foreground/85">
                {t.quote}
              </blockquote>
              <figcaption className="mt-8 border-t border-border pt-5">
                <p className="font-display text-sm font-bold">{t.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{t.detail}</p>
              </figcaption>
            </figure>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}

/* ----------------------------------- FAQ ---------------------------------- */

const faqs = [
  {
    q: "What is satellite radio?",
    a: "It's a radio service you pay for. The signal comes from space instead of a local tower, so it usually works on long drives. You can listen to music, talk shows, sports and news.",
  },
  {
    q: "Will it work in my car?",
    a: "It depends on the year, make and model. Many newer cars come ready for it and some don't. Tell us about your car and we'll let you know.",
  },
  {
    q: "How do I find out?",
    a: "Fill in the short form on this page with your car's year, make and model, or just call us. We'll look at it and explain your options.",
  },
  {
    q: "Can an older car use it?",
    a: "Often, yes. It may just work a little differently. We'll explain what's possible for your car.",
  },
  {
    q: "Do I need extra equipment?",
    a: "Sometimes. A car without a built-in radio may need a small add-on. A car that has one usually doesn't. We check your car before suggesting anything.",
  },
  {
    q: "How do I turn it on?",
    a: "You'll usually need your radio's ID, a service plan, and a few personal details. We'll tell you each step and what to have ready. Moving to a new car? See the setup section above.",
  },
  {
    q: "Can you help me choose?",
    a: "Yes, that's what we do. We explain your options in plain words, and the choice is always yours.",
  },
  {
    q: "How do I reach you?",
    a: `Call ${SITE_PHONE.display}. We're open Monday to Friday, 8:00 AM to 8:00 PM ET, and Saturday, 9:00 AM to 5:00 PM ET.`,
  },
];

export function Faq() {
  return (
    <section id="faq" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-20">
          <Reveal>
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">FAQ</p>
              <h2 className="mt-5 text-3xl leading-tight font-extrabold sm:text-4xl">
                Questions and answers
              </h2>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                Still have a question? Give us a call and we'll be happy to help.
              </p>
              <a
                href={`tel:${SITE_PHONE.raw}`}
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary"
              >
                Call {SITE_PHONE.display} <ArrowRight className="size-4" />
              </a>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <Accordion type="single" collapsible className="w-full">
              {faqs.map((f, i) => (
                <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
                  <AccordionTrigger className="py-6 text-left font-display text-base font-bold hover:no-underline">
                    {f.q}
                  </AccordionTrigger>
                  <AccordionContent className="pb-6 text-sm leading-relaxed text-muted-foreground">
                    {f.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* --------------------------------- Final CTA ------------------------------ */

export function FinalCta() {
  return (
    <section id="contact" className="relative isolate overflow-hidden">
      <img
        src={ctaDash}
        alt="Darkened modern car dashboard at night"
        loading="lazy"
        width={1808}
        height={912}
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      {/* Clean dashboard image with subtle dark overlay for CTA readability */}
      <div className="absolute inset-0 -z-10 bg-black/60" />

      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <div className="panel mx-auto max-w-4xl p-9 text-center sm:p-14">
          <Reveal>
            <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl lg:text-5xl">
              Questions about your radio or car audio?
            </h2>
          </Reveal>
          <Reveal delay={100}>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground">
              Call us for product information, equipment guidance and help with your setup. We'll explain
              your options in plain words, and you decide what to do.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:justify-center">
              <a
                href={`tel:${SITE_PHONE.raw}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold text-primary-foreground transition-transform duration-200 hover:scale-[1.02]"
              >
                <MessageCircle className="size-4" /> Call {SITE_PHONE.display}
              </a>
            </div>
          </Reveal>
          <Reveal delay={240}>
            <p className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-2">
                <Headphones className="size-3.5 text-primary" /> {SITE_PHONE.display}
              </span>
              <span className="inline-flex items-center gap-2">
                <KeyRound className="size-3.5 text-primary" /> No pressure
              </span>
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
