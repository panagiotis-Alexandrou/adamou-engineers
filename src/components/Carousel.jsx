import { useEffect, useRef, useState } from "react";
import { pad } from "../utils/content";

export default function Carousel({ items, label, renderItem, className = "" }) {
  const scroller = useRef(null);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const node = scroller.current;
    if (!node) return undefined;

    let dragging = false;
    let startX = 0;
    let startLeft = 0;

    const onScroll = () => {
      const max = node.scrollWidth - node.clientWidth;
      if (max <= 0) {
        setIndex(0);
        return;
      }
      const next = Math.round((node.scrollLeft / max) * (items.length - 1));
      setIndex(next);
    };

    const onDown = (event) => {
      if (event.button !== undefined && event.button !== 0) return;
      dragging = true;
      startX = event.clientX;
      startLeft = node.scrollLeft;
      node.classList.add("is-dragging");
      node.style.scrollSnapType = "none";
    };

    const onMove = (event) => {
      if (!dragging) return;
      node.scrollLeft = startLeft - (event.clientX - startX);
    };

    const onUp = () => {
      if (!dragging) return;
      dragging = false;
      node.classList.remove("is-dragging");
      node.style.scrollSnapType = "";
    };

    node.addEventListener("scroll", onScroll, { passive: true });
    node.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    onScroll();

    return () => {
      node.removeEventListener("scroll", onScroll);
      node.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
    };
  }, [items.length]);

  const move = (direction) => {
    const node = scroller.current;
    if (!node) return;
    const slide = node.querySelector(".carousel-slide");
    const amount = (slide?.getBoundingClientRect().width || node.clientWidth * 0.86) + 20;
    node.scrollBy({ left: amount * direction, behavior: "smooth" });
  };

  if (!items?.length) return null;

  return (
    <section className={`carousel ${className}`.trim()} aria-roledescription="carousel" aria-label={label}>
      <div className="carousel-bar wrap">
        <span>
          {pad(index + 1)} <em>/ {pad(items.length)}</em>
        </span>
        <div>
          <button type="button" onClick={() => move(-1)} aria-label="Previous slide">
            <span aria-hidden="true">←</span>
          </button>
          <button type="button" onClick={() => move(1)} aria-label="Next slide">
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
