import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { createCmsRecord, deleteCmsRecord, getAdminContent, saveCollectionBulk, saveSettings } from "../API/cms";
import { Mark } from "../components/ui";
import { settingKeys } from "../data/schema";
import { localContent } from "../lib/cmsService";
import { uploadSitePhoto } from "../lib/media";
import { cloneContent, countDirtySettings, isRecordDirty, payloadFrom } from "../lib/records";
import { isSupabaseConfigured } from "../lib/supabase";
import { sorted } from "../utils/content";
import "../styles/dashboard.css";

const SECTIONS = [
  { id: "contact", label: "Contact" },
  { id: "projects", label: "Projects" },
  { id: "heroSlides", label: "Home slides" },
  { id: "galleryItems", label: "Project photos" },
];

const CONTACT_FIELDS = [
  { key: "phone", label: "Phone", hint: "Shown in the footer and on the contact page." },
  { key: "email", label: "Email", hint: "Shown in the footer and on the contact page." },
  { key: "address", label: "Address" },
  { key: "mapUrl", label: "Map link" },
  { key: "formspreeId", label: "Formspree id", hint: "The last part of the Formspree address. The contact form uses mbgyavka until this is changed." },
  { key: "clientsValue", label: "Clients", hint: "The number on the home page. Leave it empty to show a blank." },
  { key: "projectsValue", label: "Finished projects", hint: "The number on the home page, next to the 35 years." },
];

const FILTERS = ["Cold Rooms", "Commercial Refrigeration", "Mechanical Installations"];
const GROUPS = [
  { value: "refrigeration", label: "Refrigeration" },
  { value: "mechanical", label: "Mechanical Installations" },
];

const PROJECT_FIELDS = [
  { key: "title", label: "Title", required: true },
  { key: "slug", label: "Page link", hint: "The address, in English, such as chilled-room." },
  { key: "home_title", label: "Title on the home page" },
  { key: "category", label: "Category" },
  { key: "section", label: "Filter", type: "select", options: FILTERS },
  { key: "summary", label: "Summary", area: true },
  { key: "description", label: "Description", area: true },
  { key: "image_url", label: "Main photo", type: "image" },
  { key: "images", label: "More photos", type: "photos" },
  { key: "is_featured", label: "Show on the home page", type: "checkbox" },
  { key: "display_order", label: "Order", type: "number" },
];

const SLIDE_FIELDS = [
  { key: "kicker", label: "Small title" },
  { key: "title", label: "Title", required: true },
  { key: "subtitle", label: "Subtitle" },
  { key: "body", label: "Text", area: true },
  { key: "image_url", label: "Photo", type: "image" },
  { key: "href", label: "Button link" },
  { key: "cta", label: "Button label" },
  { key: "display_order", label: "Order", type: "number" },
];

const GALLERY_FIELDS = [
  { key: "group_key", label: "Group", type: "select", options: GROUPS, required: true },
  { key: "label", label: "Caption" },
  { key: "image_url", label: "Photo", type: "image" },
  { key: "note", label: "Note, English" },
  { key: "note_el", label: "Note, Greek" },
  { key: "display_order", label: "Order", type: "number" },
];

const EDITORS = {
  projects: { title: "Projects", singular: "project", fields: PROJECT_FIELDS, noun: "project" },
  heroSlides: { title: "Home slides", singular: "slide", fields: SLIDE_FIELDS, noun: "slide" },
  galleryItems: { title: "Project photos", singular: "photo", fields: GALLERY_FIELDS, noun: "photo" },
};

function slugify(value) {
  const slug = value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
  return slug || `item-${Date.now().toString(36)}`;
}

