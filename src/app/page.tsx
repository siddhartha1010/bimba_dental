import Link from "next/link";
import { ContactSection } from "@/components/ContactSection";
import { Divider, Icon, ServiceIcon, type UiIconName } from "@/components/Icons";
import { JsonLd } from "@/components/JsonLd";
import { faqs } from "@/lib/faqs";
import { faqSchema } from "@/lib/schema";
import { services } from "@/lib/services";
import { site, telHref } from "@/lib/site";

const why: { icon: UiIconName; label: string }[] = [
  { icon: "shield", label: "Safe & hygienic" },
  { icon: "monitor", label: "Modern technology" },
  { icon: "expert", label: "Expert care" },
  { icon: "heart", label: "Personalised treatment" },
];

const steps = [
  { title: "Book online or call", text: "Choose a time that suits you. We will confirm by phone and remind you the day before." },
  { title: "Consultation and plan", text: "A thorough exam, X-rays if needed, and a clear treatment plan with costs shared up front." },
  { title: "Treatment at your pace", text: "You decide what happens and when. Questions are always welcome, before, during and after." },
];

export default function Home() {
  return (
    <>
      <JsonLd data={faqSchema()} />

      {/* Hero */}
      <section id="top" className="bg-sand">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill">
              <Icon name="plus" size={14} color="#B38F5A" strokeWidth={2} />
              Opening soon · Babachowk, Mulpani
            </span>
            <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
              <span className="script hero-welcome">Welcome to Bimba</span>
              <h1 className="hero-title">
                Your smile, beautifully reflected.
                <span className="sr-only"> Dental clinic in Mulpani, Kathmandu.</span>
              </h1>
            </div>
            <p className="hero-kicker">Premium dental care for you &amp; your family</p>
            <p className="hero-text">
              Your new favourite dental clinic is opening soon in Mulpani, Kathmandu. From routine check-ups to smile
              makeovers, every treatment is explained with care before we begin.
            </p>
            <div className="btn-row">
              <Link href="#contact" className="btn btn-primary btn-lg">
                Book your first visit
                <Icon name="arrow" size={18} />
              </Link>
              <Link href="#services" className="btn btn-outline-gold btn-lg">
                Explore services
              </Link>
            </div>
          </div>
          <div className="hero-media">
            {/* Replace with <Image src="/clinic.jpg" alt="Bimba Dental Studio clinic interior in Mulpani" ... /> */}
            <div role="img" aria-label="Bimba Dental Studio clinic interior" className="photo-placeholder arch-lg">
              <Icon name="photo" size={48} color="#7E6034" strokeWidth={1.4} />
              Clinic interior photo
            </div>
            <div className="opening-badge">
              <div className="ring ring-44">
                <Icon name="calendar" size={20} color="#7E6034" strokeWidth={1.6} />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <span className="badge-label">Grand opening</span>
                <span className="badge-value">{site.openingDate}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info strip */}
      <section aria-label="Clinic information" className="bg-forest">
        <div className="container info-grid">
          <div className="info-item">
            <Icon name="clock" size={26} color="#D9C39A" strokeWidth={1.6} />
            <div>
              <strong>Opening hours</strong>
              <span>{site.hoursText}</span>
            </div>
          </div>
          <div className="info-item">
            <Icon name="pin" size={26} color="#D9C39A" strokeWidth={1.6} />
            <div>
              <strong>Find us</strong>
              <a href={site.mapsUrl} target="_blank" rel="noopener">
                Babachowk, Mulpani, Kathmandu
                <br />
                {site.address.landmark}
              </a>
            </div>
          </div>
          <div className="info-item">
            <Icon name="phone" size={26} color="#D9C39A" strokeWidth={1.6} />
            <div>
              <strong>Appointments</strong>
              <a href={telHref(site.phone)}>Call or message {site.phone}</a>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section bg-ivory" aria-labelledby="services-title">
        <div className="container stack-52">
          <div className="section-head">
            <span className="eyebrow">Our dental services</span>
            <h2 id="services-title" className="h2">
              Complete care, from first check-up to finished smile
            </h2>
            <Divider />
          </div>
          <div className="cards">
            {services.map((s) => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="service-card">
                <div className="ring ring-52">
                  <ServiceIcon name={s.icon} />
                </div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why Bimba */}
      <section aria-labelledby="why-title" className="bg-forest">
        <div className="container why">
          <h2 id="why-title" className="sr-only">
            Why choose Bimba Dental Studio
          </h2>
          <div className="why-grid">
            {why.map((w) => (
              <div key={w.label} className="why-item">
                <div className="ring ring-64">
                  <Icon name={w.icon} size={28} color="#D9C39A" strokeWidth={1.5} />
                </div>
                <h3>{w.label}</h3>
              </div>
            ))}
          </div>
          <Divider color="#D9C39A" />
          <p className="why-quote">More than just dental care, it&rsquo;s a promise of a healthier, brighter you.</p>
        </div>
      </section>

      {/* Doctor */}
      <section id="doctor" className="section bg-sand" aria-labelledby="doctor-title">
        <div className="container two-col">
          <div role="img" aria-label={`Portrait of ${site.doctor.name}`} className="photo-placeholder arch-md">
            <Icon name="person" size={56} color="#7E6034" strokeWidth={1.3} />
            Doctor portrait
          </div>
          <div className="doctor-copy">
            <span className="eyebrow">Meet your dentist</span>
            <h2 id="doctor-title" className="h2">
              {site.doctor.name}
            </h2>
            <span className="doctor-cred">
              {site.doctor.credentials} · NMC Reg. No. {site.doctor.nmcNumber}
            </span>
            <p className="lead">{site.doctor.bio}</p>
            <span className="doctor-sign">{site.doctor.firstName}</span>
          </div>
        </div>
      </section>

      {/* Visit */}
      <section id="visit" className="section bg-ivory" aria-labelledby="visit-title">
        <div className="container stack-52">
          <div className="section-head">
            <span className="eyebrow">Your first visit</span>
            <h2 id="visit-title" className="h2">
              Three simple steps, no surprises
            </h2>
          </div>
          <ol className="steps" style={{ listStyle: "none", margin: 0, padding: 0 }}>
            {steps.map((s, i) => (
              <li key={s.title} className="step">
                <span className="step-num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="section bg-sand" aria-labelledby="faq-title">
        <div className="container faq-grid">
          <div className="faq-intro">
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="h2">
              Questions patients often ask
            </h2>
            <p className="lead">
              Something else on your mind? Call us on <a href={telHref(site.phone)}>{site.phone}</a> or send a message
              on{" "}
              <a href={site.instagram} target="_blank" rel="noopener">
                Instagram
              </a>
              .
            </p>
          </div>
          <div className="faq-list">
            {faqs.map((f, i) => (
              <details key={f.q} className="faq" open={i === 0}>
                <summary>
                  <h3>{f.q}</h3>
                  <span aria-hidden="true" className="sign">
                    +
                  </span>
                </summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <ContactSection />
    </>
  );
}
