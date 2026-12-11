import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { SITE_PHONE } from "@/lib/site-contact";

export const Route = createFileRoute("/disclaimer")({
  component: DisclaimerPage,
});

function DisclaimerPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-5 pt-32 pb-24">
        <h1 className="text-3xl font-extrabold sm:text-4xl">Disclaimer</h1>
        <div className="mt-8 space-y-6 text-sm leading-relaxed text-muted-foreground">
          <p>
            Satellite Drive Audio is an independent service provider. We provide general vehicle audio
            information, product guidance and troubleshooting assistance.
          </p>
          <p>
            We are not affiliated with, authorized by or endorsed by SiriusXM, any vehicle
            manufacturer or any other radio or electronics brand unless that relationship is stated
            explicitly. All product names and trademarks belong to their respective owners.
          </p>
          <p>
            Vehicle compatibility, software features and service availability vary by year, model,
            equipment and provider. Information on this website is general and should be confirmed
            for your specific vehicle before purchase or installation.
          </p>
          <p>
            We do not guarantee that a product will fit every vehicle or that troubleshooting steps
            will resolve every issue. Contact us at {SITE_PHONE.display} if you need help reviewing
            a specific situation.
          </p>
        </div>
      </main>
      <SiteFooter />
    </div>
  );
}
