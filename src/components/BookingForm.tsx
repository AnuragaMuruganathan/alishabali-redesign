"use client";

import { useState } from "react";
import { CONTACT } from "@/data/content";

const ROOMS = ["Superior twin, pool view (35 USD)", "Twin room (30 USD)", "Double room (30 USD)"];

/** Booking enquiry. Sends a pre-filled email or WhatsApp message to Al-Isha (no backend needed). */
export default function BookingForm() {
  const [sent, setSent] = useState<"" | "email" | "whatsapp">("");

  const compose = (form: HTMLFormElement) => {
    const d = new FormData(form);
    const lines = [
      `Name: ${d.get("name")}`,
      `Email: ${d.get("email")}`,
      `Mobile: ${d.get("phone")}`,
      `Room: ${d.get("room")}`,
      `Check-in: ${d.get("checkin")}`,
      `Check-out: ${d.get("checkout")}`,
      `Airport pickup: ${d.get("pickup")}`,
      `Message: ${d.get("message") || "-"}`,
    ];
    return lines.join("\n");
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = compose(e.currentTarget);
    window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Booking enquiry")}&body=${encodeURIComponent(body)}`;
    setSent("email");
  };

  const onWhatsApp = (e: React.MouseEvent<HTMLButtonElement>) => {
    const form = e.currentTarget.form;
    if (!form || !form.reportValidity()) return;
    window.open(`${CONTACT.whatsapp}?text=${encodeURIComponent(`Booking enquiry\n${compose(form)}`)}`, "_blank", "noopener");
    setSent("whatsapp");
  };

  return (
    <form className="form-grid" onSubmit={onSubmit} aria-describedby="form-status">
      <div className="field">
        <label htmlFor="f-name">Full name</label>
        <input id="f-name" name="name" autoComplete="name" required />
      </div>
      <div className="field">
        <label htmlFor="f-email">Email</label>
        <input id="f-email" name="email" type="email" autoComplete="email" spellCheck={false} required />
      </div>
      <div className="field">
        <label htmlFor="f-phone">Mobile</label>
        <input id="f-phone" name="phone" type="tel" autoComplete="tel" inputMode="tel" />
      </div>
      <div className="field">
        <label htmlFor="f-room">Room</label>
        <select id="f-room" name="room" defaultValue={ROOMS[0]}>
          {ROOMS.map((r) => (
            <option key={r}>{r}</option>
          ))}
        </select>
      </div>
      <div className="field">
        <label htmlFor="f-in">Check-in</label>
        <input id="f-in" name="checkin" type="date" autoComplete="off" required />
      </div>
      <div className="field">
        <label htmlFor="f-out">Check-out</label>
        <input id="f-out" name="checkout" type="date" autoComplete="off" required />
      </div>
      <div className="field">
        <label htmlFor="f-pickup">Airport pickup</label>
        <select id="f-pickup" name="pickup" defaultValue="No">
          <option value="Yes (+12 USD)">Yes (+12 USD)</option>
          <option value="No">No</option>
        </select>
      </div>
      <div className="field field--2">
        <label htmlFor="f-msg">Message</label>
        <textarea id="f-msg" name="message" rows={1} autoComplete="off" />
      </div>
      <div className="form-actions" style={{ gridColumn: "1 / -1" }}>
        <button type="submit" className="btn btn--coral">
          Send enquiry <span className="arrow" aria-hidden="true">→</span>
        </button>
        <button type="button" className="btn btn--ghost" onClick={onWhatsApp}>
          Send on WhatsApp
        </button>
        <p id="form-status" className="small muted" role="status">
          {sent === "email"
            ? "Your email app is opening with the enquiry."
            : sent === "whatsapp"
              ? "WhatsApp is opening with the enquiry."
              : ""}
        </p>
      </div>
    </form>
  );
}
