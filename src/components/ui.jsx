import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";

export function Arrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function Mark({ className = "" }) {
  return <img className={`brand-mark ${className}`.trim()} src="/mark.png" alt="" width="112" height="132" />;
}

export function El({ as: Tag = "p", className = "", children, ...rest }) {
  return (
    <Tag lang="el" className={className} {...rest}>
      {children}
    </Tag>
  );
}

export function SystemRow({ title, kicker, text, points = [], src, label }) {
  return (
    <article className="system-row">
      <PhotoSlot label={label} src={src} />
      <div>
        <h2>{title}</h2>
        {kicker ? <El>{kicker}</El> : null}
        <El>{text}</El>
        {points.length ? (
          <div className="list">
            {points.map(([name, line]) => (
              <div key={name}>
                <strong>{name}</strong>
                <span lang="el">{line}</span>
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function PhotoSlot({ label, src, focus = "center", compact = false, caption = false }) {
  return (
    <figure className={`photo-frame focus-${focus}${compact ? " is-compact" : ""}`}>
      <img src={src} alt={label} />
      {caption ? <figcaption>{label}</figcaption> : null}
    </figure>
  );
}

export function Reveal({ children, className = "", delay = 0 }) {
  const ref = useRef(null);
  const [on, setOn] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setOn(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        setOn(true);
        observer.disconnect();
      },
      { threshold: 0.18 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal${on ? " is-in" : ""} ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

export function PageIntro({ kicker, title, lede, action }) {
  return (
    <header className="page-intro">
      <div className="wrap">
        {kicker ? <p className="kicker">{kicker}</p> : null}
        <h1>{title}</h1>
        {lede ? <El className="lede">{lede}</El> : null}
        {action || null}
      </div>
    </header>
  );
}

export function Cta({ title, text, to = "/contact", label = "Request a Quotation" }) {
  return (
    <section className="band cta-band">
      <div className="wrap cta-inner">
        <div>
          <h2>{title}</h2>
          {text ? <El>{text}</El> : null}
        </div>
        <Link className="btn btn-fill" to={to}>
          {label} <Arrow />
        </Link>
      </div>
    </section>
  );
}

export function TextLink({ to, children }) {
  return (
    <Link className="text-link" to={to}>
      {children} <Arrow />
    </Link>
  );
}
