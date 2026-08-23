import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { skillConstellations as FIGURES } from "../data/skillConstellations";
import NebulaBackdrop from "./NebulaBackdrop";

const COUNT = FIGURES.length;
const HALF = COUNT / 2;
const RAD = Math.PI / 180;

/* One very large circle whose lowest point sits at the middle of the stage, so
   the five figures ride a wide, shallow arc rather than a flat row - the curve
   is what stops it reading as a slider. Radius is deliberately huge and the
   spread tiny; together they give a long sweep with only a gentle rise. */
const RADIUS = 2400;
const SPREAD = 6.8; /* degrees of arc between neighbours */
const ZOOM_MIN = 0.82;
const ZOOM_MAX = 1.65;

/* Backend is the one worth landing on */
const START = Math.max(0, FIGURES.findIndex((f) => f.id === "backend"));

const norm = (i) => ((i % COUNT) + COUNT) % COUNT;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);

function Figure({ figure, open }) {
  return (
    <>
      <svg className="tc__chart" viewBox="0 0 100 100" aria-hidden="true">
        <g className="tc__lines">
          {figure.edges.map(([a, b]) => (
            <line
              key={`${a}-${b}`}
              x1={figure.points[a][0]}
              y1={figure.points[a][1]}
              x2={figure.points[b][0]}
              y2={figure.points[b][1]}
            />
          ))}
        </g>
        <g className="tc__stars">
          {figure.points.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={figure.hubs.includes(i) ? 2.6 : 1.6}
              className={figure.hubs.includes(i) ? "is-hub" : undefined}
              style={{ "--tw": `${(i * 0.61) % 3.1}s` }}
            />
          ))}
        </g>
      </svg>

      {/* one label per star, pushed radially outward from the figure's centre so
          the text clears its own lines */}
      <div className="tc__nodes" aria-hidden={!open}>
        {figure.points.map(([x, y], i) => {
          const dx = x - 50;
          const dy = y - 50;
          const len = Math.hypot(dx, dy) || 1;
          const lx = x + (dx / len) * 11;
          const ly = y + (dy / len) * 11;
          return (
            <span
              key={i}
              className={`tc__node${lx < 50 ? " is-left" : ""}`}
              style={{ left: `${lx}%`, top: `${ly}%`, "--nd": `${i * 0.05}s` }}
            >
              {figure.skills[i]}
            </span>
          );
        })}
      </div>
    </>
  );
}

