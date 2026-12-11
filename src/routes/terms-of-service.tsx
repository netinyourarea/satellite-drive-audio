import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SITE_PHONE } from "@/lib/site-contact";

export const Route = createFileRoute("/terms-of-service")({
  component: TermsOfServicePage,
});

function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 pt-32 pb-24">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Terms of Service</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 11, 2026</p>
        
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            By using this website and our help service, you agree to these terms.
          </p>

          <h2 className="text-xl font-bold text-foreground">1. We Are Independent</h2>
          <p>
            We are an independent help service. We are not a car maker or a satellite radio company, and we are not part of any brand unless we say so.
          </p>

          <h2 className="text-xl font-bold text-foreground">2. General Advice Only</h2>
          <p>
            Our answers are general advice only. Cars can differ by model and by the year they were made.
          </p>

          <h2 className="text-xl font-bold text-foreground">3. Contact</h2>
          <p>
            Questions? Call us at {SITE_PHONE.display}.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
