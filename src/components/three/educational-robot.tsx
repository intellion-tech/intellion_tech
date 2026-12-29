"use client";

import { horizon } from "@/config/horizon";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { createContext, useContext, useEffect, useLayoutEffect, useMemo, useRef, type ReactNode, type RefObject } from "react";
import { Color, MathUtils, type Group, MeshStandardMaterial, Object3D, type InstancedMesh } from "three";
import type { RobotPose } from "./use-robot-intro";

const PoseContext = createContext<RobotPose | null>(null);
const unlit = new Color("#20364B");
const sky = new Color(horizon.sky);
const orange = new Color(horizon.sunrise);

type Position = [number, number, number];

type AssemblyPartProps = {
  children: ReactNode;
  position: Position;
  offset: Position;
  delay?: number;
};

// The entrance changes opacity, so share finishes only within one mounted robot.
function makeFinishes() {
  return {
    silver: new MeshStandardMaterial({ color: "#B8C3D1", metalness: .8, roughness: .22, envMapIntensity: 1.15 }),
    white: new MeshStandardMaterial({ color: horizon.cloud, metalness: .09, roughness: .34, envMapIntensity: .85 }),
    dark: new MeshStandardMaterial({ color: "#20364B", metalness: .64, roughness: .32 }),
  };
}
const Finishes = createContext<ReturnType<typeof makeFinishes> | null>(null);

function Ceramic({ metal = false }: { metal?: boolean }) {
  const finishes = useContext(Finishes)!;
  return <primitive object={metal ? finishes.silver : finishes.white} attach="material" />;
}

function DarkMetal() {
  return <primitive object={useContext(Finishes)!.dark} attach="material" />;
}

function PoweredMaterial({
  color, intensity, metalness, roughness,
}: {
  color: Color;
  intensity: number;
  metalness: number;
  roughness: number;
}) {
  const pose = useContext(PoseContext);
  const material = useRef<MeshStandardMaterial>(null);
  const previous = useRef(-1);
  useFrame(() => {
    const power = pose?.current.power ?? 1;
    if (!material.current || power === previous.current) return;
    previous.current = power;
    material.current.color.lerpColors(unlit, color, power);
    material.current.emissiveIntensity = intensity * power;
  });

  return (
    <meshStandardMaterial
      ref={material}
      color={color}
      emissive={color}
      emissiveIntensity={intensity}
      metalness={metalness}
      roughness={roughness}
      toneMapped={color !== sky}
    />
  );
}

function BlueLight({ intensity = 2.4 }: { intensity?: number }) {
  return <PoweredMaterial color={sky} intensity={intensity * 0.31} metalness={0.15} roughness={0.24} />;
}

function AssemblyPart({
  children,
  position,
  offset,
  delay = 0,
}: AssemblyPartProps) {
  const ref = useRef<Group>(null);
  const pose = useContext(PoseContext);
  const settled = useRef(false);

  useFrame(() => {
    const part = ref.current;
    if (!part || !pose || (settled.current && pose.current.assembly === 1)) return;
    const { assembly } = pose.current;
    // Overlap the mechanical strokes and decelerate at the seated position.
    const start = delay * 0.5;
    const gap = 1 - MathUtils.smootherstep(assembly, start, start + 0.64);
    part.position.set(
      position[0] + offset[0] * gap,
      position[1] + offset[1] * gap,
      position[2] + offset[2] * gap,
    );
    settled.current = assembly === 1;
  });

  return (
    <group ref={ref} position={position}>
      {children}
    </group>
  );
}

const headBolts: Position[] = [-1, 1].map(side => [side * .494, -.344, .43]);
const bodyBolts: Position[] = [-1, 1].flatMap(side =>
  [.63, -.57].map((y): Position => [side * .62, y, .4]));
const vents: Position[] = [-1, 1].flatMap(side =>
  [0, 1, 2].map((line): Position => [side * .41, -.18 - line * .095, .562]));

