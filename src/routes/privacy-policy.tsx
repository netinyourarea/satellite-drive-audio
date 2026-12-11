import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SITE_PHONE } from "@/lib/site-contact";

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicyPage,
});

function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 pt-32 pb-24">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Privacy Policy</h1>
        <p className="mt-2 text-sm text-muted-foreground">Last updated: December 11, 2026</p>
        
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            We respect your privacy and look after any information you share with us.
          </p>

          <h2 className="text-xl font-bold text-foreground">1. Information We Collect</h2>
          <p>
            We collect your car's year, make and model when you fill in our form. We also collect your name, phone number and email if you give them to us when asking for help.
          </p>

          <h2 className="text-xl font-bold text-foreground">2. How We Use Your Information</h2>
          <p>
            We use your information only to answer your questions and help you with your car radio.
          </p>

          <h2 className="text-xl font-bold text-foreground">3. Sharing Your Information</h2>
          <p>
            We do not sell or trade your personal information.
          </p>

          <h2 className="text-xl font-bold text-foreground">4. Contact Us</h2>
          <p>
            Questions about this policy? Call us at {SITE_PHONE.display}.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
