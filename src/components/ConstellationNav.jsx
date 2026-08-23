import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { constellations } from "../data/constellations";

const COUNT = constellations.length;
const HALF = COUNT / 2;
const RAD = Math.PI / 180;

/* The wheel is one big circle whose centre sits far above the viewport, so only
   its lower arc is ever on screen. Both states use the same polar maths - the
   loop just lerps between these two sets of numbers by `expand`, which is what
   makes the collapse/expand read as the same mechanism moving rather than two
   different components swapping places.
     radius  - circle radius in px
     bottom  - where the lowest point of the arc sits (px, or a share of the
               viewport height once focused)
     spread  - degrees of arc between neighbouring constellations
     scale   - size multiplier applied to the centred figure */
const AMBIENT = { radius: 780, bottom: 152, spread: 29, scale: 0.35 };
const FOCUSED = { radius: 980, bottom: 0.6, spread: 20, scale: 1 };

const GUIDE_BASE = 980; /* the guide ring is drawn at FOCUSED.radius and scaled down */

/* hovering a side zone rotates on a slow, deliberate beat - a mechanism being
   turned, not a slider being flicked */
const HOVER_DWELL = 260;
const HOVER_REPEAT = 820;

/* a fixed scatter - authored once so the sky is identical on every render */
const STARS = [
  { x: 32.7, y: 13.3, r: 1, o: 0.3, d: 5.5, dl: 2.2 },
  { x: 6.7, y: 44.7, r: 1, o: 0.31, d: 5.0, dl: 1.4 },
  { x: 55.0, y: 5.2, r: 1, o: 0.87, d: 5.9, dl: 3.5 },
  { x: 7.1, y: 51.5, r: 1, o: 0.88, d: 3.4, dl: 5.2 },
  { x: 29.4, y: 12.7, r: 1, o: 0.62, d: 5.6, dl: 4.1 },
  { x: 11.1, y: 50.3, r: 1.2, o: 0.49, d: 5.6, dl: 0.4 },
  { x: 6.8, y: 18.1, r: 2.2, o: 0.53, d: 4.6, dl: 3.5 },
  { x: 45.4, y: 26.4, r: 1, o: 0.7, d: 4.2, dl: 3.4 },
  { x: 52.5, y: 77.0, r: 1.8, o: 0.44, d: 7.4, dl: 0.7 },
  { x: 42.0, y: 66.6, r: 1, o: 0.86, d: 5.0, dl: 5.8 },
  { x: 8.6, y: 49.1, r: 1.5, o: 0.47, d: 4.7, dl: 3.0 },
  { x: 79.1, y: 6.1, r: 1, o: 0.86, d: 5.2, dl: 4.0 },
  { x: 6.9, y: 61.7, r: 1.8, o: 0.43, d: 4.9, dl: 4.0 },
  { x: 3.2, y: 40.6, r: 1, o: 0.65, d: 5.3, dl: 1.3 },
  { x: 29.2, y: 65.0, r: 1.5, o: 0.5, d: 6.9, dl: 0.5 },
  { x: 45.0, y: 48.4, r: 1, o: 0.78, d: 6.9, dl: 1.7 },
  { x: 41.7, y: 31.6, r: 1.5, o: 0.87, d: 3.8, dl: 1.1 },
  { x: 23.7, y: 20.5, r: 1.8, o: 0.79, d: 4.0, dl: 1.7 },
  { x: 15.3, y: 47.0, r: 1.5, o: 0.87, d: 6.2, dl: 3.1 },
  { x: 61.5, y: 59.5, r: 1, o: 0.55, d: 6.9, dl: 5.7 },
  { x: 67.7, y: 49.2, r: 1.5, o: 0.51, d: 3.6, dl: 3.8 },
  { x: 7.1, y: 5.9, r: 1.2, o: 0.54, d: 3.7, dl: 3.6 },
  { x: 11.0, y: 49.9, r: 2.2, o: 0.32, d: 4.8, dl: 0.2 },
  { x: 86.7, y: 54.0, r: 1, o: 0.66, d: 7.3, dl: 3.6 },
  { x: 47.5, y: 10.2, r: 1.8, o: 0.9, d: 5.2, dl: 2.9 },
  { x: 9.4, y: 9.0, r: 1.5, o: 0.73, d: 5.3, dl: 4.2 },
  { x: 51.6, y: 18.1, r: 2.2, o: 0.49, d: 6.2, dl: 5.5 },
  { x: 75.3, y: 26.2, r: 1, o: 0.7, d: 4.3, dl: 2.2 },
  { x: 17.4, y: 67.9, r: 2.2, o: 0.6, d: 5.4, dl: 3.8 },
  { x: 61.1, y: 69.4, r: 1.2, o: 0.77, d: 6.7, dl: 4.4 },
  { x: 23.2, y: 45.6, r: 1.5, o: 0.73, d: 7.5, dl: 4.7 },
  { x: 47.3, y: 17.0, r: 1.5, o: 0.54, d: 7.2, dl: 5.9 },
  { x: 94.6, y: 32.1, r: 1.2, o: 0.32, d: 5.2, dl: 2.0 },
  { x: 48.3, y: 86.7, r: 1, o: 0.56, d: 6.0, dl: 4.8 },
];

