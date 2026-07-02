"use client";

import {
  BriefcaseBusiness,
  Building2,
  ExternalLink,
  GalleryHorizontal,
  Home,
  ImagePlus,
  LayoutDashboard,
  LogOut,
  Menu,
  Pencil,
  Plus,
  Save,
  Trash2,
  Users,
  X
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "../../lib/supabase/client";

const navigation = [
  { id: "homepage", label: "Homepage", icon: Home },
  { id: "services", label: "Services", icon: BriefcaseBusiness },
  { id: "gallery", label: "Gallery", icon: GalleryHorizontal },
  { id: "customers", label: "Customers", icon: Building2 },
  { id: "team", label: "Team", icon: Users }
];

const collectionConfig = {
  services: {
    singular: "Service",
    titleField: "title",
    imageField: "image_url",
    fields: [
      { name: "title", label: "Service title", required: true },
      { name: "slug", label: "Page path", required: true },
      { name: "summary", label: "Homepage summary", type: "textarea", required: true },
      { name: "content_html", label: "Service page content (HTML)", type: "textarea", rows: 10 },
      { name: "image_url", label: "Service image", type: "image" },
      { name: "banner_url", label: "Page banner", type: "image" },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "is_active", label: "Published", type: "checkbox" }
    ]
  },
  gallery: {
    singular: "Image",
    titleField: "title",
    imageField: "image_url",
    fields: [
      { name: "title", label: "Title" },
      { name: "alt_text", label: "Alternative text" },
      { name: "image_url", label: "Gallery image", type: "image", required: true },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "is_active", label: "Published", type: "checkbox" }
    ]
  },
  customers: {
    singular: "Customer",
    titleField: "name",
    imageField: "logo_url",
    fields: [
      { name: "name", label: "Customer name", required: true },
      { name: "website_url", label: "Website URL", type: "url" },
      { name: "logo_url", label: "Customer logo", type: "image" },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "is_active", label: "Published", type: "checkbox" }
    ]
  },
  team: {
    singular: "Team member",
    titleField: "name",
    imageField: "image_url",
    fields: [
      { name: "name", label: "Full name", required: true },
      { name: "role", label: "Role", required: true },
      { name: "bio", label: "Biography", type: "textarea" },
      { name: "image_url", label: "Profile image", type: "image" },
      { name: "sort_order", label: "Display order", type: "number" },
      { name: "is_active", label: "Published", type: "checkbox" }
    ]
  }
};

function emptyRecord(config, rows) {
  return Object.fromEntries(config.fields.map((field) => [
    field.name,
    field.type === "checkbox" ? true : field.type === "number" ? rows.length + 1 : ""
  ]));
}

async function apiRequest(method, body) {
  const response = await fetch("/api/admin/content", {
    method,
    headers: { "Content-Type": "application/json" },
    body: body ? JSON.stringify(body) : undefined
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || "Request failed.");
  return payload;
}

function ImageField({ label, value, onChange, folder, required }) {
  const [uploading, setUploading] = useState(false);

  async function upload(event) {
    const file = event.target.files?.[0];
    if (!file) return;
    setUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", folder);
      const response = await fetch("/api/admin/upload", { method: "POST", body: formData });
      const payload = await response.json();
      if (!response.ok) throw new Error(payload.error || "Upload failed.");
      onChange(payload.url);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setUploading(false);
      event.target.value = "";
    }
  }

  return (
    <div className="admin-field admin-image-field">
      <span>{label}</span>
      {value ? <img src={value} alt="" /> : <div className="admin-image-placeholder"><ImagePlus size={22} /></div>}
      <div className="admin-image-actions">
        <input value={value || ""} onChange={(event) => onChange(event.target.value)} placeholder="/assets/images/... or https://" required={required} />
        <label className="admin-secondary-button admin-upload-button">
          <ImagePlus size={16} />{uploading ? "Uploading..." : "Upload"}
          <input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={upload} disabled={uploading} />
        </label>
      </div>
    </div>
  );
}

