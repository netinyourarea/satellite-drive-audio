import { ArrowRight, Check, Phone } from "lucide-react";
import { Link } from "@tanstack/react-router";
import { Reveal } from "./reveal";
import { SITE_PHONE } from "@/lib/site-contact";
import { products } from "@/data/products";

const callHref = `tel:${SITE_PHONE.raw}`;
const btn =
  "inline-flex items-center justify-center gap-2 rounded-md bg-primary px-6 py-3 text-sm font-bold text-primary-foreground transition-opacity hover:opacity-90";

/* Homepage: 4 large rectangular cards */
export function ProductShowcase() {
  return (
    <section id="products" className="border-y border-border bg-surface/30">
      <div className="mx-auto max-w-[88rem] px-5 py-24 lg:px-10 lg:py-32">
        <Reveal>
          <p className="eyebrow">Our Products</p>
          <h2 className="mt-5 max-w-xl text-3xl leading-tight font-extrabold sm:text-4xl lg:text-[2.75rem]">
            Equipment for radio, display and speaker upgrades
          </h2>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Review a satellite radio tuner, touchscreen receiver, component speakers or compact
            powered subwoofer. Vehicle compatibility and connection requirements should be confirmed before purchase.
          </p>
        </Reveal>

        <ul className="mt-14 grid gap-6 md:grid-cols-2">
          {products.map((p, i) => (
            <Reveal as="li" key={p.id} delay={i * 80}>
              <article className="zoom-media panel flex h-full flex-col overflow-hidden">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.alt}
                    loading="lazy"
                    width={1000}
                    height={625}
                    className="absolute inset-0 size-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-3 p-7 sm:p-9">
                  <span className="font-display text-xs font-bold tracking-[0.2em] text-primary uppercase">
                    {p.highlight}
                  </span>
                  <h3 className="text-xl font-bold sm:text-2xl">{p.name}</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {p.short}
                  </p>
                  <div className="mt-auto flex flex-wrap gap-3">
                    <a
                      href={`/products/#${p.id}`}
                      className="inline-flex items-center gap-2 rounded-md border border-primary px-5 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
                    >
                      Product Details <ArrowRight className="size-4" />
                    </a>
                    <a href={callHref} className={`${btn} px-5 py-3`}>
                      <Phone className="size-4" /> Enquire
                    </a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </ul>

        <div className="mt-12 text-center">
          <Link
            to="/products"
            className="inline-flex items-center gap-2 rounded-md border border-primary px-7 py-3 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Explore Our Products <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function List({ title, items, check }: { title: string; items: string[]; check?: boolean }) {
  return (
    <div>
      <h4 className="font-display text-xs font-bold tracking-[0.2em] text-primary uppercase">
        {title}
      </h4>
      <ul className="mt-3 space-y-2">
        {items.map((t) => (
          <li key={t} className="flex gap-2 text-sm leading-relaxed text-muted-foreground">
            {check ? (
              <Check className="mt-0.5 size-4 shrink-0 text-primary" />
            ) : (
              <span className="mt-2 size-1.5 shrink-0 rounded-full bg-primary" />
            )}
            {t}
          </li>
        ))}
      </ul>
    </div>
  );
}

/* Products page: all 4 products in detail, no detail pages */
export function ProductDetails() {
  return (
    <section className="mx-auto max-w-[88rem] space-y-10 px-5 py-20 lg:px-10 lg:py-28">
      {products.map((p, i) => (
        <Reveal key={p.id}>
          <article id={p.id} className="panel scroll-mt-28 overflow-hidden">
            <div className="relative aspect-[21/9] min-h-[220px] w-full overflow-hidden">
              <img
                src={p.img}
                alt={p.alt}
                loading={i === 0 ? "eager" : "lazy"}
                width={1600}
                height={686}
                className="absolute inset-0 size-full object-cover"
              />
            </div>
            <div className="p-7 sm:p-10 lg:p-14">
              <span className="font-display text-xs font-bold tracking-[0.2em] text-primary">
                0{i + 1}
              </span>
              <h2 className="mt-2 text-2xl font-extrabold sm:text-4xl">{p.name}</h2>
              <p className="mt-3 text-lg font-semibold">{p.intro}</p>
              <p className="mt-3 max-w-3xl leading-relaxed text-muted-foreground">
                {p.description}
              </p>

              <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                <List title="Key features" items={p.features} check />
                <List title="Benefits" items={p.benefits} />
                <List title="Where it helps" items={p.uses} />
                <List title="Highlights" items={p.highlights} check />
              </div>

              <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-border pt-8">
                <a href={callHref} className={`${btn} px-8 py-4 text-base`}>
                  <Phone className="size-5" /> Call Now to Purchase
                </a>
                <span className="text-sm text-muted-foreground">{SITE_PHONE.display}</span>
              </div>
            </div>
          </article>
        </Reveal>
      ))}
    </section>
  );
}
