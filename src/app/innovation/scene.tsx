"use client";

import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame, useThree } from "@react-three/fiber";
import { useEffect, useLayoutEffect, useMemo, useRef, type RefObject } from "react";
import { MathUtils, Vector3, type Group, type Object3D } from "three";
import type { ExhibitId } from "@/data/exhibition";
import { Motion } from "./models";
import { Lights, views } from "./stage";

type Props = {
  project: ExhibitId;
  frame: RefObject<HTMLDivElement | null>;
  yaw: number;
  pitch: number;
  zoom: number;
  spread: boolean;
  reduced: boolean;
  running: boolean;
  visible: boolean;
};

function Project({ project, frame, yaw, pitch, zoom, spread, running, visible, reduced }: Props) {
  const { invalidate, viewport } = useThree();
  const group = useRef<Group>(null);
  const motion = useRef({ spread: Number(spread), time: 0 });
  const { Model, size, open, ...view } = views[project];
  const point = useMemo(() => new Vector3(), []);
  const ready = useRef(false);
  const arrival = useRef(0);
  const markers = useRef<{ line: SVGLineElement; dot: SVGCircleElement; anchor: Object3D }[]>([]);

  useLayoutEffect(() => {
    const root = group.current!;
    const pins = frame.current?.querySelectorAll<SVGGElement>("[data-pin]");
    if (!pins) return;
    markers.current = Array.from(pins).flatMap((marker, i) => {
      const anchor = root.getObjectByName("part-" + i);
      return anchor ? [{ line: marker.querySelector("line")!, dot: marker.querySelector("circle")!, anchor }] : [];
    });
  }, [frame]);

  useEffect(() => {
    if (visible) invalidate();
  }, [invalidate, visible, yaw, pitch, zoom, spread, reduced, running]);

  // Request frames only while the demonstration runs or a control is settling.
  useEffect(() => {
    if (!running || !visible || (spread && project !== "traffic")) return;
    let previous = performance.now();
    const timer = window.setInterval(() => {
      const now = performance.now();
      const data = motion.current;
      const last = data.time;
      data.time += Math.min(.25, (now - previous) / 1000);
      previous = now;
      if (project === "traffic" ? Math.floor(last) !== Math.floor(data.time) : data.spread < 1) invalidate();
    }, project === "traffic" ? 125 : 1000 / 30);
    return () => clearInterval(timer);
  }, [invalidate, project, running, spread, visible]);

  useFrame((_, delta) => {
    const root = group.current!;
    const step = (from: number, to: number) => {
      if (reduced || !ready.current || Math.abs(from-to) < .001) return to;
      invalidate();
      return MathUtils.damp(from, to, 10, Math.min(.05, delta));
    };
    const data = motion.current;
    data.spread = step(data.spread, Number(spread));
    root.rotation.x = step(root.rotation.x, view.pitch + pitch + data.spread * .12);
    const entering = !reduced && arrival.current < 1;
    if (entering) {
      arrival.current = Math.min(1, arrival.current + Math.min(.05, delta) / .48);
      invalidate();
    } else {
      arrival.current = 1;
    }
    const remaining = (1 - arrival.current) ** 3;
    root.rotation.y = entering ? view.yaw + yaw - .4 * remaining : step(root.rotation.y, view.yaw + yaw);
    const fit = Math.min(viewport.height, viewport.width * .825) / MathUtils.lerp(size, open, data.spread);
    root.scale.setScalar(entering ? fit * zoom * (1 - .16 * remaining) : step(root.scale.x, fit * zoom));
  }, -2);

  // Run after part transforms, before the render. No React state updates on drag frames.
  useFrame(({ camera }) => {
    const root = group.current!;
    root.updateMatrixWorld();
    for (const { line, dot, anchor } of markers.current) {
      point.setFromMatrixPosition(anchor.matrixWorld).project(camera);
      const x = (50 + 50 * point.x).toFixed(2) + "%";
      const y = (50 - 50 * point.y).toFixed(2) + "%";
      if (line.getAttribute("x2") === x && line.getAttribute("y2") === y) continue;
      line.setAttribute("x2", x);
      line.setAttribute("y2", y);
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
    }
    ready.current = true;
  });

  return (
    <Motion.Provider value={motion}>
      <group ref={group}><Model /></group>
    </Motion.Provider>
  );
}

export default function Scene({ lifecycle, ...props }: Omit<Props, "visible"> & { lifecycle: SceneLifecycle }) {
  return (
    <SceneCanvas lifecycle={lifecycle} orthographic camera={{ position: [0,0,10], zoom: 75 }}>
      <Lights />
      <Project key={props.project} visible={lifecycle.visible} {...props} />
    </SceneCanvas>
  );
}