function photoLines(value) {
  return String(value || "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function splitPhoto(line) {
  const [src, ...rest] = String(line).split("|");
  return { src: src.trim(), label: rest.join("|").trim() };
}

function joinPhoto(src, label) {
  const caption = String(label || "").trim();
  return caption ? `${src} | ${caption}` : src;
}

function firstPhoto(record) {
  return record.image_url || photoLines(record.images)[0]?.split("|")[0].trim() || "";
}

function recordLabel(record, meta) {
  return record.title || record.label || record.kicker || meta.singular;
}

function PhotoControl({ label, value, disabled, onChange }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      onChange(await uploadSitePhoto(file));
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="photo-field">
      <span>{label}</span>
      <div className="photo-row">
        {value ? <img src={value} alt="" /> : <div className="photo-empty">No photo yet</div>}
        <div className="photo-actions">
          <label className={`btn btn-line${busy ? " is-busy" : ""}`}>
            {busy ? "Uploading" : value ? "Replace photo" : "Upload photo"}
            <input type="file" accept="image/*" hidden disabled={disabled || busy} onChange={onFile} />
          </label>
          {value ? (
            <button type="button" className="btn btn-line" disabled={disabled || busy} onClick={() => onChange("")}>
              Remove
            </button>
          ) : null}
        </div>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}

function PhotoList({ label, value, disabled, onChange }) {
  const lines = photoLines(value);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const write = (next, commit) => onChange(next.join("\n"), commit);

  const onFile = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      write([...lines, await uploadSitePhoto(file)], true);
    } catch (err) {
      setError(err.message || "Upload failed.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="photo-field wide">
      <span>{label}</span>
      <div className="photo-strip">
        {lines.map((line, index) => {
          const { src, label } = splitPhoto(line);
          return (
            <figure key={`${src}-${index}`}>
              <img src={src} alt="" />
              <input
                value={label}
                disabled={disabled}
                placeholder="Label"
                aria-label="Photo label"
                onChange={(event) => write(lines.map((item, itemIndex) => (itemIndex === index ? joinPhoto(src, event.target.value) : item)))}
                onBlur={(event) => write(lines.map((item, itemIndex) => (itemIndex === index ? joinPhoto(src, event.target.value) : item)), true)}
              />
              <button type="button" disabled={disabled} onClick={() => write(lines.filter((_, item) => item !== index), true)}>
                Remove
              </button>
            </figure>
          );
        })}
        <label className={`btn btn-line photo-add${busy ? " is-busy" : ""}`}>
          {busy ? "Uploading" : "Add photo"}
          <input type="file" accept="image/*" hidden disabled={disabled || busy} onChange={onFile} />
        </label>
      </div>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}

function Field({ field, value, disabled, onChange }) {
  if (field.type === "image") {
    return <PhotoControl label={field.label} value={value} disabled={disabled} onChange={onChange} />;
  }
  if (field.type === "photos") {
    return <PhotoList label={field.label} value={value} disabled={disabled} onChange={onChange} />;
  }
  if (field.type === "checkbox") {
    return (
      <label className="check">
        <input type="checkbox" checked={Boolean(value)} disabled={disabled} onChange={(event) => onChange(event.target.checked)} />
        <span>{field.label}</span>
      </label>
    );
  }
  if (field.type === "select") {
    const options = field.options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
    return (
      <label>
        <span>{field.label}</span>
        <select value={value || options[0]?.value || ""} disabled={disabled} onChange={(event) => onChange(event.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </label>
    );
  }
  const long = field.area;
  return (
    <label className={long ? "wide" : ""}>
      <span>{field.label}</span>
      {long ? (
        <textarea rows={4} value={value || ""} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
      ) : (
        <input type={field.type === "number" ? "number" : "text"} value={value ?? ""} disabled={disabled} onChange={(event) => onChange(event.target.value)} />
      )}
      {field.hint ? <small>{field.hint}</small> : null}
    </label>
  );
}

export default function Dashboard({ userId, onLogout }) {
  const [content, setContent] = useState(null);
  const [baseline, setBaseline] = useState(null);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [section, setSection] = useState("contact");
  const [selectedId, setSelectedId] = useState("");
  const [newTitle, setNewTitle] = useState("");
  const [saving, setSaving] = useState(false);
  const [creating, setCreating] = useState(false);
  const keys = useMemo(() => settingKeys(), []);
  const meta = EDITORS[section];

  const applyContent = (data) => {
    setContent(data);
    setBaseline(cloneContent(data));
  };

  const loadContent = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      applyContent(await getAdminContent());
      setStatus(null);
    } catch (error) {
      applyContent(localContent());
      setStatus({ type: "error", message: error.message || "The content tables are not ready yet." });
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const locked = content?.source !== "remote";
  const records = meta ? sorted(content?.[meta && section] || []) : [];
  const selected = records.find((record) => record.id === selectedId) || records[0] || null;
  const baselineRow = selected ? (baseline?.[section] || []).find((record) => record.id === selected.id) : null;
  const dirtyRecord = selected && meta ? isRecordDirty(selected, baselineRow, meta.fields) : false;
  const dirtyContact = content && baseline ? countDirtySettings(content.settings, baseline.settings, CONTACT_FIELDS.map((field) => field.key)) : 0;

  useEffect(() => {
    if (selected && selected.id !== selectedId) setSelectedId(selected.id);
  }, [selected, selectedId]);

  const updateSetting = (key, value) => {
    setContent((current) => ({ ...current, settings: { ...current.settings, [key]: value } }));
  };

  const updateRecord = (id, field, value) => {
    setContent((current) => ({
      ...current,
      [section]: current[section].map((record) => (record.id === id ? { ...record, [field]: value } : record)),
    }));
  };

  const publishField = async (id, field, value) => {
    updateRecord(id, field, value);
    if (locked) return;
    try {
      const { data } = await saveCollectionBulk(section, [{ id, [field]: value }]);
      const saved = data?.[0];
      if (!saved) return;
      const merge = (list) => list.map((row) => (row.id === id ? { ...row, [field]: saved[field] } : row));
      setContent((current) => ({ ...current, [section]: merge(current[section]) }));
      setBaseline((current) => ({ ...current, [section]: merge(current[section]) }));
      setStatus({ type: "success", message: "Photo updated on the site." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    }
  };

  const saveContact = async () => {
    if (!dirtyContact || locked) return;
    setSaving(true);
    try {
      const payload = Object.fromEntries(keys.map((key) => [key, content.settings[key] ?? ""]));
      await saveSettings(payload);
      setBaseline((current) => ({ ...current, settings: { ...content.settings } }));
      setStatus({ type: "success", message: "Contact details saved." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const saveRecord = async () => {
    if (!selected || !dirtyRecord || locked) return;
    setSaving(true);
    try {
      const record = section === "galleryItems"
        ? { ...selected, group_title: GROUPS.find((group) => group.value === selected.group_key)?.label || selected.group_title || "" }
        : selected;
      const fields = section === "galleryItems" ? [...meta.fields, { key: "group_title" }] : meta.fields;
      const { data } = await saveCollectionBulk(section, [{ id: selected.id, ...payloadFrom(record, fields) }]);
      const saved = data?.[0];
      const merge = (list) => list.map((row) => (row.id === selected.id && saved ? { ...row, ...saved } : row));
      setContent((current) => ({ ...current, [section]: merge(current[section]) }));
      setBaseline((current) => ({ ...current, [section]: merge(current[section]) }));
      setStatus({ type: "success", message: "Saved." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSaving(false);
    }
  };

  const addRecord = async (event) => {
    event.preventDefault();
    if (locked || creating) return;
    const title = newTitle.trim();
    if ((section === "projects" || section === "heroSlides") && !title) {
      setStatus({ type: "error", message: "Add a title first." });
      return;
    }
    setCreating(true);
    try {
      const order = (content[section]?.length || 0) + 1;
      let payload = {};
      if (section === "projects") {
        payload = {
          title,
          slug: slugify(title),
          home_title: "",
          category: FILTERS[0],
          section: FILTERS[0],
          sector: FILTERS[0],
          summary: "",
          description: "",
          image_url: "",
          images: "",
          is_featured: false,
          display_order: order,
          year: "",
          temperature: "",
          dimensions: "",
          insulation: "",
          equipment: "",
        };
      } else if (section === "heroSlides") {
        payload = { kicker: "", title, subtitle: "", body: "", image_url: "", href: "/", cta: "", display_order: order };
      } else {
        payload = {
          group_key: "refrigeration",
          group_title: "Refrigeration",
          label: title || "New photo",
          image_url: "",
          note: "",
          note_el: "",
          display_order: order,
        };
      }
      const { data } = await createCmsRecord(section, payload);
      setContent((current) => ({ ...current, [section]: [...current[section], data] }));
      setBaseline((current) => ({ ...current, [section]: [...current[section], data] }));
      setSelectedId(data.id);
      setNewTitle("");
      setStatus({ type: "success", message: "Added. Upload a photo, then save the text." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setCreating(false);
    }
  };

  const removeRecord = async (id) => {
    if (locked) return;
    if (!window.confirm("Remove this from the site?")) return;
    setSaving(true);
    try {
      await deleteCmsRecord(section, id);
      const remove = (list) => list.filter((row) => row.id !== id);
      setContent((current) => ({ ...current, [section]: remove(current[section]) }));
      setBaseline((current) => ({ ...current, [section]: remove(current[section]) }));
      setSelectedId("");
      setStatus({ type: "success", message: "Removed." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="desk">
      <header className="desk-top">
        <Link to="/" className="desk-brand" aria-label="Back to the site">
          <Mark />
          <span>Content</span>
        </Link>
        <div className="desk-top-actions">
          <Link className="btn btn-line" to="/">
            View site
          </Link>
          <button type="button" className="btn btn-line" onClick={onLogout}>
            Sign out
          </button>
        </div>
      </header>

      {loading || !content ? (
        <p className="desk-boot">Opening the desk.</p>
      ) : (
        <div className="desk-shell">
          <nav className="desk-nav" aria-label="Content sections">
            {SECTIONS.map((item) => (
              <button key={item.id} type="button" aria-current={section === item.id ? "page" : undefined} onClick={() => { setSection(item.id); setSelectedId(""); setNewTitle(""); }}>
                {item.label}
              </button>
            ))}
          </nav>

          <div className="desk-main">
            {locked ? (
              <p className="desk-banner">
                {isSupabaseConfigured
                  ? "The desk is locked because the tables could not be read. Run the SQL migrations, then reload."
                  : "Supabase is not connected yet. Add the project URL and the publishable key, then sign in again."}
              </p>
            ) : null}
            {status ? (
              <p className={`desk-status is-${status.type}`} role="status">
                {status.message}
              </p>
            ) : null}

            {section === "contact" ? (
              <section className="desk-panel">
                <header className="panel-head">
                  <div>
                    <h1>Contact</h1>
                    <p>These details appear on the public site. The pages themselves stay in place.</p>
                  </div>
                  <button type="button" className="btn btn-fill" disabled={locked || saving || dirtyContact === 0} onClick={saveContact}>
                    {saving ? "Saving" : dirtyContact ? "Save contact" : "Saved"}
                  </button>
                </header>
                <div className="desk-grid">
                  {CONTACT_FIELDS.map((field) => (
                    <Field key={field.key} field={field} value={content.settings[field.key]} disabled={locked} onChange={(value) => updateSetting(field.key, value)} />
                  ))}
                </div>
              </section>
            ) : (
              <section className="desk-panel">
                <header className="panel-head">
                  <div>
                    <h1>{meta.title}</h1>
                    <p>
                      {section === "projects"
                        ? "Each project has its own page. Upload photos here. They go live without a new deployment."
                        : section === "heroSlides"
                          ? "These are the large photos on the home page."
                          : "Extra photos on the projects page. Each one keeps the caption you type."}
                    </p>
                  </div>
                </header>
                <div className="split">
                  <div className="list-col">
                    <form className="add-row" onSubmit={addRecord}>
                      <label>
                        <span className="sr">{section === "galleryItems" ? "Caption" : "Title"}</span>
                        <input
                          value={newTitle}
                          disabled={locked}
                          placeholder={section === "galleryItems" ? "Caption" : "Title"}
                          onChange={(event) => setNewTitle(event.target.value)}
                        />
                      </label>
                      <button className="btn btn-fill" type="submit" disabled={locked || creating}>
                        {creating ? "Adding" : "Add"}
                      </button>
                    </form>
                    <ul className="item-list">
                      {records.map((record) => {
                        const thumb = firstPhoto(record);
                        const active = selected?.id === record.id;
                        return (
                          <li key={record.id}>
                            <button type="button" className={active ? "is-active" : ""} onClick={() => setSelectedId(record.id)}>
                              {thumb ? <img src={thumb} alt="" /> : <span className="thumb-empty" aria-hidden="true" />}
                              <span>{recordLabel(record, meta)}</span>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                    {!records.length ? <p className="empty-note">Nothing here yet.</p> : null}
                  </div>

                  {selected ? (
                    <form
                      className="editor"
                      onSubmit={(event) => {
                        event.preventDefault();
                        saveRecord();
                      }}
                    >
                      <div className="desk-grid">
                        {meta.fields.map((field) => (
                          <Field
                            key={field.key}
                            field={field}
                            value={selected[field.key]}
                            disabled={locked}
                            onChange={(value, commit) => {
                              if (field.type === "image" || (field.type === "photos" && commit)) publishField(selected.id, field.key, value);
                              else updateRecord(selected.id, field.key, value);
                            }}
                          />
                        ))}
                      </div>
                      <div className="editor-actions">
                        <button className="btn btn-fill" type="submit" disabled={locked || saving || !dirtyRecord}>
                          {saving ? "Saving" : dirtyRecord ? "Save" : "Saved"}
                        </button>
                        <button className="btn btn-line danger" type="button" disabled={locked || saving} onClick={() => removeRecord(selected.id)}>
                          Remove
                        </button>
                      </div>
                    </form>
                  ) : (
                    <p className="empty-note">Choose an item, or add one.</p>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
