import { useState } from "react";
import SeoHead from "../components/SeoHead";
import { El, PageIntro } from "../components/ui";
import { contactServices } from "../data/site";
import { useCmsContent } from "../hooks/useCmsContent";
import { formspreeEndpoint, mailHref, telHref } from "../utils/content";

const empty = { name: "", email: "", phone: "", service: "Cold Rooms", message: "", _gotcha: "" };

export default function ContactPage() {
  const { settings } = useCmsContent();
  const [form, setForm] = useState(empty);
  const [file, setFile] = useState(null);
  const [status, setStatus] = useState("");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const endpoint = formspreeEndpoint(settings.formspreeId || import.meta.env.VITE_FORMSPREE_ID);
  const phone = telHref(settings.phone);
  const email = mailHref(settings.email);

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
    ["Telephone", phone ? <a href={phone}>{settings.phone}</a> : <span className="placeholder">Τηλέφωνο εταιρείας</span>],
    ["Email", email ? <a href={email}>{settings.email}</a> : <span className="placeholder">Εταιρικό email</span>],
    ["Location", settings.address ? <span>{settings.address}</span> : <span className="placeholder">Διεύθυνση εταιρείας</span>],
    ["24/7 Service", <span className="placeholder">Τηλέφωνο τεχνικής υποστήριξης</span>],
  ];

  return (
    <>
      <SeoHead title="Contact" description="Συζήτηση για νέα εγκατάσταση, αναβάθμιση ή τεχνική υποστήριξη." />
      <PageIntro
        kicker="Contact"
        title="Let's Discuss Your Next Project."
        lede="Είτε σχεδιάζετε μια νέα εγκατάσταση είτε χρειάζεστε αναβάθμιση ή τεχνική υποστήριξη, είμαστε στη διάθεσή σας."
      />
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap contact-grid">
          <form className="contact-form" onSubmit={onSubmit}>
            <label className="hp" aria-hidden="true">
              Leave this empty
              <input tabIndex={-1} autoComplete="off" value={form._gotcha} onChange={update("_gotcha")} />
            </label>
            <label>
              Full Name
              <input name="name" autoComplete="name" required value={form.name} onChange={update("name")} placeholder="Ονοματεπώνυμο" />
            </label>
            <label>
              Email
              <input name="email" type="email" autoComplete="email" required value={form.email} onChange={update("email")} />
            </label>
            <label>
              Telephone
              <input name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={update("phone")} />
            </label>
            <label>
              Service of Interest
              <select name="service" value={form.service} onChange={update("service")}>
                {contactServices.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <label className="wide">
              Tell Us About Your Project
              <textarea name="message" required rows={6} value={form.message} onChange={update("message")} placeholder="Περιγραφή έργου" />
            </label>
            <label className="wide">
              Attach photos or drawings
              <input type="file" accept="image/*,.pdf" onChange={(event) => setFile(event.target.files?.[0] || null)} />
            </label>
            {error ? <p className="form-error" role="alert">{error}</p> : null}
            {status ? <p className="form-success" role="status">{status}</p> : null}
            <button className="btn btn-fill" type="submit" disabled={sending}>
              {sending ? "Sending" : "Send Inquiry"}
            </button>
          </form>
          <aside className="contact-aside">
            {lines.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                {value}
              </div>
            ))}
            <El className="muted">Τα στοιχεία επικοινωνίας συμπληρώνονται μόλις μας τα δώσετε.</El>
          </aside>
        </div>
      </section>
    </>
  );
}
