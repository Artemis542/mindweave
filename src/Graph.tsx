import { useEffect, useRef } from "react";
import { Quaternion, Vector3 } from "three";
import { Note, random, related } from "./data";
export type Camera = { zoom: number; reset: number };
type Props = {
  notes: Note[];
  selected?: Note;
  choose: (n?: Note) => void;
  open: (n: Note) => void;
  add: () => void;
  dark: boolean;
  reduced: boolean;
  workspace: boolean;
  camera: Camera;
};
export function Graph(p: Props) {
  const canvas = useRef<HTMLCanvasElement>(null),
    tip = useRef<HTMLButtonElement>(null),
    state = useRef(p);
  state.current = p;
  useEffect(() => {
    const el = canvas.current!,
      ctx = el.getContext("2d")!,
      box = tip.current!;
    let w = 0,
      h = 0;
    const observer = new ResizeObserver(() => {
      w = el.clientWidth;
      h = el.clientHeight;
      const d = Math.min(devicePixelRatio, 2);
      el.width = w * d;
      el.height = h * d;
      ctx.setTransform(d, 0, 0, d, 0, 0);
    });
    observer.observe(el);
    const rot = new Quaternion(),
      home = new Quaternion(),
      pivot = new Vector3(),
      v = new Vector3();
    let zoom = 1,
      panX = 0,
      panY = 0,
      dx = 0,
      dy = 0,
      hover = "",
      frame = 0,
      last = 0,
      shown = "",
      reset = 0;
    let points: { n: Note; x: number; y: number; z: number; r: number }[] = [];
    const rand = random(27),
      dust = Array.from({ length: 455 }, () => [
        (rand() - 0.5) * 945,
        (rand() - 0.5) * 646,
        (rand() - 0.5) * 480,
      ]);
    const start = performance.now();
    function draw(time: number) {
      frame = requestAnimationFrame(draw);
      const { notes, selected, dark, reduced, workspace, camera } =
        state.current;
      if (!w || !h || time - last < (reduced ? 32 : 15)) return;
      last = time;
      if (reset !== camera.reset) {
        reset = camera.reset;
        panX = panY = dx = dy = 0;
        home.copy(rot);
        rot.identity();
      }
      const t = reduced ? 0 : time / 1800;
      const intro = reduced
        ? 1
        : 1 - Math.pow(1 - Math.min(1, (time - start) / 1250), 4);
      zoom += (camera.zoom - zoom) * (reduced ? 1 : 0.13);
      pivot.lerp(
        workspace && selected ? v.fromArray(selected.pos) : v.set(0, 0, 0),
        reduced ? 1 : 0.1,
      );
      if (dx || dy) {
        rot.premultiply(home.setFromAxisAngle(v.set(0, 1, 0), dx * 0.006));
        rot.premultiply(home.setFromAxisAngle(v.set(1, 0, 0), -dy * 0.006));
        dx *= 0.85;
        dy *= 0.85;
        if (Math.abs(dx) + Math.abs(dy) < 0.03) dx = dy = 0;
      }
      const scale =
        (workspace
          ? Math.min(w / 386, h / 482)
          : w < 680
            ? Math.min(w / 640, h / 650)
            : Math.min(w / 966, h / 630)) *
        zoom *
        (1.18 - 0.18 * intro);
      function project(pos: number[], i: number) {
        v.fromArray(pos).sub(pivot).applyQuaternion(rot);
        const f = 950 / Math.max(200, 950 - v.z);
        return {
          x: w * 0.5 + panX + (v.x + Math.sin(t + i) * 3) * scale * f,
          y:
            h * (workspace ? 0.5 : 0.487) +
            panY +
            (v.y + Math.cos(t + i * 0.78) * 3) * scale * f,
          z: v.z,
          f,
        };
      }
      ctx.clearRect(0, 0, w, h);
      const color = dark ? "#ededf4" : "#18191e";
      ctx.fillStyle = color;
      function dot(x: number, y: number, r: number) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      if (notes.length > 8)
        dust.slice(0, notes.length * 2).forEach((a, i) => {
          const { x, y, f } = project(a, i);
          ctx.globalAlpha = intro * (0.16 + (i % 8) * 0.057);
          if (i % 4 === 0) {
            ctx.globalAlpha *= 0.3;
            dot(x, y, 4 * f);
            ctx.globalAlpha *= 1.6;
          }
          dot(x, y, (i % 4 === 0 ? 2.6 : 1.5) * f);
        });
      const degree = new Map<string, number>();
      for (const n of notes)
        for (const id of n.links) {
          for (const k of [id, n.id]) degree.set(k, (degree.get(k) || 0) + 1);
        }
      points = notes
        .map((n, i) => {
          const q = project(n.pos, i);
          const big = (degree.get(n.id) || 0) > 5 || notes.length < 16;
          return {
            ...q,
            n,
            r: Math.max(
              big ? 6 : 1.8,
              (big ? 9 + (i % 5) : 1.55 + (i % 3) * 0.49) *
                Math.pow(scale, 0.64) *
                q.f,
            ),
          };
        })
        .sort((a, b) => a.z - b.z);
      const index = new Map(points.map((a) => [a.n.id, a]));
      const active = index.get(hover) || index.get(selected?.id || "");
      const neighbors = new Set(
        active ? related(notes, active.n).map((n) => n.id) : [],
      );
      ctx.lineWidth = 0.85;
      for (const a of points)
        for (const id of a.n.links) {
          const b = index.get(id);
          if (!b) continue;
          const lit = active && (a === active || b === active);
          ctx.strokeStyle = lit ? "#496ffc" : color;
          ctx.globalAlpha = intro * (lit ? 0.32 : dark ? 0.16 : 0.132);
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(a.x + (b.x - a.x) * intro, a.y + (b.y - a.y) * intro);
          ctx.stroke();
        }
      for (const a of points) {
        const { x, y, z } = a;
        let r = a.r;
        const hot = a === active;
        if (hot) {
          r = Math.max(9, r);
          ctx.fillStyle = "#5279ff";
          ctx.globalAlpha = 0.1;
          dot(x, y, r + 24 + Math.sin(t * 4) * 4);
          dot(x, y, r + 10);
        }
        ctx.globalAlpha =
          intro *
          (hot || neighbors.has(a.n.id) ? 1 : Math.min(1, 0.87 + z * 0.0016));
        if (r > 5) {
          const g = ctx.createRadialGradient(
            x - r * 0.34,
            y - r * 0.42,
            0,
            x,
            y,
            r * 1.25,
          );
          g.addColorStop(0, hot ? "#446dff" : dark ? "#fff" : "#45464b");
          g.addColorStop(1, hot ? "#1035ad" : dark ? "#aaaeb8" : "#111216");
          ctx.fillStyle = g;
          ctx.shadowColor = "#0003";
          ctx.shadowBlur = 5;
          ctx.shadowOffsetY = 2;
        } else ctx.fillStyle = color;
        dot(x, y, r);
        ctx.shadowBlur = ctx.shadowOffsetY = 0;
      }
      box.hidden = !active || (workspace && !hover);
      if (active && !box.hidden) {
        const key = active.n.title + neighbors.size;
        if (shown !== key) {
          shown = key;
          box.querySelector("b")!.textContent = active.n.title || "Sans titre";
          box.querySelector("small")!.textContent =
            neighbors.size + " connexion" + (neighbors.size === 1 ? "" : "s");
        }
        box.style.left =
          Math.max(
            8,
            Math.min(w - box.offsetWidth - 10, active.x + (w < 680 ? 14 : 38)),
          ) + "px";
        box.style.top =
          Math.max(12, Math.min(h - 85, active.y - (w < 680 ? 120 : 100))) +
          "px";
        box.onclick = () => state.current.open(active.n);
      }
    }
    const touches = new Map<number, [number, number]>();
    const dist = () => {
      const [a, b] = [...touches.values()];
      return Math.hypot(a[0] - b[0], a[1] - b[1]);
    };
    let moved = false,
      ox = 0,
      oy = 0;
    function pick(e: PointerEvent) {
      const rect = el.getBoundingClientRect();
      let best = Infinity,
        hit: Note | undefined;
      for (const a of points) {
        const d =
          Math.hypot(a.x - e.clientX + rect.left, a.y - e.clientY + rect.top) -
          a.r;
        if (d < best && d < (e.pointerType === "touch" ? 12 : 5)) {
          best = d;
          hit = a.n;
        }
      }
      return hit;
    }
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      ox = e.clientX;
      oy = e.clientY;
      touches.set(e.pointerId, [ox, oy]);
      moved = touches.size > 1;
      hover = "";
      dx = dy = 0;
    };
    const magnify = (k: number) => {
      const cam = state.current.camera;
      cam.zoom = Math.max(0.35, Math.min(6, cam.zoom * k));
    };
    el.onpointermove = (e) => {
      const old = touches.get(e.pointerId);
      if (!old) {
        hover = pick(e)?.id || "";
        el.style.cursor = hover ? "pointer" : "grab";
        return;
      }
      const x = e.clientX,
        y = e.clientY,
        d = touches.size === 2 ? dist() : 0;
      touches.set(e.pointerId, [x, y]);
      if (d) {
        magnify(dist() / d);
        return;
      }
      if (Math.hypot(x - ox, y - oy) > 4) moved = true;
      if (!moved) return;
      if (e.buttons === 2 || e.shiftKey) {
        panX += x - old[0];
        panY += y - old[1];
      } else {
        dx += (x - old[0]) * 0.15;
        dy += (y - old[1]) * 0.15;
      }
      el.style.cursor = "grabbing";
    };
    el.onpointerup = (e) => {
      touches.delete(e.pointerId);
      if (!moved) {
        const n = pick(e);
        if (n && (state.current.workspace || state.current.selected === n))
          state.current.open(n);
        else state.current.choose(n);
      }
      if (state.current.reduced) dx = dy = 0;
    };
    el.onpointercancel = (e) => {
      touches.delete(e.pointerId);
    };
    el.onpointerleave = (e) => {
      if (!box.contains(e.relatedTarget as Node)) hover = "";
    };
    box.onpointerleave = () => (hover = "");
    el.oncontextmenu = (e) => e.preventDefault();
    el.ondblclick = (e) => {
      if (!pick(e as PointerEvent)) state.current.add();
    };
    el.onwheel = (e) => {
      e.preventDefault();
      magnify(Math.exp(-e.deltaY * 0.0013));
    };
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);
  return (
    <div className="graph">
      <canvas ref={canvas} aria-label="Réseau 3D des notes" />
      <button ref={tip} hidden className="tip glass">
        <svg
          width="22"
          height="25"
          viewBox="0 0 22 25"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
        >
          <path d="M3 2H13L19 8V23H3Z M13 2V8H19" />
        </svg>
        <span>
          <b />
          <small />
        </span>
      </button>
    </div>
  );
}