function Hardware({ positions, vent = false }: { positions: Position[]; vent?: boolean }) {
  const mesh = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const part = new Object3D();
    if (!vent) part.rotation.x = Math.PI / 2;
    positions.forEach((position, index) => {
      part.position.set(...position);
      part.updateMatrix();
      mesh.current!.setMatrixAt(index, part.matrix);
    });
    mesh.current!.instanceMatrix.needsUpdate = true;
  }, [positions, vent]);

  return (
    <instancedMesh ref={mesh} args={[undefined, undefined, positions.length]} castShadow={!vent}>
      {vent ? <boxGeometry args={[.2, .025, .025]} /> : <cylinderGeometry args={[.042, .042, .028, 12]} />}
      <Ceramic metal />
    </instancedMesh>
  );
}

function Arm({ side, clock }: { side: -1 | 1; clock: RefObject<number> }) {
  const pose = useContext(PoseContext);
  const shoulder = useRef<Group>(null);
  const elbow = useRef<Group>(null);

  useFrame(() => {
    if (!shoulder.current || !elbow.current || !pose) return;
    const { gesture, wave, power, interactive } = pose.current;
    const rest = interactive ? .022 * Math.sin(clock.current * 1.45 + side * .25) : 0;
    const greeting = side === -1 ? gesture : 0;
    // The shoulder lifts first. Bend the forearm around the existing elbow pin.
    shoulder.current.rotation.z = side * (0.08 + power * 0.24 + greeting * 0.64 + rest);
    elbow.current.rotation.x = -0.95 * power + greeting * 0.7 + rest * 1.4;
    elbow.current.rotation.z = side * (power * 0.46 + greeting * 1.45 + wave * greeting);
  });

  return (
    <AssemblyPart
      position={[side * 1.02, 0.55, 0]}
      offset={[side * 0.48, -0.08, -0.3]}
      delay={0.5}
    >
      <group ref={shoulder} rotation={[0.06, 0, side * 0.08]}>
        <mesh castShadow>
          <sphereGeometry args={[0.35, 32, 20]} />
          <DarkMetal />
        </mesh>
        <mesh rotation={[0, Math.PI / 2, 0]} castShadow>
          <torusGeometry args={[0.265, 0.045, 10, 32]} />
          <Ceramic metal />
        </mesh>
        <RoundedBox
          args={[0.43, 0.86, 0.48]}
          radius={0.13}
          smoothness={3}
          position={[side * 0.12, -0.56, 0]}
          castShadow
        >
          <Ceramic />
        </RoundedBox>
        <RoundedBox args={[0.446, 0.064, 0.496]} radius={0.025} position={[side * 0.12, -0.39, 0]}>
          <PoweredMaterial color={orange} intensity={0} metalness={0.16} roughness={0.3} />
        </RoundedBox>
        <mesh position={[side * 0.15, -0.53, 0.255]}>
          <boxGeometry args={[0.18, 0.42, 0.035]} />
          <DarkMetal />
        </mesh>
        <mesh position={[side * 0.18, -1.04, 0]} castShadow>
          <sphereGeometry args={[0.25, 24, 16]} />
          <DarkMetal />
        </mesh>
        <mesh position={[side * 0.18, -1.04, 0.22]} rotation={[Math.PI / 2, 0, 0]}>
          <cylinderGeometry args={[0.115, 0.115, 0.1, 24]} />
          <PoweredMaterial color={orange} intensity={0} metalness={0.2} roughness={0.32} />
        </mesh>
        <group ref={elbow} position={[side * 0.18, -1.04, 0]}>
          <RoundedBox
            args={[0.46, 0.78, 0.5]}
            radius={0.12}
            smoothness={3}
            position={[side * 0.05, -0.44, 0.03]}
            castShadow
          >
            <Ceramic />
          </RoundedBox>
          <RoundedBox
            args={[0.38, 0.28, 0.4]}
            radius={0.08}
            smoothness={3}
            position={[side * 0.07, -0.94, 0.06]}
            castShadow
          >
            <DarkMetal />
          </RoundedBox>
          {[-0.12, 0, 0.12].map((finger) => (
            <RoundedBox
              key={finger}
              args={[0.085, 0.3, 0.12]}
              radius={0.035}
              smoothness={2}
              position={[side * 0.07 + finger, -1.18, 0.09]}
              rotation={[0.15, 0, finger * 1.45]}
              castShadow
            >
              <Ceramic metal />
            </RoundedBox>
          ))}
        </group>
      </group>
    </AssemblyPart>
  );
}