function RecordForm({ collection, rows, record, onCancel, onSaved, onDeleted }) {
  const config = collectionConfig[collection];
  const [values, setValues] = useState(record || emptyRecord(config, rows));
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => setValues(record || emptyRecord(config, rows)), [record, collection]);

  function update(name, value) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      const method = record?.id ? "PATCH" : "POST";
      const saved = await apiRequest(method, { collection, id: record?.id, values });
      onSaved(saved);
    } catch (saveError) {
      setError(saveError.message);
    } finally {
      setBusy(false);
    }
  }

  async function remove() {
    if (!record?.id || !window.confirm(`Delete this ${config.singular.toLowerCase()}?`)) return;
    setBusy(true);
    try {
      await apiRequest("DELETE", { collection, id: record.id });
      onDeleted(record.id);
    } catch (deleteError) {
      setError(deleteError.message);
      setBusy(false);
    }
  }

  return (
    <form className="admin-editor" onSubmit={save}>
      <header className="admin-editor-header">
        <div><span className="admin-kicker">{record?.id ? "EDIT" : "NEW"}</span><h2>{config.singular}</h2></div>
        <button type="button" className="admin-icon-button" onClick={onCancel} title="Close"><X size={19} /></button>
      </header>
      <div className="admin-editor-body">
        {config.fields.map((field) => {
          if (field.type === "image") {
            return <ImageField key={field.name} label={field.label} value={values[field.name]} onChange={(value) => update(field.name, value)} folder={collection} required={field.required} />;
          }
          if (field.type === "checkbox") {
            return (
              <label className="admin-toggle-field" key={field.name}>
                <input type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => update(field.name, event.target.checked)} />
                <span className="admin-toggle" /> <span>{field.label}</span>
              </label>
            );
          }
          return (
            <label className="admin-field" key={field.name}>
              <span>{field.label}</span>
              {field.type === "textarea" ? (
                <textarea rows={field.rows || 4} value={values[field.name] || ""} onChange={(event) => update(field.name, event.target.value)} required={field.required} />
              ) : (
                <input type={field.type || "text"} value={values[field.name] ?? ""} onChange={(event) => update(field.name, field.type === "number" ? Number(event.target.value) : event.target.value)} required={field.required} />
              )}
            </label>
          );
        })}
        {error ? <p className="admin-alert admin-alert-error">{error}</p> : null}
      </div>
      <footer className="admin-editor-footer">
        {record?.id ? <button type="button" className="admin-danger-button" onClick={remove} disabled={busy}><Trash2 size={16} />Delete</button> : <span />}
        <button type="submit" className="admin-primary-button" disabled={busy}><Save size={16} />{busy ? "Saving..." : "Save"}</button>
      </footer>
    </form>
  );
}

function CollectionManager({ collection, rows, setRows }) {
  const config = collectionConfig[collection];
  const [editing, setEditing] = useState(null);
  const [creating, setCreating] = useState(false);

  function saved(record) {
    setRows((current) => record.id && current.some((item) => item.id === record.id)
      ? current.map((item) => item.id === record.id ? record : item)
      : [...current, record]);
    setEditing(null);
    setCreating(false);
  }

  return (
    <div className="admin-workspace">
      <section className="admin-list-panel">
        <header className="admin-section-header">
          <div><span className="admin-kicker">CONTENT</span><h1>{navigation.find((item) => item.id === collection).label}</h1><p>{rows.length} items</p></div>
          <button className="admin-primary-button" onClick={() => { setCreating(true); setEditing(null); }}><Plus size={17} />Add {config.singular.toLowerCase()}</button>
        </header>
        <div className="admin-record-list">
          {rows.map((row) => (
            <button className="admin-record-row" key={row.id} onClick={() => { setEditing(row); setCreating(false); }}>
              {config.imageField && row[config.imageField] ? <img src={row[config.imageField]} alt="" /> : <span className="admin-record-placeholder"><LayoutDashboard size={18} /></span>}
              <span className="admin-record-copy"><strong>{row[config.titleField] || `Untitled ${config.singular}`}</strong><small>Order {row.sort_order ?? 0}</small></span>
              <span className={`admin-status ${row.is_active ? "is-live" : ""}`}>{row.is_active ? "Published" : "Draft"}</span>
              <Pencil size={16} />
            </button>
          ))}
          {!rows.length ? <div className="admin-empty-state"><LayoutDashboard size={28} /><p>No content yet.</p></div> : null}
        </div>
      </section>
      {editing || creating ? (
        <RecordForm
          collection={collection}
          rows={rows}
          record={editing}
          onCancel={() => { setEditing(null); setCreating(false); }}
          onSaved={saved}
          onDeleted={(id) => { setRows((current) => current.filter((item) => item.id !== id)); setEditing(null); }}
        />
      ) : <aside className="admin-selection-placeholder"><Pencil size={25} /><p>Select an item to edit</p></aside>}
    </div>
  );
}

