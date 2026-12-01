import { useEffect, useRef, useState } from "react";
import { pad } from "../utils/content";

function nearestIndex(node) {
  const slides = [...node.children];
  if (!slides.length) return 0;
  const padLeft = Number.parseFloat(getComputedStyle(node).scrollPaddingLeft) || 0;
  const target = node.getBoundingClientRect().left + padLeft;
  let nearest = 0;
  let best = Infinity;
  slides.forEach((slide, index) => {
    const delta = Math.abs(slide.getBoundingClientRect().left - target);
    if (delta < best) {
      best = delta;
      nearest = index;
    }
  });
  return nearest;
}

export default function Carousel({ items, label, renderItem, className = "" }) {
  const scroller = useRef(null);
  const indexRef = useRef(0);
  const gliding = useRef(false);
  const glideToken = useRef(0);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return undefined;

    let frame = 0;
    const sync = () => {
      if (gliding.current) return;
      const next = nearestIndex(node);
      indexRef.current = next;
      setIndex((current) => (current === next ? current : next));
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };

    node.addEventListener("scroll", onScroll, { passive: true });
    sync();
    return () => {
      cancelAnimationFrame(frame);
      node.removeEventListener("scroll", onScroll);
    };
  }, [items.length]);

  const move = (direction) => {
    const node = scroller.current;
    if (!node) return;
    const slides = [...node.children];
    const next = Math.min(slides.length - 1, Math.max(0, indexRef.current + direction));
    if (next === indexRef.current) return;
    indexRef.current = next;
    setIndex(next);
    const padLeft = Number.parseFloat(getComputedStyle(node).scrollPaddingLeft) || 0;
    const left = slides[next].getBoundingClientRect().left - node.getBoundingClientRect().left + node.scrollLeft - padLeft;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const token = glideToken.current + 1;
    glideToken.current = token;
    gliding.current = true;
    const finish = () => {
      if (glideToken.current !== token) return;
      gliding.current = false;
      const landed = nearestIndex(node);
      indexRef.current = landed;
      setIndex(landed);
    };
    node.addEventListener("scrollend", finish, { once: true });
    window.setTimeout(finish, 800);
    node.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  };

  if (!items?.length) return null;

  return (
    <section className={`carousel ${className}`.trim()} aria-roledescription="carousel" aria-label={label}>
      <div className="carousel-bar wrap">
        <span>
          {pad(index + 1)} <em>/ {pad(items.length)}</em>
        </span>
        <div>
          <button type="button" onClick={() => move(-1)} disabled={index === 0} aria-label="Προηγούμενο">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => move(1)} disabled={index === items.length - 1} aria-label="Επόμενο">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <div className="carousel-track" ref={scroller} tabIndex={0}>
        {items.map((item, itemIndex) => (
          <div className="carousel-slide" key={item.id || itemIndex}>
            {renderItem(item, itemIndex)}
          </div>
        ))}
      </div>
    </section>
  );
}
