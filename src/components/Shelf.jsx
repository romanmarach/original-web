import { useCallback, useEffect, useRef, useState } from "react";

/* px per millisecond while an edge is hovered */
const GLIDE = 0.85;

function Shelf({ spines, label, hint }) {
  const scroller = useRef(null);
  const direction = useRef(0);
  const frame = useRef(0);
  const lastTick = useRef(0);
  const [edges, setEdges] = useState({ left: false, right: false });
  const [active, setActive] = useState(null);

  /* Runs every animation frame during a glide, so it must not hand React a
     new object each time - that re-renders all 53 spines at 60fps and locks
     the tab. Returning the previous state makes React bail out. */
  const measure = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const left = el.scrollLeft > 2;
    const right = el.scrollLeft < max - 2;
    setEdges((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  }, []);

  /* re-measure when the shelf resizes, and reset when the list swaps */
  useEffect(() => {
    const el = scroller.current;
    if (!el) return undefined;
    el.scrollLeft = 0;
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [measure, spines]);

  const step = useCallback(
    (time) => {
      const el = scroller.current;
      if (!el || !direction.current) {
        frame.current = 0;
        return;
      }
      /* clamp dt so a backgrounded tab does not jump the shelf on return */
      const dt = lastTick.current ? Math.min(time - lastTick.current, 50) : 16;
      lastTick.current = time;
      el.scrollLeft += direction.current * GLIDE * dt;
      measure();
      frame.current = requestAnimationFrame(step);
    },
    [measure],
  );

  const stop = useCallback(() => {
    direction.current = 0;
    lastTick.current = 0;
    if (frame.current) {
      cancelAnimationFrame(frame.current);
      frame.current = 0;
    }
  }, []);

  const start = useCallback(
    (d) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      direction.current = d;
      lastTick.current = 0;
      if (!frame.current) frame.current = requestAnimationFrame(step);
    },
    [step],
  );

  useEffect(() => stop, [stop]);

  /* click and Enter jump a screenful - the path for keyboard and touch */
  const page = (d) => {
    const el = scroller.current;
    if (!el) return;
    el.scrollBy({ left: d * el.clientWidth * 0.8, behavior: "smooth" });
  };

  return (
    <div className="shelf-frame">
      <div className="shelf-wrap" ref={scroller} onScroll={measure}>
        {/* delegated so hovering does not hang 53 closures off the tree */}
        <ul
          className="shelf"
          aria-label={label}
          onMouseOver={(event) => {
            const li = event.target.closest(".spine");
            if (li) setActive(spines[Number(li.dataset.i)] ?? null);
          }}
          onMouseLeave={() => setActive(null)}
        >
          {spines.map((book, index) => (
            <li
              className="spine"
              key={`${book.title}-${index}`}
              data-i={index}
              style={book.style}
            >
              <b>{book.title}</b>
              {/* the readout is visual only, so carry the author for screen readers */}
              {book.author ? <span className="sr-only">{book.author}</span> : null}
            </li>
          ))}
        </ul>
      </div>

      {[-1, 1].map((d) => (
        <button
          key={d}
          type="button"
          className={`shelf-edge shelf-edge--${d < 0 ? "left" : "right"}`}
          disabled={!(d < 0 ? edges.left : edges.right)}
          aria-label={d < 0 ? "Scroll shelf left" : "Scroll shelf right"}
          onMouseEnter={() => start(d)}
          onMouseLeave={stop}
          onBlur={stop}
          onClick={() => page(d)}
        >
          <svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true">
            <path
              d={d < 0 ? "M15 4 L7 12 L15 20" : "M9 4 L17 12 L9 20"}
              fill="none"
              stroke="currentColor"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      ))}

      <p className="shelf-hint">
        {active ? (
          <>
            <span className="shelf-hint__title">{active.title}</span>
            {active.author ? <span className="shelf-hint__author">{active.author}</span> : null}
          </>
        ) : (
          hint
        )}
      </p>
    </div>
  );
}

export default Shelf;

