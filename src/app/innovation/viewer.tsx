"use client";

import { lazy, Suspense, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";
import Image from "next/image";
import { Box, Layers, Minus, Pause, Play, Plus, RotateCcw } from "lucide-react";
import { useWebGLScene } from "@/components/three/use-webgl-scene";
import { SceneBoundary } from "@/components/three/scene-boundary";
import { exhibits, type ExhibitId } from "@/data/exhibition";
import styles from "./innovation.module.css";

const Scene = lazy(() => import("./scene"));

// Label positions and projected part centres on the two local fallback renders.
const pins = {
  car: {
    labels: [[7,18],[93,17],[7,47],[93,54],[7,82],[93,86]],
    closed: [[26,42],[58,41],[36,45],[61,80],[28,69],[49,72]],
    open: [[32,33],[65,22],[26,40],[68,81],[31,70],[49,86]],
  },
  arm: {
    labels: [[7,18],[93,24],[7,51],[93,81],[7,83]],
    closed: [[29,34],[60,58],[38,62],[52,80],[36,79]],
    open: [[30,22],[57,52],[33,58],[52,68],[27,76]],
  },
  traffic: {
    labels: [[7,26],[93,30],[7,75],[93,76]],
    closed: [[40,34],[68,61],[26,63],[48,63]],
    open: [[39,23],[66,55],[24,56],[48,62]],
  },
};

const home = { yaw: 0, pitch: 0, zoom: 1 };
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));

export function Viewer({ project }: { project: typeof exhibits[number] }) {
  const { frame, enabled, ready: live, reduced, fallback, lifecycle, failed } = useWebGLScene();
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const [paused, setPaused] = useState(reduced);
  const [lastReduced, setLastReduced] = useState(reduced);
  if (lastReduced !== reduced) {
    setPaused(reduced);
    setLastReduced(reduced);
  }
  const [spread, setSpread] = useState(false);
  const [selected, setSelected] = useState(0);
  const [camera, setCamera] = useState(home);
  const [previous, setPrevious] = useState<ExhibitId>(project.id);
  if (previous !== project.id) {
    setPrevious(project.id);
    setCamera(home);
    setSelected(0);
    setSpread(false);
  }

  function rotate(dx: number, dy: number) {
    setCamera(c => ({ ...c, yaw: c.yaw + dx, pitch: clamp(c.pitch + dy, -.95, .83) }));
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const last = drag.current;
    if (!live || last?.id !== e.pointerId) return;
    rotate((e.clientX - last.x) * .011, (e.clientY - last.y) * .009);
    last.x = e.clientX;
    last.y = e.clientY;
  }

  function zoom(by: number) {
    setCamera(c => ({ ...c, zoom: clamp(c.zoom + by, .7, 1.5) }));
  }

  function navigate(e: KeyboardEvent<HTMLDivElement>) {
    if (e.target !== e.currentTarget) return;
    switch (e.key) {
      case "ArrowLeft": rotate(-.24,0); break;
      case "ArrowRight": rotate(.24,0); break;
      case "ArrowUp": rotate(0,-.14); break;
      case "ArrowDown": rotate(0,.14); break;
      case "+": case "=": zoom(.1); break;
      case "-": zoom(-.1); break;
      case "Home": setCamera(home); break;
      default: return;
    }
    e.preventDefault();
  }

  const concealed = (i: number) => project.id === "car" && [1,2,4,5].includes(i);

  function identify(i: number) {
    setSelected(i);
    // Expose the electronics that sit beneath the chassis or the scanner.
    if (concealed(i)) setSpread(true);
  }

  const { id, title, parts } = project;
  const positions = pins[id];
  const part = parts[selected] ?? parts[0];

  return (
    <div className={styles.viewer} data-project={id}>
      <div className={styles.instrument}>
        <div className={styles.readout}>
          <span>{live ? "Drag to rotate" : fallback ? "Illustrated view" : "Project model"}</span>
          {live && <button type="button" onClick={() => setPaused(!paused)}>
            {paused ? <Play /> : <Pause />}{paused ? "Resume" : "Pause"}
          </button>}
        </div>
        <div ref={frame} className={styles.frame} data-live={live} data-exploded={spread}
          role="group" tabIndex={live ? 0 : undefined} aria-label={title + (live ? ". Drag or use arrow keys to rotate, plus and minus to zoom, Home to reset." : "")}
          onKeyDown={navigate}
          onPointerDown={e => {
            if (!live || !e.isPrimary || e.button !== 0 || (e.target as Element).closest("button")) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            drag.current = { x: e.clientX, y: e.clientY, id: e.pointerId };
          }}
          onPointerMove={move} onLostPointerCapture={() => { drag.current = null; }}>
          {!live && <Image sizes="(max-width: 768px) 89vw, 720px" quality={65} fill src={"/images/exhibition/" + id + (spread ? "-open" : "") + ".webp"} alt={title} />}
          {enabled && (
            <SceneBoundary onFailure={failed}>
              <Suspense fallback={null}>
                <Scene project={id} frame={frame} {...camera} spread={spread} lifecycle={lifecycle}
                  reduced={reduced} running={!paused} />
              </Suspense>
            </SceneBoundary>
          )}
          <svg key={id} className={styles.leaders} aria-hidden="true">
            {positions.labels.map(([x,y], i) => {
              const [cx,cy] = (spread ? positions.open : positions.closed)[i];
              return (
                <g key={i} data-pin data-selected={selected === i} data-concealed={!spread && concealed(i)}>
                  <line x1={x+"%"} y1={y+"%"} x2={cx+"%"} y2={cy+"%"} />
                  <circle cx={cx+"%"} cy={cy+"%"} r="4" />
                </g>
              );
            })}
          </svg>
          {parts.map(([name],i) => (
            <button type="button" key={name} className={styles.pin} style={{ left: positions.labels[i][0]+"%", top: positions.labels[i][1]+"%" }}
              aria-label={`${i + 1}. Identify ${name}`} aria-pressed={i === selected} aria-controls="component-note"
              onClick={() => identify(i)}>{i+1}</button>
          ))}
        </div>
        <div className={styles.toolbar}>
          <button type="button" onClick={() => {
            if (spread && concealed(selected)) setSelected(0);
            setSpread(!spread);
          }} aria-pressed={spread}>
            {spread ? <Box /> : <Layers />}{spread ? "Assemble" : "Explode"}
          </button>
          {live && <>
            <button type="button" aria-label="Zoom out" title="Zoom out" disabled={camera.zoom <= .7} onClick={() => zoom(-.2)}><Minus /></button>
            <span>{Math.round(camera.zoom * 100)}%</span>
            <button type="button" aria-label="Zoom in" title="Zoom in" disabled={camera.zoom >= 1.5} onClick={() => zoom(.2)}><Plus /></button>
            <button type="button" aria-label="Reset camera" title="Reset camera" onClick={() => setCamera(home)}><RotateCcw /></button>
          </>}
        </div>
      </div>
      <div className={styles.notes} key={id}>
        <p className={styles.label}>{project.concept}</p>
        <h3>{title}</h3>
        <p>{project.description}</p>
        <div className={styles.parts} role="group" aria-label="Explore components">
          {parts.map(([name],i) => <button type="button" key={name} aria-pressed={i===selected} onClick={() => identify(i)}>
            <span>{i+1}</span>{name}
          </button>)}
        </div>
        <div id="component-note" className={styles.note} aria-live="polite" aria-atomic="true">
          <div key={part[0]}><h4>{part[0]}</h4><p>{part[1]}</p></div>
        </div>
      </div>
    </div>
  );
}