function HomepageEditor({ content, setContent }) {
  const [draft, setDraft] = useState(content || {});
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => setDraft(content || {}), [content]);

  function setValue(name, value) { setDraft((current) => ({ ...current, [name]: value })); }
  function setItem(group, index, name, value) {
    setDraft((current) => ({
      ...current,
      [group]: (current[group] || []).map((item, itemIndex) => itemIndex === index ? { ...item, [name]: value } : item)
    }));
  }

  async function save(event) {
    event.preventDefault();
    setBusy(true);
    setMessage("");
    try {
      const saved = await apiRequest("PATCH", { collection: "homepage", values: draft });
      setContent(saved);
      setMessage("Homepage saved.");
    } catch (error) {
      setMessage(error.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <form className="admin-home-editor" onSubmit={save}>
      <header className="admin-section-header"><div><span className="admin-kicker">CONTENT</span><h1>Homepage</h1><p>Carousel, introduction and industries</p></div><a className="admin-secondary-button" href="/" target="_blank"><ExternalLink size={16} />View site</a></header>
      <section className="admin-form-section">
        <h2>Introduction</h2>
        <label className="admin-field"><span>Heading</span><input value={draft.promotion_title || ""} onChange={(event) => setValue("promotion_title", event.target.value)} /></label>
        <label className="admin-field"><span>First paragraph</span><textarea rows="4" value={draft.promotion_paragraph_1 || ""} onChange={(event) => setValue("promotion_paragraph_1", event.target.value)} /></label>
        <label className="admin-field"><span>Second paragraph</span><textarea rows="4" value={draft.promotion_paragraph_2 || ""} onChange={(event) => setValue("promotion_paragraph_2", event.target.value)} /></label>
        <label className="admin-field"><span>Services heading</span><textarea rows="3" value={draft.services_heading || ""} onChange={(event) => setValue("services_heading", event.target.value)} /></label>
      </section>
      <section className="admin-form-section">
        <h2>Carousel</h2>
        <div className="admin-repeat-grid">
          {(draft.slides || []).map((slide, index) => (
            <div className="admin-repeat-item" key={index}>
              <h3>Slide {index + 1}</h3>
              <ImageField label="Image" value={slide.image_url} folder="homepage" onChange={(value) => setItem("slides", index, "image_url", value)} />
              <label className="admin-field"><span>Caption</span><textarea rows="6" value={slide.caption || ""} onChange={(event) => setItem("slides", index, "caption", event.target.value)} /></label>
            </div>
          ))}
        </div>
      </section>
      <section className="admin-form-section">
        <h2>Industries</h2>
        <div className="admin-repeat-grid">
          {(draft.industries || []).map((industry, index) => (
            <div className="admin-repeat-item" key={index}>
              <h3>Industry {index + 1}</h3>
              <label className="admin-field"><span>Title</span><input value={industry.title || ""} onChange={(event) => setItem("industries", index, "title", event.target.value)} /></label>
              <ImageField label="Image" value={industry.image_url} folder="homepage" onChange={(value) => setItem("industries", index, "image_url", value)} />
            </div>
          ))}
        </div>
      </section>
      <footer className="admin-sticky-save">{message ? <span>{message}</span> : <span />}<button className="admin-primary-button" type="submit" disabled={busy}><Save size={16} />{busy ? "Saving..." : "Save homepage"}</button></footer>
    </form>
  );
}

export default function AdminPanel({ email }) {
  const router = useRouter();
  const [active, setActive] = useState("homepage");
  const [data, setData] = useState({ services: [], gallery: [], customers: [], team: [], homepage: null });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    apiRequest("GET")
      .then(setData)
      .catch((loadError) => setError(loadError.message))
      .finally(() => setLoading(false));
  }, []);

  const currentLabel = useMemo(() => navigation.find((item) => item.id === active)?.label, [active]);

  async function signOut() {
    await createClient().auth.signOut();
    router.push("/admin/login");
    router.refresh();
  }

  function updateCollection(collection, updater) {
    setData((current) => ({ ...current, [collection]: typeof updater === "function" ? updater(current[collection]) : updater }));
  }

  return (
    <main className="admin-shell">
      <aside className={`admin-sidebar${menuOpen ? " is-open" : ""}`}>
        <div className="admin-sidebar-brand"><img src="/assets/images/logo-vector-grey.png" alt="Prime Design India" /><button className="admin-icon-button admin-mobile-close" onClick={() => setMenuOpen(false)}><X size={20} /></button></div>
        <nav>
          {navigation.map(({ id, label, icon: Icon }) => (
            <button key={id} className={active === id ? "is-active" : ""} onClick={() => { setActive(id); setMenuOpen(false); }}><Icon size={18} />{label}</button>
          ))}
        </nav>
        <div className="admin-account"><span>{email}</span><button onClick={signOut}><LogOut size={17} />Sign out</button></div>
      </aside>
      <section className="admin-main">
        <header className="admin-mobile-header"><button className="admin-icon-button" onClick={() => setMenuOpen(true)}><Menu size={20} /></button><strong>{currentLabel}</strong><a href="/" title="View website"><ExternalLink size={18} /></a></header>
        {loading ? <div className="admin-loading">Loading content...</div> : error ? <p className="admin-alert admin-alert-error admin-load-error">{error}</p> : active === "homepage" ? (
          <HomepageEditor content={data.homepage} setContent={(homepage) => setData((current) => ({ ...current, homepage }))} />
        ) : (
          <CollectionManager key={active} collection={active} rows={data[active]} setRows={(updater) => updateCollection(active, updater)} />
        )}
      </section>
    </main>
  );
}