function Leg({ side }: { side: -1 | 1 }) {
  return (
    <AssemblyPart
      position={[side * 0.43, -0.92, 0]}
      offset={[side * 0.44, 0.12, 0.22]}
      delay={0.28}
    >
      <RoundedBox
        args={[0.55, 0.82, 0.62]}
        radius={0.14}
        smoothness={3}
        position={[0, -0.36, 0]}
        castShadow
      >
        <Ceramic />
      </RoundedBox>
      <mesh position={[0, -0.84, 0]} castShadow>
        <sphereGeometry args={[0.27, 24, 16]} />
        <DarkMetal />
      </mesh>
      <mesh position={[0, -0.84, 0.235]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.13, 0.13, 0.08, 24]} />
        <Ceramic metal />
      </mesh>
      <RoundedBox
        args={[0.5, 0.78, 0.54]}
        radius={0.12}
        smoothness={3}
        position={[0, -1.3, 0.01]}
        castShadow
      >
        <Ceramic />
      </RoundedBox>
      <mesh position={[0, -1.28, 0.3]}>
        <boxGeometry args={[0.23, 0.42, 0.045]} />
        <DarkMetal />
      </mesh>
      <mesh position={[0, -1.28, 0.33]}>
        <boxGeometry args={[0.13, 0.025, 0.025]} />
        <BlueLight intensity={1.4} />
      </mesh>
      <RoundedBox
        args={[0.66, 0.32, 0.98]}
        radius={0.12}
        smoothness={3}
        position={[0, -1.84, 0.18]}
        castShadow
      >
        <Ceramic />
      </RoundedBox>
      <mesh position={[0, -1.94, 0.43]}>
        <boxGeometry args={[0.52, 0.045, 0.52]} />
        <BlueLight intensity={1.1} />
      </mesh>
    </AssemblyPart>
  );
}

export function EducationalRobot({ pose }: { pose: RobotPose }) {
  const finishes = useMemo(() => makeFinishes(), []);
  useEffect(() => () => {
    for (const material of Object.values(finishes)) material.dispose();
  }, [finishes]);
  return (
    <PoseContext.Provider value={pose}>
      <Finishes.Provider value={finishes}>
        <RobotBody pose={pose} />
      </Finishes.Provider>
    </PoseContext.Provider>
  );
}