function TechnicalConstellation() {
  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const itemRefs = useRef([]);

  /* the loop writes straight to the DOM; React only re-renders on a category
     change or when the detail view opens */
  const rot = useRef(START);
  const rotTo = useRef(START);
  const zoom = useRef(1);
  const zoomTo = useRef(1);
  const reveal = useRef(0);
  const revealTo = useRef(0);
  const span = useRef(1);
  const raf = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);

  const drag = useRef(null);
  const dragJustEnded = useRef(false);

  const [index, setIndex] = useState(START);
  const [open, setOpen] = useState(false);
  const active = norm(index);

  const layout = useCallback(() => {
    const z = zoom.current;
    const r = reveal.current;
    const radius = RADIUS * span.current * z;
    const spread = SPREAD;
    const front = norm(Math.round(rotTo.current));

    for (let i = 0; i < COUNT; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;

      let off = i - rot.current;
      off = ((off % COUNT) + COUNT) % COUNT;
      if (off > HALF) off -= COUNT;

      const phi = off * spread * RAD;
      const a = Math.abs(off);
      const isFront = i === front;

      const x = Math.sin(phi) * radius;
      /* measured from the arc's lowest point, so the sides ride up gently */
      const y = -radius * (1 - Math.cos(phi));

      const near = 1 / (1 + a * 0.7);
      /* opening the detail view pushes the active figure forward and everything
         else out of the way */
      const scale = span.current * z * near * (isFront ? 1 + r * 0.3 : 1 - r * 0.25);

      /* fade out only in the last stretch before the wrap point, so all five
         stay fully present across the arc */
      const seam = clamp01((HALF - a) / 0.35);
      const vis = (seam / (1 + a * a * 0.45)) * (isFront ? 1 : 1 - r * 0.92);
      const focus = clamp01(1 - a / 0.8);

      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${scale.toFixed(4)})`;
      el.style.opacity = vis.toFixed(3);
      el.style.zIndex = String(Math.round(100 - a * 20));
      const blur = a * 0.9 * (1 - r * 0.5);
      el.style.filter = blur < 0.2 ? "none" : `blur(${blur.toFixed(2)}px)`;
      el.style.pointerEvents = vis > 0.06 ? "auto" : "none";

      el.style.setProperty("--f", focus.toFixed(3));
      el.style.setProperty("--r", isFront ? r.toFixed(3) : "0");
      /* labels must not shrink as hard as the figures do, or the far ones stop
         being readable - and star labels stay a fixed size at any zoom */
      el.style.setProperty("--lb", ((1 + a * 0.7) / (1 + a * 0.24)).toFixed(3));
      el.style.setProperty("--inv", (1 / scale).toFixed(4));
    }
  }, []);

  const frame = useCallback(
    (now) => {
      const snap = reduced.current;
      const prev = last.current || now;
      last.current = now;
      const steps = Math.min((now - prev) / 16.67, 4) || 1;
      const ease = (base) => (snap ? 1 : 1 - (1 - base) ** steps);
      const k = ease(0.11);

      rot.current += (rotTo.current - rot.current) * k;
      zoom.current += (zoomTo.current - zoom.current) * k;
      reveal.current += (revealTo.current - reveal.current) * ease(0.13);

      const settled =
        Math.abs(rotTo.current - rot.current) < 0.0004 &&
        Math.abs(zoomTo.current - zoom.current) < 0.0008 &&
        Math.abs(revealTo.current - reveal.current) < 0.002;

      if (settled) {
        last.current = 0;
        rot.current = rotTo.current;
        zoom.current = zoomTo.current;
        reveal.current = revealTo.current;
        layout();
        raf.current = 0;
        return;
      }
      layout();
      raf.current = requestAnimationFrame(frame);
    },
    [layout]
  );

  const kick = useCallback(() => {
    if (!raf.current) {
      last.current = 0;
      raf.current = requestAnimationFrame(frame);
    }
  }, [frame]);

  useLayoutEffect(() => {
    const measure = () => {
      span.current = clamp(window.innerWidth / 1440, 0.42, 1.05);
    };
    measure();
    layout();
    const onResize = () => {
      measure();
      layout();
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [layout]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      reduced.current = mq.matches;
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    rotTo.current = index;
    kick();
  }, [index, kick]);

  useEffect(() => {
    revealTo.current = open ? 1 : 0;
    if (open) zoomTo.current = clamp(zoomTo.current, 1, ZOOM_MAX);
    kick();
  }, [open, kick]);

  useEffect(
    () => () => {
      /* zero the handle, do not only cancel it - StrictMode remounts this, and
         a leftover handle makes kick() think a frame is already queued */
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
    },
    []
  );

  /* Wheel zooms, but only while the zoom has somewhere left to go. At either
     limit the event is left alone and the page scrolls normally, so the section
     never traps the reader. */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onWheel = (event) => {
      if (Math.abs(event.deltaX) > Math.abs(event.deltaY)) return;
      const next = clamp(zoomTo.current - event.deltaY * 0.0012, ZOOM_MIN, ZOOM_MAX);
      if (next === zoomTo.current) return; /* at a limit - let the page scroll */
      event.preventDefault();
      zoomTo.current = next;
      kick();
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, [kick]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let live = false;
    const onKey = (event) => {
      if (!live || event.metaKey || event.ctrlKey || event.altKey) return;
      const el = event.target;
      if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        setIndex((i) => i - 1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setIndex((i) => i + 1);
      } else if (event.key === "Escape" && open) {
        event.preventDefault();
        setOpen(false);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      live = entry.isIntersecting;
      /* scrolling past the section nudges the zoom on the way through - do not
         leave it parked at a limit for the next visit */
      if (!live && zoomTo.current !== 1) {
        zoomTo.current = 1;
        kick();
      }
    }, { threshold: 0.35 });
    io.observe(root);
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [open, kick]);

  const goTo = useCallback(
    (i) => {
      let delta = norm(i - norm(index));
      if (delta > HALF) delta -= COUNT;
      setIndex((current) => current + delta);
    },
    [index]
  );

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    drag.current = { id: event.pointerId, x: event.clientX, rot: rotTo.current, moved: false };
  };

  const onPointerMove = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    if (!d.moved) {
      if (Math.abs(dx) <= 4) return;
      d.moved = true;
      /* capture is claimed here, not on press: capturing on press redirects the
         following click to the stage and the figures never receive it */
      stageRef.current?.setPointerCapture(event.pointerId);
    }
    rotTo.current = d.rot - dx / (260 * span.current);
    kick();
  };

  const endDrag = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    const landed = Math.round(rotTo.current);
    rotTo.current = landed;
    setIndex(landed);
    kick();
    dragJustEnded.current = true;
    window.setTimeout(() => {
      dragJustEnded.current = false;
    }, 60);
  };

  const onFigureClick = (i) => {
    if (dragJustEnded.current) return;
    if (i !== active) {
      goTo(i);
      return;
    }
    setOpen((v) => !v);
  };

  const current = FIGURES[active];

  return (
    <section
      ref={rootRef}
      className={`tc${open ? " is-open" : ""}`}
      aria-label="Technical constellation"
    >
      <NebulaBackdrop />
      <div className="tc__vignette" aria-hidden="true" />

      <header className="tc__head">
        <span className="tc__pill">About</span>
        <h2>Technical Constellation</h2>
        <p>Explore the systems behind my work</p>
      </header>

      <div
        className="tc__stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="tc__orbits" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>

        <div className="tc__wheel">
          {FIGURES.map((figure, i) => (
            <div
              key={figure.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className={`tc__item${i === active ? " is-active" : ""}`}
            >
              <button
                type="button"
                className="tc__fig"
                onClick={() => onFigureClick(i)}
                aria-label={
                  i === active
                    ? `${open ? "Collapse" : "Expand"} ${figure.name} skills`
                    : `Show ${figure.name}`
                }
                aria-expanded={i === active ? open : undefined}
              >
                <span className="tc__halo" aria-hidden="true" />
                <Figure figure={figure} open={open && i === active} />
              </button>

              <div className="tc__cap">
                <p className="tc__kicker">{figure.kicker}</p>
                <p className="tc__name">{figure.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="tc__detail">
        <p className="tc__blurb">{current.blurb}</p>
        <button type="button" className="tc__explore" onClick={() => setOpen((v) => !v)}>
          {open ? "Collapse" : "Explore"} <span aria-hidden="true">{open ? "✕" : "→"}</span>
        </button>
      </div>

      <div className="tc__foot">
        <div className="tc__dots">
          {FIGURES.map((figure, i) => (
            <button
              type="button"
              key={figure.id}
              className={`tc__dot${i === active ? " is-on" : ""}`}
              onClick={() => goTo(i)}
              aria-label={figure.name}
              aria-current={i === active ? "true" : undefined}
            />
          ))}
        </div>
        <p className="tc__hint">
          <svg viewBox="0 0 12 18" aria-hidden="true">
            <rect x="0.6" y="0.6" width="10.8" height="16.8" rx="5.4" />
            <line x1="6" y1="4.4" x2="6" y2="7.4" />
          </svg>
          Drag to explore &middot; Scroll to zoom
        </p>
      </div>
    </section>
  );
}

export default TechnicalConstellation;
