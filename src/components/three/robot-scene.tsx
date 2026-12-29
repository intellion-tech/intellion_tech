"use client";

import { horizon } from "@/config/horizon";
import { Environment, Lightformer } from "@react-three/drei";
import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import { type Group, type Mesh, type Material, type SpotLight, MathUtils } from "three";
import { EducationalRobot } from "@/components/three/educational-robot";
import { EnergyPortal } from "./energy-portal";
import type { RobotPose } from "./use-robot-intro";

type StageProps = {
  pose: RobotPose;
};

function Stage({ pose }: StageProps) {
  const light = useRef<SpotLight>(null);
  const lastGuide = useRef(-1);

  useFrame(({ camera }) => {
    if (pose.current.interactive && lastGuide.current === pose.current.guide) return;
    const { assembly, power, framing, interactive, guide } = pose.current;
    const distance = 1 - MathUtils.smootherstep(assembly, 0, 1);
    // Leave room below the platform rim and above the unseated antenna.
    camera.position.set(
      0.38 * (1 - framing) - guide * 0.55,
      0.57 + 0.3 * distance,
      11.95 + 1.2 * distance + 0.24 * framing + guide * 0.45,
    );
    camera.lookAt(0, 0.25 * distance + 0.73, 0);
    if (light.current) light.current.intensity = 14 + 28 * power + 14 * guide;
    lastGuide.current = interactive ? guide : -1;
  });

  return (
    <spotLight
      ref={light}
      position={[-4, 2, 4]}
      intensity={42}
      angle={0.5}
      penumbra={0.8}
      distance={15}
      color={horizon.sky}
    />
  );
}

// Apply the existing entrance fade only to the robot so the stage can start first.
function RobotEntrance({ pose }: { pose: RobotPose }) {
  const group = useRef<Group>(null);
  const materials = useRef(new Set<Material>());
  const revealed = useRef(false);

  useFrame(() => {
    const opacity = pose.current.reveal;
    if (!group.current || (revealed.current && opacity === 1)) return;
    revealed.current = false;
    group.current.visible = opacity > 0;
    if (!opacity) return;
    if (opacity < 1 && !materials.current.size) {
      group.current.traverse((child) => {
        const mesh = child as Mesh;
        if (mesh.isMesh && !Array.isArray(mesh.material) && !mesh.material.transparent) {
          materials.current.add(mesh.material);
        }
      });
    }
    for (const material of materials.current) {
      material.transparent = opacity < 1;
      material.opacity = opacity;
    }
    revealed.current = opacity === 1;
  });

  return (
    <group ref={group}>
      <EducationalRobot pose={pose} />
    </group>
  );
}

export default function RobotScene({
  paused, lifecycle,
  ...stage
}: StageProps & { paused: boolean; lifecycle: SceneLifecycle }) {
  return (
    <SceneCanvas
      lifecycle={lifecycle}
      shadows="percentage"
      dpr={[1, 1.25]}
      resize={{ offsetSize: true }}
      frameloop={paused ? "demand" : "always"}
      camera={{ position: [0, 0, 11.65], fov: 35, near: 0.1, far: 60 }}
      role="img"
      aria-label="Interactive three-dimensional Intellion educational robot. Move your cursor to guide its head."
      data-engine="three-js"
      onCreated={({ gl }) => {
        gl.setClearColor(horizon.ocean, 0);
        gl.domElement.dataset.renderer = "webgl";
      }}
    >
      <ambientLight intensity={0.62} />
      <hemisphereLight args={[horizon.ice, horizon.ocean, 0.85]} />
      <directionalLight
        position={[4, 6, 5]}
        intensity={2.6}
        color={horizon.cloud}
        castShadow
        shadow-mapSize-width={512}
        shadow-mapSize-height={512}
        shadow-camera-near={0.5}
        shadow-camera-far={18}
        shadow-camera-left={-4}
        shadow-camera-right={4}
        shadow-camera-top={5}
        shadow-camera-bottom={-4}
        shadow-bias={-0.0004}
        shadow-normalBias={.018}
        shadow-radius={2}
      />
      <Stage {...stage} />
      <Environment resolution={128}>
        <Lightformer
          form="rect"
          intensity={2.4}
          color={horizon.cloud}
          scale={[5, 5, 1]}
          position={[-3, 4, 4]}
          rotation={[0, Math.PI / 4, 0]}
        />
        <Lightformer
          form="rect"
          intensity={2.25}
          color={horizon.sky}
          scale={[1.5, 6, 1]}
          position={[4, 1, 2]}
          rotation={[0, -Math.PI / 3, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.2}
          color={horizon.ice}
          scale={[4, 2, 1]}
          position={[0, 5, -3]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.3}
          color={horizon.amber}
          scale={[1.5, 4, 1]}
          position={[3, 1, -2]}
          rotation={[0, -Math.PI * 0.72, 0]}
        />
      </Environment>
      <EnergyPortal pose={stage.pose} />
      <RobotEntrance pose={stage.pose} />
    </SceneCanvas>
  );
}
