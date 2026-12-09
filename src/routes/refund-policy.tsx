import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SITE_PHONE } from "@/lib/site-contact";

export const Route = createFileRoute("/refund-policy")({
  component: RefundPolicyPage,
});

function RefundPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 pt-32 pb-24">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Refund Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: August 12, 2026</p>
        
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            We want to be clear and fair with you.
          </p>

          <h2 className="text-xl font-bold text-foreground">1. Our Help</h2>
          <p>
            Our first conversation with you is free and comes with no obligation. If you ever buy a paid service from us, we'll tell you the refund terms before you pay.
          </p>

          <h2 className="text-xl font-bold text-foreground">2. Questions About a Charge</h2>
          <p>
            If you have a question about a charge, call us at {SITE_PHONE.display}.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
