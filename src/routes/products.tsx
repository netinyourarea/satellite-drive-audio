import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { ProductDetails } from "@/components/site/product-sections";

export const Route = createFileRoute("/products")({
  component: ProductsPage,
});

function ProductsPage() {
  return (
    <div className="min-h-screen bg-background">
      <SiteHeader />
      <main className="pt-20">
        <section className="bg-surface/40 py-16 text-center border-b border-border">
          <div className="mx-auto max-w-4xl px-5">
            <p className="eyebrow">Our Products</p>
            <h1 className="mt-4 text-4xl font-extrabold sm:text-5xl">
              Four products for better car audio
            </h1>
            <p className="mt-4 text-muted-foreground text-lg">
              See what each one does and how it fits your car, then call us to enquire.
            </p>
          </div>
        </section>
        <ProductDetails />
      </main>
      <SiteFooter />
    </div>
  );
}
