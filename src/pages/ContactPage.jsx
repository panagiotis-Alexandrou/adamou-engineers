import { useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { PageHero } from "../components/Blocks";
import SeoHead from "../components/SeoHead";
import { useCmsContent } from "../hooks/useCmsContent";
import { formspreeEndpoint, mailHref, safeHref, telHref } from "../utils/content";

const interests = [
  "Cold room",
  "Commercial units",
  "Industrial plant",
  "Service contract",
  "Career",
  "Something else",
];

const emptyForm = {
  name: "",
  email: "",
  phone: "",
  company: "",
  interest: "Cold room",
  message: "",
  _gotcha: "",
};

export default function ContactPage() {
  const { settings } = useCmsContent();
  const [params] = useSearchParams();
  const requested = params.get("interest") || "";
  const options = useMemo(() => {
    if (requested && !interests.includes(requested)) return [requested, ...interests];
    return interests;
  }, [requested]);
  const [form, setForm] = useState({ ...emptyForm, interest: requested || "Cold room" });
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const endpoint = formspreeEndpoint(settings.formspreeId || import.meta.env.VITE_FORMSPREE_ID);
  const phone = telHref(settings.phone);
  const email = mailHref(settings.email);
  const map = safeHref(settings.mapUrl);
  const whatsapp = safeHref(settings.whatsappUrl);

  const update = (key) => (event) => {
    setForm((current) => ({ ...current, [key]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");
    if (!endpoint) {
      setError("This form is not sending yet. Use the phone or email, or try again once the practice has connected it.");
      return;
    }

    setSending(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The form could not be sent.");
      setStatus("Received. We will come back with a clear next step.");
      setForm({ ...emptyForm, interest: "Cold room" });
    } catch (err) {
      setError(err.message || "The form could not be sent.");
    } finally {
      setSending(false);
    }
  };

  return (
    <>
      <SeoHead title="Contact" description={settings.contactIntro} />
      <PageHero eyebrow={settings.contactEyebrow} title={settings.contactTitle} lede={settings.contactIntro} />
      <section className="contact-section">
        <div className="wrap contact-grid">
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="hp" aria-hidden="true">
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={update("_gotcha")} />
            </label>
            <label>
              Name
              <input name="name" autoComplete="name" required value={form.name} onChange={update("name")} />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} />
            </label>
            <label>
              Phone
              <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
            </label>
            <label>
              Company
              <input name="company" autoComplete="organization" value={form.company} onChange={update("company")} />
            </label>
            <label>
              What do you need?
              <select name="interest" value={form.interest} onChange={update("interest")}>
                {options.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </label>
            <label className="wide">
              The room, the goods, the timing
              <textarea name="message" required rows={6} value={form.message} onChange={update("message")} />
            </label>
            {error ? (
              <p className="form-error" role="alert">
                {error}
              </p>
            ) : null}
            {status ? (
              <p className="form-success" role="status">
                {status}
              </p>
            ) : null}
            <button className="btn btn-fill" type="submit" disabled={sending}>
              {sending ? "Sending" : "Send the note"}
            </button>
          </form>
          <aside className="contact-aside">
            <p className="eyebrow">Direct</p>
            {phone ? <a href={phone}>{settings.phone}</a> : null}
            {email ? <a href={email}>{settings.email}</a> : null}
            {whatsapp ? (
              <a href={whatsapp} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
            ) : null}
            {settings.address ? <p>{settings.address}</p> : null}
            {map ? (
              <a href={map} target="_blank" rel="noreferrer">
                Open the map
              </a>
            ) : null}
            {settings.hours ? <p>{settings.hours}</p> : null}
            {settings.emergencyNote ? <p className="aside-note">{settings.emergencyNote}</p> : null}
          </aside>
        </div>
      </section>
    </>
  );
}
