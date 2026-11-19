import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router-dom";
import BrandMark, { Arrow } from "./BrandMark";
import { useCmsContent } from "../hooks/useCmsContent";
import { useScrollY } from "../hooks/useScrollY";
import { mailHref, safeHref, telHref } from "../utils/content";

const links = [
  ["/about", "About"],
  ["/services", "Services"],
  ["/work", "Work"],
  ["/careers", "Careers"],
  ["/contact", "Contact"],
];

function Brand({ progress, name }) {
  return (
    <NavLink to="/" className="brand" aria-label={`${name}, home`} end>
      <span className="brand-lockup" style={{ "--p": progress }}>
        <span className="brand-halo" aria-hidden="true" />
        <BrandMark progress={progress} />
      </span>
      <span className="brand-name">
        <strong>G. Adamou</strong>
        <em>Engineers</em>
      </span>
    </NavLink>
  );
}

export function PublicLayout() {
  const { settings } = useCmsContent();
  const y = useScrollY();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [page, setPage] = useState(0);
  const progress = Math.max(0, Math.min(y / 520, 1));
  const solid = y > 12;
  const phone = telHref(settings.phone);
  const email = mailHref(settings.email);
  const map = safeHref(settings.mapUrl);
  const socials = [
    ["Facebook", safeHref(settings.facebook)],
    ["Instagram", safeHref(settings.instagram)],
    ["LinkedIn", safeHref(settings.linkedin)],
  ].filter(([, href]) => href);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    let frame = 0;
    const measure = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPage(max > 0 ? window.scrollY / max : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(measure);
    };
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className={`nav ${solid ? "is-solid" : ""}`}>
        <Brand progress={progress} name={settings.companyName} />
        <nav className="nav-links" aria-label="Primary">
          {links.map(([href, label]) => (
            <NavLink key={href} to={href}>
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="nav-end">
          <NavLink className="btn btn-fill nav-cta" to="/contact">
            <span className="wide-only">Request a visit</span>
            <span className="narrow-only">Visit</span>
            <Arrow />
          </NavLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen(true)}
          >
            Menu
          </button>
        </div>
      </header>
      {open ? (
        <div className="nav-panel" id="site-menu" role="dialog" aria-modal="true" aria-label="Menu">
          <button type="button" className="menu-close" onClick={() => setOpen(false)}>
            Close
          </button>
          <nav>
            <NavLink to="/" end>
              Home
            </NavLink>
            {links.map(([href, label]) => (
              <NavLink key={href} to={href}>
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      ) : null}
      <div className="thermo" style={{ "--p": page }} aria-hidden="true">
        <span />
      </div>
      <main id="main" key={pathname} className="page-enter">
        <Outlet />
      </main>
      <footer className="site-footer">
        <div className="wrap footer-grid">
          <div>
            <Brand progress={0} name={settings.companyName} />
            <p>{settings.discipline}. Service, straightforward installation, and energy kept in check.</p>
          </div>
          <div>
            <p className="eyebrow">Visit</p>
            <nav>
              {links.map(([href, label]) => (
                <NavLink key={href} to={href}>
                  {label}
                </NavLink>
              ))}
            </nav>
          </div>
          <div>
            <p className="eyebrow">Desk</p>
            {settings.address ? <p>{settings.address}</p> : null}
            {phone ? <a href={phone}>{settings.phone}</a> : null}
            {email ? <a href={email}>{settings.email}</a> : null}
            {map ? (
              <a href={map} target="_blank" rel="noreferrer">
                Map
              </a>
            ) : null}
            {settings.hours ? <p>{settings.hours}</p> : null}
            {socials.length ? (
              <div className="socials">
                {socials.map(([label, href]) => (
                  <a key={label} href={href} target="_blank" rel="noreferrer">
                    {label}
                  </a>
                ))}
              </div>
            ) : null}
          </div>
        </div>
        <p className="footer-word" aria-hidden="true">
          Adamou
        </p>
        <div className="wrap footer-base">
          <span>
            © {new Date().getFullYear()} {settings.companyName}
          </span>
          <NavLink to="/login">Content desk</NavLink>
        </div>
      </footer>
    </>
  );
}
