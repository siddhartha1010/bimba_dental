import Link from "next/link";
import { site, isSet } from "@/lib/site";
import { services } from "@/lib/services";
import { ToothMark } from "./Logo";
import { getBuildDate } from "@/lib/buildDate";

export async function Footer() {
  const year = (await getBuildDate()).slice(0, 4);
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-about">
          <div className="footer-brand">
            <ToothMark size={32} strokeWidth={1.6} />
            <strong>{site.name}</strong>
          </div>
          <p>
            Dental clinic in {site.address.street}, {site.address.city}, {site.address.countryName}.
            <br />
            {site.address.landmark}.
          </p>
          <p lang="ne">{site.nepaliName}</p>
        </div>

        <nav aria-label="Dental services" className="footer-col">
          <h2>Services</h2>
          <ul>
            {services.slice(0, 6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="More services" className="footer-col">
          <h2>&nbsp;</h2>
          <ul>
            {services.slice(6).map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`}>{s.title}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-bottom">
        <span>© {year} {site.name} · Babachowk, Mulpani, Kathmandu</span>
        <div className="footer-links">
          <a href={site.instagram} rel="noopener" target="_blank">
            Instagram
          </a>
          {isSet(site.facebook) && (
            <a href={site.facebook} rel="noopener" target="_blank">
              Facebook
            </a>
          )}
          <Link href="/#contact">Contact</Link>
        </div>
      </div>
    </footer>
  );
}
