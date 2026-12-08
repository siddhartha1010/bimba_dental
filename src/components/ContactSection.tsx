import { site, telHref, fullAddress, landmarkInline } from "@/lib/site";
import { AppointmentForm } from "./AppointmentForm";
import { Icon } from "./Icons";

export function ContactSection({ defaultService }: { defaultService?: string }) {
  return (
    <section id="contact" className="section bg-ivory" aria-labelledby="contact-title">
      <div className="container">
        <div className="contact-card">
          <div className="contact-info">
            <span className="script script-gold">Be among the first</span>
            <h2 id="contact-title" className="h2 text-white">
              Book your visit at Bimba
            </h2>
            <p className="text-mint">Send a request and our front desk will call you back to confirm your time.</p>
            <address className="contact-lines">
              <a href={telHref(site.phone)}>
                <Icon name="phone" size={18} color="#D9C39A" />
                {site.phone}
              </a>
              <a href={site.instagram} target="_blank" rel="noopener">
                <Icon name="instagram" size={18} color="#D9C39A" />
                {site.instagramHandle}
              </a>
              <a href={site.mapsUrl} target="_blank" rel="noopener">
                <Icon name="pin" size={18} color="#D9C39A" />
                {fullAddress} ({landmarkInline})
              </a>
            </address>
          </div>
          <AppointmentForm defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}
