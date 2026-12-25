import { useState } from "react";
import "./style.css";
import { SITE, waLink } from "../../lib/site";
import { submitInquiry } from "../../lib/api";
export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    service: "Wedding lighting & decor",
    area: "",
    date: "",
    message: "",
  });
  const [status, setStatus] = useState("");
  const [busy, setBusy] = useState(false);
  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });
  async function submit(e) {
    e.preventDefault();
    if (
      form.name.trim().length < 2 ||
      form.phone.replace(/\D/g, "").length < 7
    ) {
      setStatus("Please enter your name and a valid phone number.");
      return;
    }
    setBusy(true);
    setStatus("");
    const waTab = window.open("about:blank", "_blank");
    try {
      const result = await submitInquiry(form);
      const message = `Hello ${SITE.brand}, I would like to request a quote.\n\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nArea: ${form.area || "Not provided"}\nPreferred date: ${form.date || "Flexible"}\nDetails: ${form.message || "Please contact me."}`;
      if (waTab) waTab.location = result.whatsappUrl || waLink(message);
      else window.location.href = result.whatsappUrl || waLink(message);
      setStatus(
        "Your enquiry is ready in WhatsApp. Please send the message to complete your request.",
      );
    } catch (err) {
      const fallback = waLink(
        `Hello ${SITE.brand}, I would like a quote.\nName: ${form.name}\nPhone: ${form.phone}\nService: ${form.service}\nArea: ${form.area}\nDate: ${form.date}\nDetails: ${form.message}`,
      );
      if (waTab) waTab.location = fallback;
      else window.location.href = fallback;
      setStatus(
        "Opened WhatsApp directly. If it did not open, use the WhatsApp button.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="section contact-section" id="contact">
      <div className="wrap contact-grid">
        <div className="contact-copy">
          <span className="eyebrow">Let’s talk</span>
          <h2 className="section-title">
            Your next beautiful moment starts <em>here.</em>
          </h2>
          <p className="lead">
            Tell us what you are planning. We’ll help you find the right
            lighting and decor for your space, style and budget.
          </p>
          <div className="contact-details">
            <a href={`https://wa.me/${SITE.whatsapp}`}>
              <small>WHATSAPP</small>
              <b>{SITE.displayWhatsapp}</b>
            </a>
            <a href={`tel:${SITE.phone}`}>
              <small>CALL US</small>
              <b>{SITE.displayPhone}</b>
            </a>
            <a href={`mailto:${SITE.email}`}>
              <small>EMAIL</small>
              <b>{SITE.email}</b>
            </a>
          </div>
          <div className="social-links">
            <span>FOLLOW OUR WORK</span>
            <a href={SITE.instagram} target="_blank" rel="noreferrer">
              Instagram ↗
            </a>
            <a href={SITE.facebook} target="_blank" rel="noreferrer">
              Facebook ↗
            </a>
            <a href={SITE.tiktok} target="_blank" rel="noreferrer">
              TikTok ↗
            </a>
          </div>
        </div>
        <form className="contact-form" onSubmit={submit}>
          <div className="form-title">
            <small>PROJECT ENQUIRY</small>
            <h3>Request a consultation</h3>
          </div>
          <div className="form-grid">
            <label>
              Your name
              <input
                name="name"
                value={form.name}
                onChange={update}
                placeholder="Full name"
                required
                minLength="2"
              />
            </label>
            <label>
              Phone number
              <input
                name="phone"
                value={form.phone}
                onChange={update}
                placeholder="03xx xxxxxxx"
                required
              />
            </label>
            <label className="full">
              What do you need?
              <select name="service" value={form.service} onChange={update}>
                {[
                  "Wedding lighting & decor",
                  "Home indoor/outdoor lighting",
                  "Sound system",
                  "Photography & videography",
                  "Floral arrangements",
                  "Custom event decoration",
                  "Bridal room decoration",
                  "Not sure yet",
                ].map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </select>
            </label>
            <label>
              Area / city
              <input
                name="area"
                value={form.area}
                onChange={update}
                placeholder="e.g. Faisalabad"
              />
            </label>
            <label>
              Preferred date
              <input
                name="date"
                type="date"
                value={form.date}
                onChange={update}
              />
            </label>
            <label className="full">
              A few details
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                rows="4"
                placeholder="Tell us about your event or space..."
              />
            </label>
          </div>
          <button className="btn btn-gold" type="submit" disabled={busy}>
            {busy ? "Preparing…" : "Send enquiry on WhatsApp ↗"}
          </button>
          {status && (
            <p className="form-status" role="status">
              {status}
            </p>
          )}
        </form>
      </div>
    </section>
  );
}
