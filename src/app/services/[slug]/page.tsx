import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContactSection } from "@/components/ContactSection";
import { Divider, Icon, ServiceIcon } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema } from "@/lib/schema";
import { getService, services } from "@/lib/services";
import { baseKeywords, site, landmarkInline } from "@/lib/site";

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) return {};
  const title = `${s.title} in Mulpani, Kathmandu`;
  const path = `/services/${s.slug}`;
  return {
    title,
    description: s.metaDescription,
    keywords: [...s.keywords, ...baseKeywords.slice(0, 6)],
    alternates: { canonical: path },
    openGraph: { type: "website", url: path, title: `${title} | ${site.name}`, description: s.metaDescription },
    twitter: { title: `${title} | ${site.name}`, description: s.metaDescription },
  };
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const s = getService(slug);
  if (!s) notFound();

  const others = services.filter((o) => o.slug !== s.slug).slice(0, 6);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />

      <section className="bg-sand">
        <div className="container service-hero">
          <nav aria-label="Breadcrumb" className="crumbs">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/#services">Services</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{s.title}</span>
          </nav>
          <div className="ring ring-52">
            <ServiceIcon name={s.icon} />
          </div>
          <h1>
            {s.title} <span className="script" style={{ fontSize: "0.6em" }}>in Mulpani, Kathmandu</span>
          </h1>
          <p className="hero-kicker">{s.summary}</p>
          <p className="hero-text" style={{ maxWidth: 680 }}>
            {s.intro}
          </p>
          <div className="btn-row">
            <Link href="#contact" className="btn btn-primary btn-lg">
              Book an appointment
              <Icon name="arrow" size={18} />
            </Link>
            <Link href="/#services" className="btn btn-outline-gold btn-lg">
              All services
            </Link>
          </div>
        </div>
      </section>

      <section className="section bg-ivory" aria-labelledby="what-title">
        <div className="container stack-52">
          <div className="section-head">
            <span className="eyebrow">What we offer</span>
            <h2 id="what-title" className="h2">
              {s.title} at {site.name}
            </h2>
            <Divider />
          </div>
          <div className="treatments">
            {s.treatments.map((t) => (
              <div key={t.name} className="step">
                <h3>{t.name}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <p className="lead" style={{ textAlign: "center", maxWidth: 760, margin: "0 auto" }}>
            Every treatment starts with a consultation. We explain your options and share the full cost before we begin.
            Visit us at Babachowk, Mulpani, {landmarkInline}.
          </p>
        </div>
      </section>

      <section className="section bg-sand" aria-labelledby="more-title" style={{ paddingBlock: 80 }}>
        <div className="container stack-52">
          <div className="section-head">
            <span className="eyebrow">More dental care</span>
            <h2 id="more-title" className="h2">
              Other services
            </h2>
          </div>
          <div className="cards">
            {others.map((o) => (
              <Link key={o.slug} href={`/services/${o.slug}`} className="service-card">
                <div className="ring ring-52">
                  <ServiceIcon name={o.icon} />
                </div>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactSection defaultService={s.title} />
    </>
  );
}
