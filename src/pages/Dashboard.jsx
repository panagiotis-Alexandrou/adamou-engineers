import { useCallback, useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { createCmsRecord, deleteCmsRecord, getAdminContent, saveCollectionBulk, saveSettings } from "../API/cms";
import { Mark } from "../components/ui";
import { collections, settingKeys, settingsGroups } from "../data/schema";
import { localContent } from "../lib/cmsService";
import { cloneContent, countDirtySettings, emptyDraft, isRecordDirty, payloadFrom } from "../lib/records";
import { isSupabaseConfigured } from "../lib/supabase";
import { sorted } from "../utils/content";
import "../styles/dashboard.css";

function FieldInput({ field, value, onChange, disabled }) {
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
        <select value={value || options[0]?.value} disabled={disabled} onChange={(event) => onChange(event.target.value)}>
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
        <input
          type={field.type === "number" ? "number" : "text"}
          value={value ?? ""}
          disabled={disabled}
          onChange={(event) => onChange(event.target.value)}
        />
      )}
    </label>
  );
}

function CollectionEditor({ meta, records, baselineById, draft, locked, saving, creating, deletingId, onDraft, onChange, onCreate, onSave, onDelete }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const dirty = records.filter((record) => isRecordDirty(record, baselineById.get(record.id), meta.fields));
  const shown = sorted(records).filter((record) => {
    const needle = query.trim().toLowerCase();
    if (!needle) return true;
    return meta.fields.some((field) => String(record[field.key] ?? "").toLowerCase().includes(needle));
  });

  return (
    <section className={`desk-card ${open ? "is-open" : ""}`} id={meta.key}>
      <div className="desk-card-head">
        <button type="button" aria-expanded={open} onClick={() => setOpen((current) => !current)}>
          <span className="chevron" aria-hidden="true" />
          <span>
            <h2>
              {meta.title}
              <em>{records.length}</em>
              {dirty.length ? <i>{dirty.length} αδημοσίευτα</i> : null}
            </h2>
            <p>{meta.description}</p>
          </span>
        </button>
        <button type="button" className="btn btn-fill" disabled={locked || saving || dirty.length === 0} onClick={onSave}>
          {saving ? "Αποθήκευση" : dirty.length ? `Αποθήκευση ${dirty.length}` : "Αποθήκευση αλλαγών"}
        </button>
      </div>
      {open ? (
        <div className="desk-card-body">
          <form
            className="desk-create"
            onSubmit={(event) => {
              event.preventDefault();
              onCreate();
            }}
          >
            <h3>Νέα εγγραφή: {meta.singular}</h3>
            <div className="desk-grid">
              {meta.fields.map((field) => (
                <FieldInput
                  key={field.key}
                  field={field}
                  value={draft?.[field.key]}
                  disabled={locked}
                  onChange={(value) => onDraft(field.key, value)}
                />
              ))}
            </div>
            <button className="btn btn-ghost" type="submit" disabled={locked || creating}>
              {creating ? "Προσθήκη" : `Προσθήκη`}
            </button>
          </form>
          <label className="desk-search">
            <span>Αναζήτηση</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Φίλτρο: ${meta.title}`} />
          </label>
          <div className="record-list">
            {shown.map((record) => {
              const changed = isRecordDirty(record, baselineById.get(record.id), meta.fields);
              return (
                <article key={record.id} className={changed ? "is-dirty" : ""}>
                  <div className="desk-grid">
                    {meta.fields.map((field) => (
                      <FieldInput
                        key={field.key}
                        field={field}
                        value={record[field.key]}
                        disabled={locked}
                        onChange={(value) => onChange(record.id, field.key, value)}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    className="btn btn-danger"
                    disabled={locked || deletingId === record.id}
                    onClick={() => onDelete(record.id)}
                  >
                    {deletingId === record.id ? "Διαγραφή" : "Διαγραφή"}
                  </button>
                </article>
              );
            })}
            {!shown.length ? <p className="empty-note">Η λίστα είναι άδεια.</p> : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}

export default function Dashboard({ userId, onLogout }) {
  const [content, setContent] = useState(null);
  const [baseline, setBaseline] = useState(null);
  const [drafts, setDrafts] = useState({});
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(true);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [savingKey, setSavingKey] = useState("");
  const [creatingKey, setCreatingKey] = useState("");
  const [deletingKey, setDeletingKey] = useState("");
  const keys = useMemo(() => settingKeys(), []);

  const applyContent = (data) => {
    setContent(data);
    setBaseline(cloneContent(data));
    setDrafts(
      Object.fromEntries(collections.map((meta) => [meta.key, emptyDraft(meta.fields, (data[meta.key] || []).length + 1)]))
    );
  };

  const loadContent = useCallback(async () => {
    if (!userId) return;
    setLoading(true);
    try {
      const data = await getAdminContent();
      applyContent(data);
      setStatus(null);
    } catch (error) {
      applyContent(localContent());
      setStatus({ type: "error", message: error.message || "Οι πίνακες ύλης δεν είναι έτοιμοι ακόμα." });
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    loadContent();
  }, [loadContent]);

  const locked = content?.source !== "remote";
  const dirtySettings = content && baseline ? countDirtySettings(content.settings, baseline.settings, keys) : 0;
  const baselineMaps = useMemo(() => {
    const maps = {};
    collections.forEach((meta) => {
      maps[meta.key] = new Map((baseline?.[meta.key] || []).map((row) => [row.id, row]));
    });
    return maps;
  }, [baseline]);

  const updateSetting = (key, value) => {
    setContent((current) => ({ ...current, settings: { ...current.settings, [key]: value } }));
  };

  const updateRecord = (collection, id, field, value) => {
    setContent((current) => ({
      ...current,
      [collection]: current[collection].map((record) => (record.id === id ? { ...record, [field]: value } : record)),
    }));
  };

  const handleSaveSettings = async () => {
    if (!dirtySettings || locked) return;
    setSettingsSaving(true);
    try {
      const payload = Object.fromEntries(keys.map((key) => [key, content.settings[key] ?? ""]));
      await saveSettings(payload);
      setBaseline((current) => ({ ...current, settings: { ...content.settings } }));
      setStatus({ type: "success", message: `Αποθηκεύτηκαν ${dirtySettings} ρυθμίσεις.` });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSettingsSaving(false);
    }
  };

  const handleCreate = async (meta) => {
    if (locked || creatingKey) return;
    const draft = drafts[meta.key] || emptyDraft(meta.fields, 1);
    const required = meta.fields.find((field) => field.required);
    if (required && !String(draft[required.key] || "").trim()) {
      setStatus({ type: "error", message: `${required.label} είναι υποχρεωτικό.` });
      return;
    }

    setCreatingKey(meta.key);
    try {
      const { data } = await createCmsRecord(meta.key, payloadFrom(draft, meta.fields));
      setContent((current) => ({ ...current, [meta.key]: [...current[meta.key], data] }));
      setBaseline((current) => ({ ...current, [meta.key]: [...current[meta.key], data] }));
      setDrafts((current) => ({ ...current, [meta.key]: emptyDraft(meta.fields, (content[meta.key] || []).length + 2) }));
      setStatus({ type: "success", message: `Προστέθηκε: ${meta.singular}.` });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setCreatingKey("");
    }
  };

  const handleSaveCollection = async (meta) => {
    const rows = content[meta.key].filter((record) => isRecordDirty(record, baselineMaps[meta.key].get(record.id), meta.fields));
    if (!rows.length || locked) return;
    setSavingKey(meta.key);
    try {
      const { data } = await saveCollectionBulk(
        meta.key,
        rows.map((record) => ({ id: record.id, ...payloadFrom(record, meta.fields) }))
      );
      const saved = new Map(data.map((row) => [row.id, row]));
      const merge = (list) => list.map((row) => saved.get(row.id) || row);
      setContent((current) => ({ ...current, [meta.key]: merge(current[meta.key]) }));
      setBaseline((current) => ({ ...current, [meta.key]: merge(current[meta.key]) }));
      setStatus({ type: "success", message: `Αποθηκεύτηκαν ${rows.length} εγγραφές.` });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setSavingKey("");
    }
  };

  const handleDelete = async (meta, id) => {
    if (locked || deletingKey) return;
    if (!window.confirm("Διαγραφή αυτής της εγγραφής; Η δημόσια σελίδα ενημερώνεται στην επόμενη επίσκεψη.")) return;
    setDeletingKey(`${meta.key}:${id}`);
    try {
      await deleteCmsRecord(meta.key, id);
      const remove = (list) => list.filter((row) => row.id !== id);
      setContent((current) => ({ ...current, [meta.key]: remove(current[meta.key]) }));
      setBaseline((current) => ({ ...current, [meta.key]: remove(current[meta.key]) }));
      setStatus({ type: "success", message: "Διαγράφηκε." });
    } catch (error) {
      setStatus({ type: "error", message: error.message });
    } finally {
      setDeletingKey("");
    }
  };

  return (
    <div className="desk">
      <header className="desk-top">
        <Link to="/" className="brand" aria-label="Πίσω στη σελίδα">
          <Mark />
          <span className="brand-name">
            <strong>Γραφείο ύλης</strong>
            <em>Adamou Engineers</em>
          </span>
        </Link>
        <div className="desk-top-actions">
          <Link to="/">Η σελίδα</Link>
          <button type="button" onClick={onLogout}>
            Έξοδος
          </button>
        </div>
      </header>

      {loading || !content ? (
        <p className="boot">Άνοιγμα γραφείου.</p>
      ) : (
        <div className="desk-shell">
          <aside className="desk-rail">
            <p className="eyebrow">{locked ? "Προεπισκόπηση" : "Σε σύνδεση"}</p>
            <a href="#settings">Ρυθμίσεις {dirtySettings ? `(${dirtySettings})` : ""}</a>
            {collections.map((meta) => (
              <a key={meta.key} href={`#${meta.key}`}>
                {meta.title}
                <em>{content[meta.key].length}</em>
              </a>
            ))}
          </aside>
          <div className="desk-main">
            {locked ? (
              <p className="desk-banner">
                {isSupabaseConfigured
                  ? "Το γραφείο είναι κλειδωμένο γιατί οι πίνακες δεν είναι έτοιμοι ή η τελευταία ανάγνωση απέτυχε. Τρέξτε το migration και φορτώστε ξανά."
                  : "Το Supabase δεν είναι συνδεδεμένο. Η δημόσια σελίδα δείχνει το ενσωματωμένο κείμενο. Βάλτε το URL και το anon key, τρέξτε το migration, και συνδεθείτε ξανά."}
              </p>
            ) : null}
            {status ? (
              <p className={`desk-status is-${status.type}`} role="status">
                {status.message}
              </p>
            ) : null}

            <section className="desk-card is-open" id="settings">
              <div className="desk-card-head">
                <div>
                  <h2>
                    Ρυθμίσεις
                    {dirtySettings ? <i>{dirtySettings} αδημοσίευτα</i> : null}
                  </h2>
                  <p>Κείμενα, γραμμές επικοινωνίας, νούμερα, και οι προαιρετικές φωτογραφίες.</p>
                </div>
                <button type="button" className="btn btn-fill" disabled={locked || settingsSaving || dirtySettings === 0} onClick={handleSaveSettings}>
                  {settingsSaving ? "Αποθήκευση" : dirtySettings ? `Αποθήκευση ${dirtySettings}` : "Αποθήκευση ρυθμίσεων"}
                </button>
              </div>
              <div className="desk-card-body">
                {settingsGroups.map((group) => (
                  <details key={group.id} open={group.id === "identity"}>
                    <summary>{group.title}</summary>
                    <p className="desk-help">{group.description}</p>
                    <div className="desk-grid">
                      {group.fields.map((field) => (
                        <FieldInput
                          key={field.key}
                          field={field}
                          value={content.settings[field.key]}
                          disabled={locked}
                          onChange={(value) => updateSetting(field.key, value)}
                        />
                      ))}
                    </div>
                  </details>
                ))}
              </div>
            </section>

            {collections.map((meta) => (
              <CollectionEditor
                key={meta.key}
                meta={meta}
                records={content[meta.key]}
                baselineById={baselineMaps[meta.key]}
                draft={drafts[meta.key]}
                locked={locked}
                saving={savingKey === meta.key}
                creating={creatingKey === meta.key}
                deletingId={deletingKey.startsWith(`${meta.key}:`) ? deletingKey.split(":")[1] : ""}
                onDraft={(field, value) => setDrafts((current) => ({ ...current, [meta.key]: { ...current[meta.key], [field]: value } }))}
                onChange={(id, field, value) => updateRecord(meta.key, id, field, value)}
                onCreate={() => handleCreate(meta)}
                onSave={() => handleSaveCollection(meta)}
                onDelete={(id) => handleDelete(meta, id)}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
