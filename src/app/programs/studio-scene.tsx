"use client";

import { useEffect, useRef } from "react";
import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MathUtils, type Group } from "three";
import { MechanicalRobot, Microcontroller, CodeSymbols, NeuralNetwork } from "@/components/three/program-scene";
import { horizon } from "@/config/horizon";
import type { Subject } from "@/data/curriculum";

type Props = {
  subject?: Subject;
  focus?: Subject;
  angle: number;
  reduced: boolean;
};

function Assembly({ subject, focus, angle, reduced }: Props) {
  const { gl, invalidate, viewport } = useThree();
  const turntable = useRef<Group>(null);
  const robot = useRef<Group>(null);
  const board = useRef<Group>(null);
  const network = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  const cameraFocus = useRef(0);
  const fit = Math.min(viewport.width / 8.8, viewport.height / 6.9);

  useEffect(() => {
    const canvas = gl.domElement;
    function move(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      target.current.x = (event.offsetX / canvas.clientWidth - .5) * 3;
      target.current.y = (.5 - event.offsetY / canvas.clientHeight) * 2;
      invalidate();
    }
    function reset() {
      target.current.x = target.current.y = 0;
      invalidate();
    }
    if (!reduced) canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    reset();
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [gl, invalidate, reduced]);

  useEffect(() => { invalidate(); }, [angle, focus, invalidate]);

  useFrame(({ camera }, delta) => {
    const step = (value: number, end: number) => {
      if (reduced || Math.abs(value - end) < .001) return end;
      invalidate();
      return MathUtils.damp(value, end, 7, Math.min(delta, .05));
    };
    // Frame the same assembly at every size. Move the camera only on input.
    // Follow the selected model a little way toward the centre, then settle.
    const direction = focus === "ai" ? -1 : focus === "electronics" ? 1 : 0;
    cameraFocus.current = step(cameraFocus.current, direction * .42);
    camera.position.x = step(camera.position.x, target.current.x + cameraFocus.current);
    camera.position.y = step(camera.position.y, 1.6 + target.current.y);
    camera.lookAt(0, 0, 0);
    const root = turntable.current!;
    root.rotation.y = step(root.rotation.y, angle);
    function place(group: Group | null, id: Subject, x: number, y: number, z: number, size: number, zoom: number) {
      if (!group) return;
      const selected = focus === id;
      const scale = selected ? zoom : focus ? 0 : size;
      group.scale.setScalar(step(group.scale.x, scale));
      group.visible = group.scale.x > 0;
      group.position.x = step(group.position.x, selected ? 0 : x);
      group.position.y = step(group.position.y, selected ? (id === "robotics" ? -.32 : 0) : y);
      group.position.z = step(group.position.z, selected ? 0 : z);
    }
    place(robot.current, "robotics", 0, -.19, 0, 1.09, 1.26);
    place(network.current, "ai", -2.67, 1.45, -.65, .55, 1.38);
    place(board.current, "electronics", 2.82, -1.25, .75, .59, subject ? 1.26 : 1.42);
  });

  return (
    <group scale={fit}>
      <group ref={turntable} rotation-y={-.32}>
        {(!subject || subject === "robotics") && (
          <group ref={robot} scale={1} position={[0, -.19, 0]} rotation-y={subject ? .42 : -.34}>
            <MechanicalRobot />
            <mesh position-y={-2.04}>
              <cylinderGeometry args={[1.36, 1.3, .12, 64]} />
              <meshStandardMaterial color="#29456f" metalness={.65} />
            </mesh>
            <mesh position-y={-1.98} rotation-x={Math.PI / 2}>
              <torusGeometry args={[1.33, .024, 8, 64]} />
              <meshBasicMaterial color={horizon.sky} />
            </mesh>
          </group>
        )}
        {(!subject || subject === "ai") && (
          <group ref={network} scale={subject ? 1 : .5} position={subject ? [0, 0, 0] : [-2.67, 1.45, -.65]} rotation={[.12, .47, .12]}>
            <NeuralNetwork preview />
          </group>
        )}
        {(!subject || subject === "electronics") && (
          <group ref={board} scale={subject ? 1 : .52} position={subject ? [0, 0, 0] : [2.82, -1.25, .75]} rotation={[.18, -.37, -.22]}>
            <group position-y={subject ? -.52 : 0}><Microcontroller /></group>
            {subject && <group position={[.45, 1.6, .15]} scale={.42} rotation-z={.16}><CodeSymbols outward /></group>}
          </group>
        )}
      </group>
    </group>
  );
}

export default function StudioScene({ lifecycle, ...props }: Props & { lifecycle: SceneLifecycle }) {
  return (
    <SceneCanvas lifecycle={lifecycle} orthographic camera={{ position: [0, 2.7, 10], zoom: 60 }}>
      <ambientLight intensity={1.45} />
      <directionalLight position={[-4, 6, 5]} intensity={3} />
      <directionalLight position={[5, 2, -3]} color={horizon.sky} intensity={3.5} />
      <Environment resolution={64}>
        <Lightformer position={[0, 4, 4]} scale={[7, 3, 1]} intensity={3} />
        <Lightformer position={[4, 1, 0]} scale={[3, 6, 1]} rotation-y={Math.PI / 2} color={horizon.ice} intensity={2} />
      </Environment>
      <Assembly {...props} />
    </SceneCanvas>
  );
}
