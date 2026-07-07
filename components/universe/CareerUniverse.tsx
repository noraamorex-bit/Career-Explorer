"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { buildUniverse } from "@/lib/universe";
import type { FieldId } from "@/lib/types";
import { getCareersByField } from "@/lib/careers";
import { salaryRange } from "@/lib/utils";

interface Transform {
  tx: number;
  ty: number;
  scale: number;
}

const MIN_SCALE = 0.35;
const MAX_SCALE = 2.6;

export function CareerUniverse() {
  const layout = useMemo(() => buildUniverse(), []);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ w: 1000, h: 700 });
  const [t, setT] = useState<Transform>({ tx: 0, ty: 0, scale: 1 });
  const [selected, setSelected] = useState<FieldId | null>(null);
  const [hovered, setHovered] = useState<FieldId | null>(null);
  const [ready, setReady] = useState(false);

  const pointers = useRef<Map<number, { x: number; y: number }>>(new Map());
  const panState = useRef<{ startX: number; startY: number; tx: number; ty: number } | null>(null);
  const pinchState = useRef<{ dist: number; scale: number; cx: number; cy: number } | null>(null);
  const moved = useRef(false);

  const fitView = useCallback(
    (w: number, h: number) => {
      const { bounds } = layout;
      const bw = bounds.maxX - bounds.minX;
      const bh = bounds.maxY - bounds.minY;
      const scale = Math.min(w / bw, h / bh) * 0.92;
      const cx = (bounds.minX + bounds.maxX) / 2;
      const cy = (bounds.minY + bounds.maxY) / 2;
      setT({ tx: w / 2 - cx * scale, ty: h / 2 - cy * scale, scale });
    },
    [layout],
  );

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const measure = () => {
      const rect = el.getBoundingClientRect();
      setSize({ w: rect.width, h: rect.height });
      return rect;
    };
    const rect = measure();
    fitView(rect.width, rect.height);
    setReady(true);
    const ro = new ResizeObserver(() => {
      const r = measure();
      fitView(r.width, r.height);
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [fitView]);

  const zoomAt = useCallback((cursorX: number, cursorY: number, factor: number) => {
    setT((prev) => {
      const newScale = Math.max(MIN_SCALE, Math.min(MAX_SCALE, prev.scale * factor));
      const wx = (cursorX - prev.tx) / prev.scale;
      const wy = (cursorY - prev.ty) / prev.scale;
      return { scale: newScale, tx: cursorX - wx * newScale, ty: cursorY - wy * newScale };
    });
  }, []);

  const onWheel = useCallback(
    (e: React.WheelEvent) => {
      e.preventDefault();
      const rect = containerRef.current!.getBoundingClientRect();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      zoomAt(e.clientX - rect.left, e.clientY - rect.top, factor);
    },
    [zoomAt],
  );

  const onPointerDown = useCallback(
    (e: React.PointerEvent) => {
      (e.target as Element).setPointerCapture?.(e.pointerId);
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
      moved.current = false;
      if (pointers.current.size === 1) {
        panState.current = { startX: e.clientX, startY: e.clientY, tx: t.tx, ty: t.ty };
      } else if (pointers.current.size === 2) {
        const pts = Array.from(pointers.current.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const rect = containerRef.current!.getBoundingClientRect();
        pinchState.current = {
          dist,
          scale: t.scale,
          cx: (pts[0].x + pts[1].x) / 2 - rect.left,
          cy: (pts[0].y + pts[1].y) / 2 - rect.top,
        };
      }
    },
    [t],
  );

  const onPointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!pointers.current.has(e.pointerId)) return;
      pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (pointers.current.size === 2 && pinchState.current) {
        const pts = Array.from(pointers.current.values());
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        const ratio = dist / pinchState.current.dist;
        const target = Math.max(MIN_SCALE, Math.min(MAX_SCALE, pinchState.current.scale * ratio));
        const { cx, cy } = pinchState.current;
        setT((prev) => {
          const wx = (cx - prev.tx) / prev.scale;
          const wy = (cy - prev.ty) / prev.scale;
          return { scale: target, tx: cx - wx * target, ty: cy - wy * target };
        });
        moved.current = true;
        return;
      }

      if (panState.current) {
        const dx = e.clientX - panState.current.startX;
        const dy = e.clientY - panState.current.startY;
        if (Math.abs(dx) > 3 || Math.abs(dy) > 3) moved.current = true;
        setT((prev) => ({ ...prev, tx: panState.current!.tx + dx, ty: panState.current!.ty + dy }));
      }
    },
    [],
  );

  const onPointerUp = useCallback((e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinchState.current = null;
    if (pointers.current.size === 0) panState.current = null;
  }, []);

  const focusField = useCallback(
    (id: FieldId) => {
      const node = layout.fields.find((f) => f.field.id === id);
      if (!node) return;
      setSelected(id);
      const targetScale = 1.5;
      setT({
        tx: size.w / 2 - node.x * targetScale,
        ty: size.h / 2 - node.y * targetScale,
        scale: targetScale,
      });
    },
    [layout, size],
  );

  const selectedNode = selected ? layout.fields.find((f) => f.field.id === selected) : null;

  return (
    <div className="relative">
      <div
        ref={containerRef}
        className="relative h-[72vh] min-h-[520px] w-full touch-none overflow-hidden rounded-[2rem] border border-white/10 bg-bg-soft/60"
        onWheel={onWheel}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ cursor: panState.current ? "grabbing" : "grab" }}
      >
        <svg
          width={size.w}
          height={size.h}
          className="absolute inset-0"
          style={{ opacity: ready ? 1 : 0, transition: "opacity 0.6s ease" }}
        >
          <defs>
            {layout.fields.map((n) => (
              <radialGradient key={n.field.id} id={`glow-${n.field.id}`}>
                <stop offset="0%" stopColor={n.field.gradient[0]} />
                <stop offset="100%" stopColor={n.field.gradient[1]} />
              </radialGradient>
            ))}
          </defs>

          <g transform={`translate(${t.tx},${t.ty}) scale(${t.scale})`}>
            {/* Edges */}
            {layout.edges.map((e, i) => {
              const active =
                !selected ||
                selected === e.from ||
                selected === e.to ||
                hovered === e.from ||
                hovered === e.to;
              return (
                <line
                  key={i}
                  x1={e.x1}
                  y1={e.y1}
                  x2={e.x2}
                  y2={e.y2}
                  stroke="url(#glow-ai)"
                  strokeWidth={active ? 1.4 : 0.7}
                  strokeOpacity={active ? 0.35 : 0.08}
                  strokeDasharray="4 8"
                  className="universe-edge"
                />
              );
            })}

            {/* Career nodes for the selected/hovered field */}
            {layout.fields.map((n) => {
              const show = selected === n.field.id || hovered === n.field.id;
              return (
                <AnimatePresence key={`careers-${n.field.id}`}>
                  {show &&
                    n.careers.map((c, j) => (
                      <motion.g
                        key={c.career.slug}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ delay: j * 0.04 }}
                        style={{ cursor: "pointer" }}
                        onClick={(ev) => {
                          ev.stopPropagation();
                          if (!moved.current) router.push(`/career/${c.career.slug}`);
                        }}
                      >
                        <line
                          x1={n.x}
                          y1={n.y}
                          x2={c.x}
                          y2={c.y}
                          stroke={n.field.accent}
                          strokeWidth={1}
                          strokeOpacity={0.4}
                        />
                        <circle cx={c.x} cy={c.y} r={7} fill={n.field.accent} fillOpacity={0.9} />
                        <circle cx={c.x} cy={c.y} r={12} fill="none" stroke={n.field.accent} strokeOpacity={0.3} />
                        <text
                          x={c.x}
                          y={c.y - 15}
                          textAnchor="middle"
                          className="pointer-events-none fill-white font-medium"
                          style={{ fontSize: 11 }}
                        >
                          {c.career.title}
                        </text>
                      </motion.g>
                    ))}
                </AnimatePresence>
              );
            })}

            {/* Field nodes */}
            {layout.fields.map((n) => {
              const isSel = selected === n.field.id;
              const dim = selected && !isSel && hovered !== n.field.id;
              return (
                <g
                  key={n.field.id}
                  transform={`translate(${n.x},${n.y})`}
                  style={{ cursor: "pointer", opacity: dim ? 0.4 : 1, transition: "opacity 0.4s" }}
                  onClick={(ev) => {
                    ev.stopPropagation();
                    if (moved.current) return;
                    if (isSel) setSelected(null);
                    else focusField(n.field.id);
                  }}
                  onPointerEnter={() => setHovered(n.field.id)}
                  onPointerLeave={() => setHovered((h) => (h === n.field.id ? null : h))}
                >
                  <circle r={40} fill={`url(#glow-${n.field.id})`} fillOpacity={0.16} />
                  <circle
                    r={26}
                    fill={`url(#glow-${n.field.id})`}
                    fillOpacity={0.22}
                    stroke={n.field.accent}
                    strokeWidth={isSel ? 2 : 1.2}
                    strokeOpacity={0.8}
                  />
                  {isSel && (
                    <circle r={26} fill="none" stroke={n.field.accent} strokeWidth={2} className="universe-pulse" />
                  )}
                  <text textAnchor="middle" dominantBaseline="central" style={{ fontSize: 22 }}>
                    {n.field.icon}
                  </text>
                  <text
                    y={46}
                    textAnchor="middle"
                    className="pointer-events-none fill-white/90 font-semibold"
                    style={{ fontSize: 12 }}
                  >
                    {n.field.name}
                  </text>
                </g>
              );
            })}
          </g>
        </svg>

        {/* Controls */}
        <div className="absolute bottom-4 right-4 flex flex-col gap-2">
          <ControlButton label="Zoom in" onClick={() => zoomAt(size.w / 2, size.h / 2, 1.25)}>+</ControlButton>
          <ControlButton label="Zoom out" onClick={() => zoomAt(size.w / 2, size.h / 2, 1 / 1.25)}>−</ControlButton>
          <ControlButton
            label="Reset view"
            onClick={() => {
              setSelected(null);
              fitView(size.w, size.h);
            }}
          >
            ⤢
          </ControlButton>
        </div>

        {/* Hint */}
        <div className="pointer-events-none absolute left-4 top-4 hidden rounded-full border border-white/10 bg-black/30 px-3 py-1.5 text-xs text-ink-soft backdrop-blur sm:block">
          Drag to pan · Scroll to zoom · Tap a field to reveal careers
        </div>
      </div>

      {/* Selected field panel */}
      <AnimatePresence>
        {selectedNode && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="glass mt-4 rounded-3xl p-5 sm:p-6"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <span
                  className="flex h-12 w-12 items-center justify-center rounded-2xl text-2xl"
                  style={{ background: `${selectedNode.field.accent}22` }}
                >
                  {selectedNode.field.icon}
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold">{selectedNode.field.name}</h3>
                  <p className="text-sm text-ink-soft">{selectedNode.field.tagline}</p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="rounded-full border border-white/10 px-3 py-1 text-xs text-ink-soft transition hover:text-ink"
              >
                Close
              </button>
            </div>
            <div className="mt-5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
              {getCareersByField(selectedNode.field.id).map((c) => (
                <button
                  key={c.slug}
                  onClick={() => router.push(`/career/${c.slug}`)}
                  className="group flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3 text-left transition hover:border-white/20 hover:bg-white/10"
                >
                  <span>
                    <span className="block text-sm font-semibold text-ink">{c.title}</span>
                    <span className="block text-xs text-ink-faint">
                      {salaryRange(c.salary.mid.min, c.salary.mid.max)}
                    </span>
                  </span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="text-ink-faint transition group-hover:translate-x-0.5 group-hover:text-ink">
                    <path d="M5 12h14m0 0-5-5m5 5-5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function ControlButton({
  children,
  onClick,
  label,
}: {
  children: React.ReactNode;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={label}
      className="glass flex h-10 w-10 items-center justify-center rounded-xl text-lg text-ink transition hover:border-white/25 hover:bg-white/10"
    >
      {children}
    </button>
  );
}
