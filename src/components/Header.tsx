import Link from "next/link";
import { site, telHref } from "@/lib/site";
import { Icon } from "./Icons";
import { ToothMark, Wordmark } from "./Logo";

const links = [
  { href: "/#services", label: "Services" },
  { href: "/#doctor", label: "Our dentist" },
  { href: "/#visit", label: "Your visit" },
  { href: "/#faq", label: "FAQ" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="site-header">
      <nav aria-label="Main" className="container nav">
        <Link href="/" aria-label={`${site.name}, home`} className="brand">
          <ToothMark />
          <Wordmark />
        </Link>

        <div className="nav-links">
          {links.map((l) => (
            <Link key={l.href} href={l.href}>
              {l.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a href={telHref(site.phone)} className="btn btn-outline btn-sm nav-phone">
            <Icon name="phone" size={17} />
            {site.phone}
          </a>
          <Link href="/#contact" className="btn btn-primary btn-sm">
            Book a visit
          </Link>
          <details className="nav-menu">
            <summary aria-label="Open menu">
              <Icon name="menu" size={22} />
            </summary>
            <div className="nav-menu-panel">
              {links.map((l) => (
                <Link key={l.href} href={l.href}>
                  {l.label}
                </Link>
              ))}
              <a href={telHref(site.phone)}>Call {site.phone}</a>
            </div>
          </details>
        </div>
      </nav>
    </header>
  );
}
