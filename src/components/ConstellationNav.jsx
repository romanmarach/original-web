import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { constellations } from "../data/constellations";

const TAU = Math.PI * 2;
const COUNT = constellations.length;
const STEP = TAU / COUNT;
/* px the active figure travels toward the camera on hover - the perspective
   on .cnav__stage turns this into the size bump, so it stays small */
const HOVER_PUSH = 72;
/* horizontal drag distance that equals one full turn of the ring */
const DRAG_PER_STEP = 240;
const WHEEL_THRESHOLD = 70;

const norm = (i) => ((i % COUNT) + COUNT) % COUNT;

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

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const ringRef = useRef(null);
  const itemRefs = useRef([]);

  /* everything the animation loop touches lives in refs - the loop writes
     straight to the DOM so rotating the ring never re-renders React */
  const rot = useRef(0);
  const rotTo = useRef(0);
  const tilt = useRef({ x: 0, y: 0 });
  const tiltTo = useRef({ x: 0, y: 0 });
  const push = useRef(0);
  const pushTo = useRef(0);
  const radius = useRef(300);
  const raf = useRef(0);
  const last = useRef(0);
  const reduced = useRef(false);

  const drag = useRef(null);
  const dragJustEnded = useRef(false);
  const wheelAcc = useRef(0);
  const flyTimer = useRef(0);

  const [index, setIndex] = useState(0);
  const [flying, setFlying] = useState(null);
  const active = norm(index);

  const layout = useCallback(() => {
    const R = radius.current;
    if (ringRef.current) {
      ringRef.current.style.transform = `rotateX(${tilt.current.x.toFixed(
        2
      )}deg) rotateY(${tilt.current.y.toFixed(2)}deg)`;
    }
    const front = norm(Math.round(rotTo.current / STEP));
    for (let i = 0; i < COUNT; i += 1) {
      const el = itemRefs.current[i];
      if (!el) continue;
      const theta = i * STEP - rot.current;
      const x = Math.sin(theta) * R;
      let z = Math.cos(theta) * R;
      const depth = (z / R + 1) / 2; /* 0 at the back of the ring, 1 at the front */
      if (i === front) z += push.current;
      const lift = (1 - depth) * 26;
      el.style.transform = `translate3d(${x.toFixed(2)}px, ${lift.toFixed(
        2
      )}px, ${z.toFixed(2)}px)`;
      el.style.opacity = (0.14 + 0.86 * depth * depth).toFixed(3);
      el.style.zIndex = String(Math.round(depth * 100));
      const blur = (1 - depth) * 3.2;
      el.style.filter = blur < 0.25 ? "none" : `blur(${blur.toFixed(2)}px)`;
      /* the far half sits behind the active figure; keep it out of hit testing */
      el.style.pointerEvents = depth > 0.28 ? "auto" : "none";
    }
  }, []);

  const frame = useCallback((now) => {
    const snap = reduced.current;
    /* smoothing is per-16.7ms, not per-frame, so a 120Hz display does not run
       the ring twice as fast as a 60Hz one */
    const prev = last.current || now;
    last.current = now;
    const steps = Math.min((now - prev) / 16.67, 4) || 1;
    const ease = (base) => (snap ? 1 : 1 - (1 - base) ** steps);
    const kr = ease(0.115);
    const kt = ease(0.08);
    rot.current += (rotTo.current - rot.current) * kr;
    push.current += (pushTo.current - push.current) * kr;
    tilt.current.x += (tiltTo.current.x - tilt.current.x) * kt;
    tilt.current.y += (tiltTo.current.y - tilt.current.y) * kt;

    const settled =
      Math.abs(rotTo.current - rot.current) < 0.0004 &&
      Math.abs(pushTo.current - push.current) < 0.2 &&
      Math.abs(tiltTo.current.x - tilt.current.x) < 0.02 &&
      Math.abs(tiltTo.current.y - tilt.current.y) < 0.02;

    if (settled) {
      last.current = 0;
      rot.current = rotTo.current;
      push.current = pushTo.current;
      tilt.current = { ...tiltTo.current };
      layout();
      raf.current = 0;
      return;
    }
    layout();
    raf.current = requestAnimationFrame(frame);
  }, [layout]);

  const kick = useCallback(() => {
    if (!raf.current) {
      last.current = 0;
      raf.current = requestAnimationFrame(frame);
    }
  }, [frame]);

  /* measure once before first paint so the figures never flash stacked */
  useLayoutEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const measure = (w) => {
      radius.current = Math.max(150, Math.min(w * 0.33, 330));
      layout();
    };
    measure(stage.getBoundingClientRect().width);
    const ro = new ResizeObserver(([entry]) => measure(entry.contentRect.width));
    ro.observe(stage);
    return () => ro.disconnect();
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
    rotTo.current = index * STEP;
    kick();
  }, [index, kick]);

  useEffect(
    () => () => {
      /* zero the handles, do not just cancel them - StrictMode remounts this
         component, and a leftover handle makes kick() think a frame is already
         queued, which kills the loop for good */
      if (raf.current) cancelAnimationFrame(raf.current);
      raf.current = 0;
      if (flyTimer.current) clearTimeout(flyTimer.current);
      flyTimer.current = 0;
    },
    []
  );

  /* React attaches wheel passively, so preventDefault needs a manual listener */
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return undefined;
    const onWheel = (event) => {
      const horizontal =
        Math.abs(event.deltaX) > Math.abs(event.deltaY)
          ? event.deltaX
          : event.shiftKey
            ? event.deltaY
            : 0;
      /* a plain vertical wheel belongs to the page - this band is not the whole
         screen and swallowing it would trap the reader here */
      if (!horizontal) return;
      event.preventDefault();
      wheelAcc.current += horizontal;
      if (Math.abs(wheelAcc.current) < WHEEL_THRESHOLD) return;
      setIndex((i) => i + Math.sign(wheelAcc.current));
      wheelAcc.current = 0;
    };
    stage.addEventListener("wheel", onWheel, { passive: false });
    return () => stage.removeEventListener("wheel", onWheel);
  }, []);

  /* the hint promises the arrow keys work - so they listen on the window, but
     only while the band actually fills enough of the screen to be what the
     reader is looking at */
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;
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
      }
    };
    const io = new IntersectionObserver(
      ([entry]) => {
        live = entry.isIntersecting;
      },
      { threshold: 0.45 }
    );
    io.observe(section);
    window.addEventListener("keydown", onKey);
    return () => {
      io.disconnect();
      window.removeEventListener("keydown", onKey);
    };
  }, []);

  const enter = useCallback(
    (i) => {
      const target = constellations[i].to;
      if (reduced.current) {
        navigate(target);
        return;
      }
      setFlying(i);
      flyTimer.current = setTimeout(() => navigate(target), 420);
    },
    [navigate]
  );

  const goTo = useCallback(
    (i) => {
      let delta = norm(i - norm(index));
      if (delta > COUNT / 2) delta -= COUNT;
      setIndex((current) => current + delta);
    },
    [index]
  );

  const onPointerDown = (event) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    /* capture is claimed in onPointerMove, not here: capturing on press
       redirects the following click to the stage, so the button under the
       cursor would never see it */
    drag.current = { id: event.pointerId, x: event.clientX, rot: rotTo.current, moved: false };
  };

  const onPointerMove = (event) => {
    const stage = stageRef.current;
    if (stage && !reduced.current) {
      const rect = stage.getBoundingClientRect();
      const px = (event.clientX - rect.left) / rect.width - 0.5;
      const py = (event.clientY - rect.top) / rect.height - 0.5;
      tiltTo.current = { x: -py * 7, y: px * 9 };
      kick();
    }
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    const dx = event.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 4) {
      d.moved = true;
      stage?.setPointerCapture(event.pointerId);
    }
    if (!d.moved) return;
    rotTo.current = d.rot - (dx / DRAG_PER_STEP) * STEP;
    kick();
  };

  const endDrag = (event) => {
    const d = drag.current;
    if (!d || d.id !== event.pointerId) return;
    drag.current = null;
    if (!d.moved) return;
    const landed = Math.round(rotTo.current / STEP);
    rotTo.current = landed * STEP;
    setIndex(landed);
    kick();
    /* a drag ends with a click event on the button under the cursor - ignore it
       so letting go of a spin never navigates */
    dragJustEnded.current = true;
    window.setTimeout(() => {
      dragJustEnded.current = false;
    }, 60);
  };

  const onPointerLeave = () => {
    /* a press that never became a drag never claimed capture, so its pointerup
       may land elsewhere - drop it rather than leave a stale drag behind */
    if (drag.current && !drag.current.moved) drag.current = null;
    tiltTo.current = { x: 0, y: 0 };
    pushTo.current = 0;
    kick();
  };


  const handleClick = (i) => {
    if (dragJustEnded.current) return;
    if (i === active) enter(i);
    else goTo(i);
  };

  const handleHover = (i, on) => {
    if (i !== active) return;
    pushTo.current = on ? HOVER_PUSH : 0;
    kick();
  };

  const current = constellations[active];

  return (
    <section
      ref={sectionRef}
      className={`cnav${flying !== null ? " is-flying" : ""}`}
      aria-label="Constellation navigation"
    >
      <div className="cnav__field" aria-hidden="true" />
      <div className="wrap cnav__inner">
        <p className="eyebrow">The sky chart</p>

        <div
          className="cnav__stage"
          ref={stageRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          onPointerLeave={onPointerLeave}
        >
          <div className="cnav__ring" ref={ringRef}>
            {constellations.map((figure, i) => (
              <button
                type="button"
                key={figure.id}
                ref={(el) => {
                  itemRefs.current[i] = el;
                }}
                className={`cnav__item${i === active ? " is-active" : ""}${
                  flying === i ? " is-launch" : ""
                }`}
                onClick={() => handleClick(i)}
                onPointerEnter={() => handleHover(i, true)}
                onPointerLeave={() => handleHover(i, false)}
                onFocus={(event) => {
                  /* keyboard focus should bring a figure forward, but a mouse
                     also focuses on press - and that would flip `active` before
                     the click handler runs, turning every click into a navigate */
                  if (i !== active && event.target.matches(":focus-visible")) goTo(i);
                }}
                aria-label={
                  i === active
                    ? `Open ${figure.label}`
                    : `Bring ${figure.label} into focus`
                }
              >
                <span className="cnav__card">
                  <Chart figure={figure} />
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="cnav__hud">
          <p className="cnav__name" key={current.id}>
            {current.label}
          </p>
          <p className="cnav__note">{current.note}</p>
          <div className="cnav__dots">
            {constellations.map((figure, i) => (
              <button
                type="button"
                key={figure.id}
                className={`cnav__dot${i === active ? " is-on" : ""}`}
                onClick={() => goTo(i)}
                aria-label={figure.label}
                aria-current={i === active ? "true" : undefined}
              />
            ))}
          </div>
          <p className="cnav__hint">
            Drag or use <kbd>&larr;</kbd> <kbd>&rarr;</kbd> &middot; click the
            constellation to enter
          </p>
        </div>

        <div className="cnav__scroll" aria-hidden="true">
          <span />
        </div>
      </div>
      <div className="cnav__veil" aria-hidden="true" />
    </section>
  );
}

export default ConstellationNav;