const norm = (i) => ((i % COUNT) + COUNT) % COUNT;
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);

function Chart({ figure }) {
  return (
    <svg className="cnav__chart" viewBox="0 0 100 100" aria-hidden="true">
      <g className="cnav__lines">
        {figure.edges.map(([a, b]) => (
          <line
            key={`${a}-${b}`}
            x1={figure.points[a][0]}
            y1={figure.points[a][1]}
            x2={figure.points[b][0]}
            y2={figure.points[b][1]}
            pathLength="1"
          />
        ))}
      </g>
      <g className="cnav__stars">
        {figure.points.map(([x, y], i) => (
          <circle
            key={i}
            cx={x}
            cy={y}
            r={figure.hubs.includes(i) ? 2.4 : 1.5}
            style={{ "--tw": `${(i * 0.73) % 3.4}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

function ConstellationNav() {
  const navigate = useNavigate();

  const rootRef = useRef(null);
  const stageRef = useRef(null);
  const guideRef = useRef(null);
  const itemRefs = useRef([]);

  /* the animation loop writes straight to the DOM, so turning the wheel never
     re-renders React - only state changes (label, expanded) do */
  const rot = useRef(0);
  const rotTo = useRef(0);
  const expand = useRef(0);
  const expandTo = useRef(0);
  const push = useRef(0);
  const pushTo = useRef(0);
  const vh = useRef(800);
  const span = useRef(1);
  const size = useRef(1);
  const raf = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);

  const drag = useRef(null);
  const dragJustEnded = useRef(false);
  const hoverTimer = useRef(0);
  const flyTimer = useRef(0);
  const scrollLock = useRef(null);

  const [index, setIndex] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [flying, setFlying] = useState(false);
  const active = norm(index);

  const layout = useCallback(() => {
    const t = expand.current;
    const radius = lerp(AMBIENT.radius, FOCUSED.radius, t) * span.current;
    const bottom = lerp(AMBIENT.bottom * size.current, FOCUSED.bottom * vh.current, t);
    const spread = lerp(AMBIENT.spread, FOCUSED.spread, t);
    const sizeScale = lerp(AMBIENT.scale, FOCUSED.scale, t) * size.current;
    const cy = bottom - radius; /* circle centre, well above the top of the screen */
    const front = norm(Math.round(rotTo.current));

    if (guideRef.current) {
      /* spinning the etched ring with the wheel is most of what sells this as a
         mechanism rather than a row of images */
      guideRef.current.style.transform = `translateY(${cy.toFixed(1)}px) scale(${(
        radius / GUIDE_BASE
      ).toFixed(4)}) rotate(${(rot.current * spread).toFixed(2)}deg)`;
    }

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
      const y = cy + Math.cos(phi) * radius + (isFront ? push.current * 14 : 0);

      const near = 1 / (1 + a * 0.75);
      const scale = sizeScale * near * (isFront ? 1 + push.current * 0.08 : 1);
      /* fade to nothing before the wrap point so the seam - where an item jumps
         from one end of the arc to the other - is never visible */
      const seam = clamp01((HALF - a) / 0.6);
      const vis = seam / (1 + a * a * lerp(1.35, 1.05, t));
      const focus = clamp01(1 - a / 0.85);

      el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) rotate(${(
        off * spread * 0.8
      ).toFixed(2)}deg) scale(${scale.toFixed(4)})`;
      el.style.opacity = vis.toFixed(3);
      el.style.zIndex = String(Math.round(100 - a * 20));
      const blur = a * 0.85;
      el.style.filter = blur < 0.2 ? "none" : `blur(${blur.toFixed(2)}px)`;
      el.style.setProperty("--rot", `${(off * spread * 0.8).toFixed(2)}deg`);
      el.style.setProperty("--f", focus.toFixed(3));
      el.style.setProperty("--h", isFront ? push.current.toFixed(3) : "0");
      /* neighbours are reached through the side zones, so only the centred
         figure takes pointer events - everything else stays transparent to the
         homepage underneath */
      el.style.pointerEvents = a < 0.45 ? "auto" : "none";
      el.style.setProperty("--lo", clamp01(focus * 0.95 + t * vis * 0.55).toFixed(3));
      el.style.setProperty("--sub", (focus * t).toFixed(3));
    }
  }, []);

  const frame = useCallback(
    (now) => {
      const snap = reduced.current;
      const prev = last.current || now;
      last.current = now;
      /* smoothing is per-16.7ms rather than per-frame so a 120Hz display does
         not turn the wheel twice as fast as a 60Hz one */
      const steps = Math.min((now - prev) / 16.67, 4) || 1;
      const ease = (base) => (snap ? 1 : 1 - (1 - base) ** steps);
      const kr = ease(0.115);
      const ke = ease(0.09);

      rot.current += (rotTo.current - rot.current) * kr;
      push.current += (pushTo.current - push.current) * kr;
      expand.current += (expandTo.current - expand.current) * ke;

      const settled =
        Math.abs(rotTo.current - rot.current) < 0.0004 &&
        Math.abs(pushTo.current - push.current) < 0.002 &&
        Math.abs(expandTo.current - expand.current) < 0.002;

      if (settled) {
        last.current = 0;
        rot.current = rotTo.current;
        push.current = pushTo.current;
        expand.current = expandTo.current;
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
      const w = window.innerWidth;
      vh.current = window.innerHeight;
      /* span tracks width almost linearly, which keeps the neighbours at a
         near-constant share of the viewport - that is what lets the hover zones
         be positioned in percentages */
      span.current = Math.max(0.32, Math.min(w / 1450, 1));
      /* size floors higher so the centred figure stays a usable tap target */
      size.current = Math.max(0.62, Math.min(w / 1280, 1));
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

  useEffect(
    () => () => {
      /* zero the handles rather than only cancelling them - StrictMode remounts
         this component, and a leftover handle makes kick() believe a frame is
         already queued, which kills the loop for good */
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
      clearTimeout(hoverTimer.current);
      clearTimeout(flyTimer.current);
      hoverTimer.current = 0;
      flyTimer.current = 0;
    },
    []
  );

  const step = useCallback((dir) => setIndex((i) => i + dir), []);

  const stopHover = useCallback(() => {
    clearTimeout(hoverTimer.current);
    hoverTimer.current = 0;
  }, []);

  /* dwell before the first turn, then keep turning on a slow beat while the
     pointer stays in the zone */
  const startHover = useCallback(
    (dir) => {
      stopHover();
      const tick = (delay) => {
        hoverTimer.current = window.setTimeout(() => {
          step(dir);
          tick(HOVER_REPEAT);
        }, delay);
      };
      tick(HOVER_DWELL);
    },
    [step, stopHover]
  );

  const setExpandedState = useCallback(
    (next) => {
      setExpanded(next);
      expandTo.current = next ? 1 : 0;
      pushTo.current = 0;
      stopHover();
      kick();
    },
    [kick, stopHover]
  );

  const collapse = useCallback(() => setExpandedState(false), [setExpandedState]);

  /* lock the page behind the focused view, compensating for the scrollbar so
     the homepage does not shift sideways as it is covered */
  useEffect(() => {
    if (!expanded) return undefined;
    const { body } = document;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    scrollLock.current = { overflow: body.style.overflow, padding: body.style.paddingRight };
    body.style.overflow = "hidden";
    if (gap > 0) body.style.paddingRight = `${gap}px`;
    return () => {
      body.style.overflow = scrollLock.current?.overflow ?? "";
      body.style.paddingRight = scrollLock.current?.padding ?? "";
    };
  }, [expanded]);

  useEffect(() => {
    if (!expanded) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        collapse();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [expanded, collapse]);

  /* arrow keys turn the wheel whenever the band is actually on screen */
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    let live = false;
    const onKey = (event) => {
      if ((!live && !expanded) || event.metaKey || event.ctrlKey || event.altKey) return;
      const el = event.target;
      if (el instanceof HTMLElement && (el.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName))) return;
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    };
    const io = new IntersectionObserver(([entry]) => {
      live = entry.isIntersecting;
    }, { threshold: 0.3 });
    io.observe(root);
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, [step, expanded]);

  const enter = useCallback(
    (i) => {
      const target = constellations[i].to;
      if (reduced.current) {
        navigate(target);
        return;
      }
      setFlying(true);
      flyTimer.current = window.setTimeout(() => navigate(target), 460);
    },
    [navigate]
  );

  const goTo = useCallback(
    (i) => {
      let delta = norm(i - norm(index));
      if (delta > HALF) delta -= COUNT;
      setIndex((current) => current + delta);
    },
    [index]
  );

  const onCentreClick = () => {
    if (dragJustEnded.current) return;
    /* first click lifts the wheel into the focused view, second one flies into
       the section it is showing */
    if (!expanded) {
      window.scrollTo({ top: 0 });
      setExpandedState(true);
      return;
    }
    enter(active);
  };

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
      stopHover();
      /* capture is claimed here rather than on press: capturing on press
         redirects the following click to the stage, so the centred figure would
         never receive it */
      stageRef.current?.setPointerCapture(event.pointerId);
    }
    const perStep = expandTo.current ? 260 : 190;
    rotTo.current = d.rot - dx / perStep;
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

  const current = constellations[active];

  return (
    <div
      ref={rootRef}
      className={`cnav${expanded ? " is-expanded" : ""}${flying ? " is-flying" : ""}`}
    >
      <div
        className="cnav__scrim"
        onClick={collapse}
        role="presentation"
        aria-hidden={!expanded}
      />

      <div
        className="cnav__stage"
        ref={stageRef}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
      >
        <div className="cnav__sky" aria-hidden="true">
          <span className="cnav__dust" />
          {STARS.map((s, i) => (
            <i
              key={i}
              style={{
                left: `${s.x}%`,
                top: `${s.y}%`,
                "--s": `${s.r}px`,
                "--o": s.o,
                "--d": `${s.d}s`,
                "--dl": `${s.dl}s`,
              }}
            />
          ))}
        </div>

        <div className="cnav__orbit" aria-hidden="true">
          <div className="cnav__guide" ref={guideRef}>
            <i className="cnav__ring" />
            <i className="cnav__etch" />
          </div>
        </div>

        <div className="cnav__wheel">
          {constellations.map((figure, i) => (
            <div
              key={figure.id}
              ref={(el) => {
                itemRefs.current[i] = el;
              }}
              className="cnav__item"
            >
              <button
                type="button"
                className="cnav__card"
                onClick={onCentreClick}
                onPointerEnter={() => {
                  pushTo.current = 1;
                  kick();
                }}
                onPointerLeave={() => {
                  pushTo.current = 0;
                  kick();
                }}
                onFocus={(event) => {
                  if (i !== active && event.target.matches(":focus-visible")) goTo(i);
                }}
                tabIndex={i === active ? 0 : -1}
                aria-label={
                  expanded ? `Open ${figure.label}` : `${figure.label} - open the sky chart`
                }
              >
                <span className="cnav__halo" aria-hidden="true" />
                <Chart figure={figure} />
                <span className="cnav__label">{figure.label}</span>
                <span className="cnav__sub">{figure.note}</span>
              </button>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="cnav__zone cnav__zone--prev"
          onPointerEnter={() => startHover(-1)}
          onPointerLeave={stopHover}
          onClick={() => step(-1)}
          aria-label="Turn the sky chart back"
        />
        <button
          type="button"
          className="cnav__zone cnav__zone--next"
          onPointerEnter={() => startHover(1)}
          onPointerLeave={stopHover}
          onClick={() => step(1)}
          aria-label="Turn the sky chart forward"
        />
      </div>

      <div className="cnav__hud">
        <div className="cnav__dots">
          {constellations.map((figure, i) => (
            <button
              type="button"
              key={figure.id}
              className={`cnav__dot${i === active ? " is-on" : ""}`}
              onClick={() => goTo(i)}
              tabIndex={expanded ? 0 : -1}
              aria-label={figure.label}
              aria-current={i === active ? "true" : undefined}
            />
          ))}
        </div>
        <p className="cnav__hint">
          <kbd>&larr;</kbd> <kbd>&rarr;</kbd> to turn &middot; click to enter{" "}
          {current.label} &middot; <kbd>Esc</kbd> to close
        </p>
      </div>

      <div className="cnav__veil" aria-hidden="true" />
    </div>
  );
}

export default ConstellationNav;
