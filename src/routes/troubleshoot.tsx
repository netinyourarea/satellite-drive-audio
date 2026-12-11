import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight, Antenna, Radio, RotateCcw, Volume2, PlugZap, Unplug } from "lucide-react";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { Reveal } from "@/components/site/reveal";
import { SITE_PHONE } from "@/lib/site-contact";

export const Route = createFileRoute("/troubleshoot")({
  component: TroubleshootPage,
});

const issues = [
  {
    icon: Antenna,
    title: "Radio Signal Problems",
    symptoms: "The screen shows No Signal, Loading or Check Antenna.",
    steps: [
      "Move the vehicle to an open area with a clear view of the sky when safe.",
      "Confirm the antenna cable is seated at the radio and antenna location.",
      "Review the display for a specific error before changing settings.",
    ],
  },
  {
    icon: Radio,
    title: "Activation Difficulties",
    symptoms: "A newly added or moved radio is not displaying channels after setup.",
    steps: [
      "Keep the radio ID and vehicle details available.",
      "Confirm the correct subscription or activation process is being used.",
      "Allow time for a provider refresh and avoid repeated account changes.",
    ],
  },
  {
    icon: Volume2,
    title: "Missing Channels or Audio Interruptions",
    symptoms: "Channels disappear, cut out or switch to a loading screen.",
    steps: [
      "Check the selected channel and input source.",
      "Reduce interference from nearby electronic devices where practical.",
      "Note whether the problem affects every channel or only one channel.",
    ],
  },
  {
    icon: RotateCcw,
    title: "Radio Reset Guidance",
    symptoms: "The radio freezes, restarts or fails to respond to normal controls.",
    steps: [
      "Use only a reset method described for the exact radio model.",
      "Write down any settings before a reset.",
      "Stop and seek help if the radio continues to restart or show errors.",
    ],
  },
  {
    icon: PlugZap,
    title: "Connection Issues",
    symptoms: "The radio, screen or speakers do not respond consistently.",
    steps: [
      "Check accessible plugs and visible wiring for looseness or damage.",
      "Do not pull panels or work around airbags and electrical components.",
      "Arrange qualified in-vehicle service if damage or repeated disconnects are possible.",
    ],
  },
  {
    icon: Unplug,
    title: "Vehicle Compatibility Questions",
    symptoms: "A product or existing radio does not appear to fit the vehicle system.",
    steps: [
      "Have the vehicle year, make, model and trim available.",
      "Identify the factory radio, display and speaker setup.",
      "Confirm fit and connection requirements before ordering or installing equipment.",
    ],
  },
];

function TroubleshootPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <section className="border-b border-border bg-surface/40 py-16 text-center">
          <div className="mx-auto max-w-4xl px-5">
            <p className="eyebrow">Troubleshoot</p>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">Work through a radio problem</h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
              Start with safe, general checks. If the issue continues, share the exact symptom and vehicle details.
            </p>
          </div>
        </section>

        <section className="mx-auto max-w-[88rem] px-5 py-20 lg:px-10 lg:py-28">
          <div className="grid gap-6 md:grid-cols-2">
            {issues.map((issue, i) => (
              <Reveal as="article" key={issue.title} delay={i * 70} className="h-full">
                <div className="panel h-full p-7 sm:p-8">
                  <span className="grid size-12 place-items-center rounded-xl bg-primary/12">
                    <issue.icon className="size-6 text-primary" />
                  </span>
                  <h2 className="mt-6 text-xl font-bold">{issue.title}</h2>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{issue.symptoms}</p>
                  <ul className="mt-5 space-y-3">
                    {issue.steps.map((step) => (
                      <li key={step} className="flex gap-3 text-sm leading-relaxed text-foreground/85">
                        <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
                        {step}
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`tel:${SITE_PHONE.raw}`}
                    className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-primary"
                  >
                    Call for assistance <ArrowRight className="size-4" />
                  </a>
                </div>
              </Reveal>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
