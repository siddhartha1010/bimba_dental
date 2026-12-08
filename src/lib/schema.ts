import { site, isSet } from "./site";
import { services, type Service } from "./services";
import { faqs } from "./faqs";

const clinicId = `${site.url}/#clinic`;

/** schema.org Dentist (a LocalBusiness + MedicalOrganization) for the clinic. */
export function clinicSchema() {
  const a = site.address;
  return {
    "@context": "https://schema.org",
    "@type": "Dentist",
    "@id": clinicId,
    name: site.name,
    alternateName: [site.shortName, site.nepaliName],
    description: site.description,
    url: site.url,
    image: `${site.url}/opengraph-image`,
    logo: `${site.url}/icon.svg`,
    ...(isSet(site.phone) && { telephone: site.phone }),
    ...(isSet(site.email) && { email: site.email }),
    address: {
      "@type": "PostalAddress",
      streetAddress: `${a.street} (${a.landmark})`,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(site.geo && {
      geo: { "@type": "GeoCoordinates", latitude: site.geo.lat, longitude: site.geo.lng },
    }),
    hasMap: site.mapsUrl,
    areaServed: ["Mulpani", "Kageshwari Manohara", "Kathmandu", "Nepal"].map((name) => ({
      "@type": "Place",
      name,
    })),
    ...(site.openingHours.length && {
      openingHoursSpecification: site.openingHours.map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        opens: h.opens,
        closes: h.closes,
      })),
    }),
    currenciesAccepted: "NPR",
    medicalSpecialty: "Dentistry",
    availableService: services.map((s) => ({
      "@type": "MedicalProcedure",
      name: s.title,
      url: `${site.url}/services/${s.slug}`,
    })),
    founder: { "@type": "Person", name: site.doctor.name, jobTitle: "Dentist" },
    sameAs: [site.instagram, site.facebook].filter(isSet),
  };
}

const hasPlaceholder = (s: string) => /\[[^\]]+\]/.test(s);

export function faqSchema() {
  const items = faqs.filter((f) => !hasPlaceholder(f.a));
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function serviceSchema(s: Service) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "MedicalProcedure",
      name: s.title,
      description: s.metaDescription,
      url: `${site.url}/services/${s.slug}`,
      procedureType: "https://schema.org/TherapeuticProcedure",
      provider: { "@id": clinicId },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: site.url },
        { "@type": "ListItem", position: 2, name: "Services", item: `${site.url}/#services` },
        { "@type": "ListItem", position: 3, name: s.title, item: `${site.url}/services/${s.slug}` },
      ],
    },
  ];
}