function Expression({ pose, clock }: { pose: RobotPose; clock: RefObject<number> }) {
  const eyes = useRef<Group>(null);
  const smile = useRef<Group>(null);

  useFrame(() => {
    const { power, interactive } = pose.current;
    // A quicker close and softer opening, with an occasional double blink.
    const phase = clock.current % 16;
    const offset = phase < 5 ? phase - 2.8 : phase < 7.6 ? phase - 7.4 :
      phase < 10 ? phase - 7.82 : phase - 13.1;
    const blink = interactive ? MathUtils.smootherstep(Math.abs(offset), 0, offset < 0 ? .085 : .15) : 1;
    if (eyes.current) eyes.current.scale.y = 0.07 + 0.93 * power * blink;
    if (smile.current) smile.current.scale.setScalar(pose.current.smile);
  });

  return (
    <group position={[0, 0, 0.605]}>
      <group ref={eyes} position={[0, 0.07, 0]}>
        {[-1, 1].map((side) => (
          <group key={side} position={[side * 0.247, 0, 0]}>
            <mesh scale={[1, 1.1, 0.3]}>
              <sphereGeometry args={[0.118, 32, 20]} />
              <BlueLight intensity={2.6} />
            </mesh>
            <mesh position={[0, 0.009, 0.032]} scale={[1, 1.1, 0.34]}>
              <sphereGeometry args={[0.084, 32, 20]} />
              <meshStandardMaterial color="#04152C" metalness={0.32} roughness={0.16} />
            </mesh>
            <mesh position={[-0.029, 0.043, 0.06]}>
              <sphereGeometry args={[0.027, 16, 12]} />
              <meshBasicMaterial color={horizon.cloud} />
            </mesh>
            <mesh position={[0.036, -0.018, 0.059]}>
              <sphereGeometry args={[0.012, 12, 8]} />
              <meshBasicMaterial color={horizon.ice} />
            </mesh>
          </group>
        ))}
      </group>
      <group ref={smile} position={[0, -0.074, 0]}>
        <mesh rotation={[0, 0, -2.52]}>
          <torusGeometry args={[0.127, 0.017, 10, 36, 1.9]} />
          <BlueLight intensity={2.4} />
        </mesh>
        {[-1, 1].map((side) => (
          <group key={side}>
            <mesh position={[side * 0.103, -0.074, 0]}>
              <sphereGeometry args={[0.017, 12, 8]} />
              <BlueLight />
            </mesh>
            <mesh position={[side * 0.34, -0.037, 0]} scale={[1, 0.35, 0.28]}>
              <sphereGeometry args={[0.059, 16, 12]} />
              <PoweredMaterial color={orange} intensity={0.7} metalness={0} roughness={0.4} />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

function RobotBody({ pose }: { pose: RobotPose }) {
  const root = useRef<Group>(null);
  const head = useRef<Group>(null);
  const chest = useRef<Group>(null);

  const clock = useRef(0);
  const upperBody = useRef<Group>(null);
  useFrame((_, elapsed) => {
    const delta = Math.min(elapsed, .05);
    const { interactive, power, gesture, framing, guide, lookX, lookY } = pose.current;
    if (!interactive) {
      if (root.current) root.current.rotation.y = -0.07 * framing;
      if (upperBody.current) upperBody.current.position.y = 0;
      clock.current = 0;
      head.current?.rotation.set(0.08 * (1 - power) - 0.055 * gesture, 0.09 * gesture, -0.095 * gesture);
      return;
    }
    clock.current += delta;
    const time = clock.current;
    const breath = Math.sin(time * 1.45);
    const attention = 1 - guide;
    if (upperBody.current) upperBody.current.position.y = breath * .028;
    if (root.current) {
      root.current.rotation.y = MathUtils.damp(
        root.current.rotation.y,
        -0.07 + lookX * attention * .052 - guide * 0.32,
        2.5,
        delta,
      );
    }
    if (head.current) {
      head.current.rotation.x = MathUtils.damp(
        head.current.rotation.x,
        -lookY * attention * .15 + breath * .014 - gesture * .052,
        4,
        delta,
      );
      head.current.rotation.y = MathUtils.damp(
        head.current.rotation.y,
        lookX * attention * .36 - guide * .14 + gesture * .09,
        4,
        delta,
      );
      head.current.rotation.z = MathUtils.damp(
        head.current.rotation.z,
        -.025 - lookX * attention * .045 - gesture * .07 + Math.sin(time * .69) * .018,
        4,
        delta,
      );
    }
    if (chest.current) {
      const pulse = 1 + Math.sin(time * 1.7) * 0.025;
      chest.current.scale.setScalar(pulse);
    }
  }, -1);

  return (
    <group ref={root} name="Intellion educational robot" rotation={[0, -0.2, 0]}>
      <group ref={upperBody}>
        <AssemblyPart position={[0, 2.16, 0]} offset={[0, 0.45, -0.35]} delay={0.72}>
          <group ref={head} scale={[2.1, 2.18, 1.45]} name="Cursor responsive robot head">
            <RoundedBox args={[1.46, 1.02, 1.04]} radius={0.42} smoothness={6} castShadow>
              <Ceramic />
            </RoundedBox>
            <RoundedBox
              args={[1.22, 0.76, 0.52]}
              radius={0.255}
              smoothness={6}
              position={[0, 0.004, 0.333]}
            >
              <meshStandardMaterial color="#081E38" metalness={0.24} roughness={0.22} />
            </RoundedBox>
            <Hardware positions={headBolts} />
            <Expression clock={clock} pose={pose} />
            {([-1, 1] as const).map((side) => (
              <group key={side}>
                <mesh
                  position={[side * 0.739, 0, 0]}
                  rotation={[0, 0, Math.PI / 2]}
                  castShadow
                >
                  <cylinderGeometry args={[0.25, 0.25, 0.18, 32]} />
                  <Ceramic metal />
                </mesh>
                <mesh position={[side * 0.84, 0, 0]} rotation={[0, Math.PI / 2, 0]}>
                  <torusGeometry args={[0.15, 0.028, 10, 28]} />
                  <BlueLight intensity={1.8} />
                </mesh>
              </group>
            ))}
            <mesh position={[0, 0.56, 0]} castShadow>
              <cylinderGeometry args={[0.024, 0.031, 0.17, 16]} />
              <Ceramic metal />
            </mesh>
            <mesh position={[0, 0.67, 0]}>
              <sphereGeometry args={[0.064, 24, 16]} />
              <PoweredMaterial color={orange} intensity={0.55} metalness={0} roughness={1} />
            </mesh>
            <RoundedBox
              args={[0.62, 0.055, 0.52]}
              radius={0.025}
              smoothness={2}
              position={[0, 0.505, -0.05]}
            >
              <Ceramic metal />
            </RoundedBox>
          </group>
        </AssemblyPart>

        <AssemblyPart position={[0, 1.03, 0]} offset={[0, 0.4, 0]} delay={0.55}>
          <mesh castShadow>
            <cylinderGeometry args={[0.27, 0.32, 0.42, 24]} />
            <DarkMetal />
          </mesh>
          {[0.1, 0.21].map((y) => (
            <mesh key={y} position={[0, y, 0]}>
              <torusGeometry args={[0.285, 0.025, 8, 28]} />
              <Ceramic metal />
            </mesh>
          ))}
          <mesh position={[0, 0.06, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.29, 0.025, 8, 28]} />
            <BlueLight intensity={1.2} />
          </mesh>
        </AssemblyPart>

        <AssemblyPart position={[0, 0.1, 0]} offset={[0, 0, -0.8]} delay={0.12}>
          <RoundedBox args={[1.56, 1.66, 0.92]} radius={0.23} smoothness={5} castShadow>
            <Ceramic />
          </RoundedBox>
          <RoundedBox
            args={[1.18, 1.08, 0.13]}
            radius={0.16}
            smoothness={4}
            position={[0, 0.1, 0.49]}
          >
            <DarkMetal />
          </RoundedBox>
          <group ref={chest} position={[0, 0.18, 0.6]}>
            <mesh rotation={[Math.PI / 2, 0, 0]}>
              <cylinderGeometry args={[0.35, 0.35, 0.08, 40]} />
              <Ceramic metal />
            </mesh>
            <mesh position={[0, 0, 0.065]}>
              <torusGeometry args={[0.245, 0.035, 12, 40]} />
              <BlueLight intensity={2.6} />
            </mesh>
            <mesh position={[0, 0, 0.07]}>
              <icosahedronGeometry args={[0.14, 2]} />
              <BlueLight intensity={2.2} />
            </mesh>
          </group>
          <Hardware positions={bodyBolts} />
          <Hardware positions={vents} vent />
          {([-1, 1] as const).map((side) => (
            <group key={side}>
              <mesh position={[side * 0.47, -0.61, 0.46]}>
                <boxGeometry args={[0.16, 0.035, 0.035]} />
                <PoweredMaterial color={orange} intensity={0} metalness={0} roughness={1} />
              </mesh>
            </group>
          ))}
          <RoundedBox
            args={[0.76, 0.23, 0.65]}
            radius={0.08}
            smoothness={3}
            position={[0, -0.9, 0]}
            castShadow
          >
            <DarkMetal />
          </RoundedBox>
        </AssemblyPart>

        <Arm clock={clock} side={-1} />
        <Arm clock={clock} side={1} />
      </group>
      <group scale={[1, 0.67, 1]} position={[0, -0.304, 0]}>
        <Leg side={-1} />
        <Leg side={1} />
      </group>
    </group>
  );
}
