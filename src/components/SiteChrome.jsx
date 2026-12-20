import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import { nav, brand, publishedContact } from "../data/site";
import { useScrollY } from "../hooks/useScrollY";
import { useCmsContent } from "../hooks/useCmsContent";
import { mailHref, safeHref, telHref } from "../utils/content";
import { Mark } from "./ui";

function ToolIcon({ name }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "1.7", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true };
  if (name === "phone") {
    return (
      <svg {...common}>
        <path d="M8 3.5h2.2l1.2 3.2-1.7 1a12.5 12.5 0 0 0 6.6 6.6l1-1.7 3.2 1.2V16a2 2 0 0 1-2.2 2A15.5 15.5 0 0 1 6 6.7 2 2 0 0 1 8 3.5z" />
      </svg>
    );
  }
  if (name === "mail") {
    return (
      <svg {...common}>
        <rect x="3.5" y="5.5" width="17" height="13" rx="1.5" />
        <path d="M4.5 7.5 12 13l7.5-5.5" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path fill="currentColor" d="M14.2 8.5h2.3V6h-2.3c-2 0-3.5 1.6-3.5 3.6v1.6H8.7V14h2v6.2h2.6V14h2.2l.3-2.8h-2.5V9.6c0-.6.4-1.1 1-1.1z" />
    </svg>
  );
}

function Item({ item, openKey, setOpenKey }) {
  const open = openKey === item.label;
  if (!item.children) {
    return (
      <NavLink to={item.to} end={item.end}>
        {item.label}
      </NavLink>
    );
  }
  return (
    <div
      className={`nav-item${open ? " is-open" : ""}`}
      onMouseEnter={() => setOpenKey(item.label)}
      onMouseLeave={() => setOpenKey((current) => (current === item.label ? "" : current))}
      onFocus={() => setOpenKey(item.label)}
      onBlur={(event) => {
        if (event.currentTarget.contains(event.relatedTarget)) return;
        setOpenKey((current) => (current === item.label ? "" : current));
      }}
    >
      <NavLink to={item.to}>{item.label}</NavLink>
      <button
        type="button"
        className="sub-toggle"
        aria-expanded={open}
        aria-label={`${item.label} menu`}
        onClick={() => setOpenKey(open ? "" : item.label)}
      >
        +
      </button>
      <div className="nav-sub">
        {item.children.map((child) => (
          <NavLink key={child.to} to={child.to}>
            {child.label}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export function PublicLayout() {
  const { settings } = useCmsContent();
  const { pathname } = useLocation();
  const y = useScrollY();
  const [open, setOpen] = useState(false);
  const [openKey, setOpenKey] = useState("");
  const atTop = y < 12;
  const max = typeof document === "undefined" ? 1 : document.documentElement.scrollHeight - window.innerHeight;
  const progress = max > 0 ? Math.min(1, y / max) : 0;
  const listed = publishedContact(settings);
  const phone = telHref(listed.phone);
  const email = mailHref(listed.email);

  useEffect(() => {
    setOpen(false);
    setOpenKey("");
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`site-header${atTop ? " is-top" : " is-scrolled"}`} style={{ "--p": progress }}>
        <div className="wrap header-inner">
          <NavLink to="/" className="brand" end aria-label={`${brand.name}, home`}>
            <Mark />
            <span>
              <img className="brand-word" src="/logo-word.png" alt="" />
              <em>{brand.line}</em>
            </span>
          </NavLink>
          <nav className={`nav${open ? " is-open" : ""}`} aria-label="Primary">
            {nav.map((item) => (
              <Item key={item.label} item={item} openKey={openKey} setOpenKey={setOpenKey} />
            ))}
          </nav>
          <div className="nav-tools">
            {phone ? (
              <a href={phone} aria-label={`Τηλέφωνο, ${listed.phone}`}>
                <ToolIcon name="phone" />
              </a>
            ) : null}
            {email ? (
              <a href={email} aria-label={`Email, ${listed.email}`}>
                <ToolIcon name="mail" />
              </a>
            ) : null}
            {listed.facebook ? (
              <a href={listed.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
                <ToolIcon name="facebook" />
              </a>
            ) : null}
          </div>
          <button type="button" className="btn btn-line menu-toggle" aria-expanded={open} onClick={() => setOpen((value) => !value)}>
            {open ? "Close" : "Menu"}
          </button>
        </div>
        <span className="header-progress" aria-hidden="true" />
      </header>
      <main id="main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div className="footer-col">
            <img className="footer-word" src="/logo-word.png" alt={brand.name} />
            <p>{brand.line}</p>
            <p lang="el">Επαγγελματική ψύξη και μηχανολογικές εγκαταστάσεις στην Κύπρο.</p>
          </div>
          <div className="footer-col">
            <strong>Refrigeration</strong>
            <NavLink to="/refrigeration">Overview</NavLink>
            <NavLink to="/refrigeration/cold-rooms">Cold Rooms</NavLink>
            <NavLink to="/refrigeration/commercial">Commercial Refrigeration</NavLink>
            <NavLink to="/service">Service & Maintenance</NavLink>
          </div>
          <div className="footer-col">
            <strong>Mechanical</strong>
            <NavLink to="/mechanical">Overview</NavLink>
            <NavLink to="/mechanical/air-conditioning">Air Conditioning</NavLink>
            <NavLink to="/mechanical/heating">Heating</NavLink>
          </div>
          <div className="footer-col">
            <NavLink to="/about">About Us</NavLink>
            <NavLink to="/projects">Our Projects</NavLink>
            <NavLink to="/contact">Contact</NavLink>
            {phone ? <a href={phone}>{listed.phone}</a> : null}
            {email ? <a href={email}>{listed.email}</a> : null}
            {listed.facebook ? (
              <a href={listed.facebook} target="_blank" rel="noreferrer">
                Facebook
              </a>
            ) : null}
            {safeHref(listed.mapUrl) ? (
              <a href={safeHref(listed.mapUrl)} target="_blank" rel="noreferrer">
                {listed.address}
              </a>
            ) : (
              <span>{listed.address}</span>
            )}
          </div>
        </div>
        <div className="wrap footer-base">
          <p>© {new Date().getFullYear()} Adamou Engineers</p>
        </div>
      </footer>
    </>
  );
}
