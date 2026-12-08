"use client";

import { useState, type FormEvent } from "react";
import { services } from "@/lib/services";
import { site, isSet, telHref } from "@/lib/site";

/**
 * There is no backend yet, so a request opens WhatsApp with the details
 * pre-filled (the most common way clinics in Nepal take bookings).
 * Swap handleSubmit for an API route or form service later if needed.
 */
export function AppointmentForm({ defaultService }: { defaultService?: string }) {
  const [status, setStatus] = useState<"idle" | "sent" | "no-whatsapp">("idle");

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const text = [
      `Hello ${site.name}, I would like to book an appointment.`,
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Service: ${data.get("service")}`,
      data.get("date") ? `Preferred date: ${data.get("date")}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    const digits = site.whatsapp.replace(/\D/g, "");
    if (isSet(site.whatsapp) && digits.length >= 10) {
      window.open(`https://wa.me/${digits}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
      setStatus("sent");
    } else {
      setStatus("no-whatsapp");
    }
  }

  return (
    <form aria-label="Appointment request" className="appt-form" onSubmit={handleSubmit}>
      <label>
        Full name
        <input name="name" type="text" placeholder="Your name" autoComplete="name" required />
      </label>
      <label>
        Phone
        <input
          name="phone"
          type="tel"
          placeholder="98XXXXXXXX"
          autoComplete="tel"
          inputMode="tel"
          pattern="[0-9+\-\s]{7,15}"
          required
        />
      </label>
      <label>
        Service
        <select name="service" defaultValue={defaultService ?? services[0].title}>
          {services.map((s) => (
            <option key={s.slug}>{s.title}</option>
          ))}
          <option>Other</option>
        </select>
      </label>
      <label>
        Preferred date
        <input name="date" type="date" />
      </label>
      <button type="submit" className="btn btn-primary btn-lg appt-submit">
        Request appointment
      </button>
      <p role="status" className="appt-status">
        {status === "sent" && "Thank you! Send the WhatsApp message and our front desk will confirm your time."}
        {status === "no-whatsapp" && (
          <>
            Online booking is coming soon. Please call{" "}
            <a href={telHref(site.phone)}>{site.phone}</a> to book.
          </>
        )}
      </p>
    </form>
  );
}
