import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useSiteContent } from "../hooks/useSiteContent";
import { Arrow } from "./ui";

const WAIT = 5600;

export default function HeroCarousel() {
  const { heroSlides } = useSiteContent();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = (next) => setIndex((current) => (current + next + count) % count);

  useEffect(() => {
    if (paused) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const timer = window.setInterval(() => go(1), WAIT);
    return () => window.clearInterval(timer);
  }, [paused, index, count]);

  const onPointerUp = (event) => {
    const start = Number(event.currentTarget.dataset.x || 0);
    const startY = Number(event.currentTarget.dataset.y || 0);
    const dx = event.clientX - start;
    const dy = event.clientY - startY;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy)) return;
    go(dx < 0 ? 1 : -1);
  };

  return (
    <section
      className="hero-carousel"
      aria-roledescription="carousel"
      aria-label="Highlights"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onPointerDown={(event) => {
        event.currentTarget.dataset.x = String(event.clientX);
        event.currentTarget.dataset.y = String(event.clientY);
      }}
      onPointerUp={onPointerUp}
    >
      <div className="hero-track" style={{ transform: `translateX(-${index * 100}%)` }}>
        {heroSlides.map((slide, slideIndex) => (
          <article
            key={slide.title}
            className="hero-slide"
            aria-hidden={slideIndex !== index}
            style={{ backgroundImage: `url(${slide.image})` }}
          >
            <div className="hero-scrim">
              <div className="wrap slide-copy">
                <p className="kicker">{slide.kicker}</p>
                <h1>{slide.title}</h1>
                <p className="subhead">{slide.sub}</p>
                <p className="lede" lang="el">
                  {slide.text}
                </p>
                <div className="hero-actions">
                  <Link className="btn btn-fill" to={slide.to} tabIndex={slideIndex === index ? 0 : -1}>
                    {slide.cta} <Arrow />
                  </Link>
                  <Link className="btn btn-line" to="/projects" tabIndex={slideIndex === index ? 0 : -1}>
                    Our Projects
                  </Link>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
      <button type="button" className="hero-arrow prev" aria-label="Previous slide" onClick={() => go(-1)}>
        <Arrow />
      </button>
      <button type="button" className="hero-arrow next" aria-label="Next slide" onClick={() => go(1)}>
        <Arrow />
      </button>
      <div className="hero-dots" role="tablist" aria-label="Slides">
        {heroSlides.map((slide, slideIndex) => (
          <button
            key={slide.title}
            type="button"
            role="tab"
            aria-selected={slideIndex === index}
            aria-label={slide.kicker}
            onClick={() => setIndex(slideIndex)}
          />
        ))}
      </div>
    </section>
  );
}
