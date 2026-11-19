import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "./BrandMark";

export function Reveal({ className = "", children, delay = 0, as: Tag = "div", id }) {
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
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag id={id} ref={ref} className={`reveal ${on ? "is-in" : ""} ${className}`.trim()} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </Tag>
  );
}

export function PageHero({ eyebrow, title, lede }) {
  return (
    <header className="page-hero">
      <div className="wrap">
        <Reveal>
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h1>{title}</h1>
          {lede ? <p className="lede">{lede}</p> : null}
        </Reveal>
      </div>
    </header>
  );
}

export function SectionHead({ index, eyebrow, title, lede, action }) {
  return (
    <div className="section-head wrap">
      <Reveal>
        <div className="section-head-copy">
          {index ? <span className="index">{index}</span> : null}
          {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
          <h2>{title}</h2>
          {lede ? <p className="lede">{lede}</p> : null}
        </div>
      </Reveal>
      {action ? <Reveal delay={80}>{action}</Reveal> : null}
    </div>
  );
}

function Stat({ value, suffix, label }) {
  const ref = useRef(null);
  const [text, setText] = useState(String(value ?? ""));

  useEffect(() => {
    const numeric = Number(String(value ?? "").replace(/,/g, ""));
    if (!Number.isFinite(numeric)) {
      setText(String(value ?? ""));
      return undefined;
    }

    let frame = 0;
    let started = false;
    const finish = () => setText(numeric.toLocaleString("en-GB"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || started) return;
        started = true;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min(1, (now - start) / 1100);
          const eased = 1 - (1 - progress) ** 3;
          setText(Math.round(numeric * eased).toLocaleString("en-GB"));
          if (progress < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
        observer.disconnect();
      },
      { threshold: 0.4 }
    );

    if (ref.current) observer.observe(ref.current);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [value]);

  return (
    <article ref={ref}>
      <strong>
        {text}
        {suffix ? <sup>{suffix}</sup> : null}
      </strong>
      <span>{label}</span>
    </article>
  );
}

export function Stats({ items }) {
  if (!items?.length) return null;
  return (
    <section className="stats" aria-label="Practice figures">
      <div className="wrap stats-grid">
        {items.map(([value, suffix, label]) => (
          <Stat key={label} value={value} suffix={suffix} label={label} />
        ))}
      </div>
    </section>
  );
}

export function Marquee({ items, label }) {
  if (!items?.length) return null;
  const loop = [...items, ...items];
  return (
    <section className="marquee" aria-label={label}>
      <p className="sr-only">{items.map((item) => item.name).join(", ")}</p>
      <div className="marquee-track" aria-hidden="true">
        {loop.map((item, index) => (
          <span key={`${item.id}-${index}`}>
            {item.name}
            <i />
          </span>
        ))}
      </div>
    </section>
  );
}

export function Principles({ settings }) {
  const items = [
    ["01", settings.installTitle, settings.installText],
    ["02", settings.energyTitle, settings.energyText],
    ["03", settings.serviceTitle, settings.serviceText],
  ].filter(([, title]) => title);

  if (!items.length) return null;

  return (
    <section className="principles">
      <div className="wrap principles-grid">
        {items.map(([index, title, text], itemIndex) => (
          <Reveal key={index} delay={itemIndex * 70} className="principle">
            <span>{index}</span>
            <h3>{title}</h3>
            <p>{text}</p>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

export function CtaBand({ title, text, to = "/contact", label = "Request a visit", secondary }) {
  return (
    <section className="cta-band">
      <div className="wrap cta-inner">
        <Reveal>
          <h2>{title}</h2>
          {text ? <p>{text}</p> : null}
          <div className="hero-actions">
            <Link className="btn btn-fill" to={to}>
              {label} <Arrow />
            </Link>
            {secondary}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
