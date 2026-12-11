import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { FinalCta, Faq } from "@/components/site/sections";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <section className="bg-surface/40 py-16 text-center border-b border-border">
          <div className="mx-auto max-w-4xl px-5">
            <p className="eyebrow">Contact Us</p>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
              We'd love to hear from you
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              Call or email for product guidance, setup questions or troubleshooting assistance.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-4 text-sm">
              <a href="tel:+18887105965" className="font-bold text-primary">(888) 710-5965</a>
              <a href="mailto:support@satellitedriveaudio.com" className="text-primary hover:underline">
                support@satellitedriveaudio.com
              </a>
            </div>
          </div>
        </section>
        <FinalCta />
        <Faq />
      </main>
      <SiteFooter />
    </div>
  );
}
