import { useState } from "react";
import SeoHead from "../components/SeoHead";
import { El, PageIntro } from "../components/ui";
import { contactServices, publishedContact } from "../data/site";
import { useCmsContent } from "../hooks/useCmsContent";
import { formspreeEndpoint, mailHref, telHref } from "../utils/content";

const empty = { name: "", email: "", phone: "", service: "Ψυκτικοί θάλαμοι", message: "", _gotcha: "" };

export default function ContactPage() {
  const { settings } = useCmsContent();
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const endpoint = formspreeEndpoint(settings.formspreeId || "mbgyavka");
  const listed = publishedContact(settings);
  const phone = telHref(listed.phone);
  const email = mailHref(listed.email);

  const update = (key) => (event) => setForm((current) => ({ ...current, [key]: event.target.value }));

  const onSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setStatus("");
    if (!endpoint) {
      setError("This form is not sending yet. Use the phone or email once they are connected.");
      return;
    }
    setSending(true);
    try {
      const body = new FormData();
      Object.entries(form).forEach(([key, value]) => body.append(key, value));
      if (file) body.append("attachment", file);
      const response = await fetch(endpoint, { method: "POST", headers: { Accept: "application/json" }, body });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.error || "The form could not be sent.");
      setStatus("Received. We will come back with the next step.");
      setForm(empty);
      setFile(null);
    } catch (err) {
      setError(err.message || "The form could not be sent.");
    } finally {
      setSending(false);
    }
  };

  const lines = [
    ["Τηλέφωνο", phone ? <a href={phone}>{listed.phone}</a> : <span className="placeholder">Τηλέφωνο</span>],
    ["Email", email ? <a href={email}>{listed.email}</a> : <span className="placeholder">Email</span>],
    ["Διεύθυνση", <a href={listed.mapUrl} target="_blank" rel="noreferrer">{listed.address}</a>],
    ["Service 24 ώρες", phone ? <a href={phone}>{listed.phone}</a> : <span className="placeholder">Τηλέφωνο τεχνικής υποστήριξης</span>],
  ];

  return (
    <>
      <SeoHead />
      <PageIntro
        kicker="Επικοινωνία"
        title="Επικοινωνία"
        lede="Νέα εγκατάσταση, αναβάθμιση ή τεχνική υποστήριξη. Πείτε μας τον χώρο και τη χρήση."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="hp" aria-hidden="true">
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={update("_gotcha")} />
            </label>
            <label>
              Ονοματεπώνυμο
              <input name="name" autoComplete="name" required value={form.name} onChange={update("name")} placeholder="Ονοματεπώνυμο" />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} />
            </label>
            <label>
              Τηλέφωνο
              <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
            </label>
            <label>
              Υπηρεσία
              <select name="service" value={form.service} onChange={update("service")}>
                {contactServices.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="wide">
              Το έργο
              <textarea name="message" required rows={6} value={form.message} onChange={update("message")} placeholder="Περιγραφή έργου" />
            </label>
            <label className="wide">
              Φωτογραφίες ή σχέδια
              <input type="file" accept="image/*,.pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            </label>
            {error ? <p className="form-error" role="alert">{error}</p> : null}
            {status ? <p className="form-success" role="status">{status}</p> : null}
            <button className="btn btn-fill" type="submit" disabled={sending}>
              {sending ? "Αποστολή" : "Αποστολή μηνύματος"}
            </button>
          </form>
          <aside className="contact-aside">
            {lines.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                {value}
              </div>
            ))}
          </aside>
        </div>
      </section>
    </>
  );
}
