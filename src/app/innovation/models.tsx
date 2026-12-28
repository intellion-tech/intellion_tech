"use client";

import { createContext, useContext, useRef, type ReactNode } from "react";
import { useFrame } from "@react-three/fiber";
import { MathUtils, type Group, type MeshBasicMaterial } from "three";
import { Block } from "@/components/three/program-scene";
import { RoverWheel, UltrasonicLens } from "@/components/three/journey-scene";
import { horizon } from "@/config/horizon";

type XYZ = [number, number, number];
export const Motion = createContext({ current: { spread: 0, time: 0 } });
const { sky, sunrise, ocean, cloud, royal, amber } = horizon;
const silver = "#bdd1ec", steel = "#536d96", navy = "#142b51";
const sides = [-1, 1];
const half = Math.PI / 2;

function Split({ by, children, delay = 0 }: { by: XYZ; children: ReactNode; delay?: number }) {
  const group = useRef<Group>(null);
  const motion = useContext(Motion);
  useFrame(() => {
    const k = MathUtils.smoothstep(motion.current.spread, delay, delay + .65);
    group.current!.position.set(by[0] * k, by[1] * k, by[2] * k);
  }, -1);
  return <group ref={group}>{children}</group>;
}

function Anchor({ id, at }: { id: number; at: XYZ }) {
  return <object3D name={"part-" + id} position={at} />;
}

function Box({ at, size, color = silver }: { at: XYZ; size: XYZ; color?: string }) {
  return (
    <mesh position={at}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} metalness={.32} roughness={.38} />
    </mesh>
  );
}

function Drum({ at, r, h, color = silver, axis = "y" }: {
  at: XYZ; r: number; h: number; color?: string; axis?: "x" | "y" | "z";
}) {
  return (
    <mesh position={at} rotation={[axis === "z" ? half : 0, 0, axis === "x" ? half : 0]}>
      <cylinderGeometry args={[r, r, h, 28]} />
      <meshStandardMaterial color={color} metalness={.58} roughness={.29} />
    </mesh>
  );
}

function Strip({ at, size, color = sky }: { at: XYZ; size: XYZ; color?: string }) {
  return <mesh position={at}><boxGeometry args={size} /><meshBasicMaterial color={color} /></mesh>;
}

function Controller({ id }: { id: number }) {
  return (
    <group>
      <Block position={[0,0,0]} size={[1.62,.11,1.08]} color={royal} radius={.04} />
      <Box at={[.05,.12,0]} size={[.78,.13,.34]} color={ocean} />
      <Box at={[-.7,.16,0]} size={[.35,.24,.37]} />
      {sides.map(s => (
        <group key={s}>
          <Box at={[0,.12,s*.45]} size={[1.33,.16,.11]} color={navy} />
          <Strip at={[0,.21,s*.45]} size={[1.2,.015,.035]} color={amber} />
          {[-.23,0,.23].map(x => <Box key={x} at={[x,.1,s*.24]} size={[.065,.05,.16]} />)}
        </group>
      ))}
      <Strip at={[.62,.08,0]} size={[.095,.04,.15]} />
      <Anchor id={id} at={[0,.2,0]} />
    </group>
  );
}

function Scanner() {
  const head = useRef<Group>(null);
  const motion = useContext(Motion);
  useFrame(() => {
    head.current!.rotation.y = Math.sin(motion.current.time * 1.3) * .45 * (1 - motion.current.spread);
  }, -1);
  return (
    <group ref={head} position={[0,.84,.72]}>
      <Block position={[0,0,0]} size={[2.53,1.18,.94]} radius={.2} color={cloud} />
      <Block position={[0,0,.44]} size={[2.39,1.04,.18]} radius={.09} color={royal} />
      <Block position={[0,.59,0]} size={[.74,.055,.48]} radius={.02} color={steel} />
      <Strip at={[0,.62,0]} size={[.53,.025,.14]} />
      {sides.map(s => (
        <group key={s}>
          <group position={[s*.58,0,.66]} scale={.92}><UltrasonicLens /></group>
          <Drum axis="x" at={[s*1.26,0,0]} r={.28} h={.1} color={steel} />
          <Drum axis="x" at={[s*1.33,0,0]} r={.16} h={.06} color={sunrise} />
        </group>
      ))}
      <Anchor id={0} at={[-.58,0,.95]} />
    </group>
  );
}

export function Car() {
  return (
    <group>
      <Block position={[0,-.56,0]} size={[2.45,.65,3.22]} radius={.21} />
      <Block position={[0,-.27,0]} size={[2.41,.18,3.2]} color={royal} />
      <Block position={[0,-.57,1.59]} size={[1.78,.34,.12]} color={ocean} />
      <Strip at={[0,-.57,1.66]} size={[1.25,.09,.025]} />
      <Strip at={[0,-.34,1.607]} size={[2.13,.023,.02]} />
      {sides.map(s => (
        <group key={s}>
          <Box at={[s*1.22,-.54,0]} size={[.09,.41,.94]} color={navy} />
          <Strip at={[s*1.27,-.48,0]} size={[.015,.07,.56]} />
          <Box at={[s*.77,-.155,1.31]} size={[.65,.04,.23]} color={navy} />
          <Strip at={[s*.77,-.13,1.31]} size={[.44,.01,.063]} />
          <Drum at={[s*1.04,-.155,-1.34]} r={.079} h={.065} />
        </group>
      ))}
      <Drum at={[0,.04,.72]} r={.43} h={.44} color={navy} />
      <Drum at={[0,.16,.72]} r={.44} h={.075} color={sky} />
      <Split by={[0,1.22,.12]}><Scanner /></Split>
      <Split by={[.35,1.6,-.84]} delay={.09}>
        <group position={[0,.08,-.77]}><Controller id={1} /></group>
      </Split>
      <Split by={[-1.02,.54,.85]} delay={.22}>
        <group position={[-.83,-.08,.4]}>
          <Strip at={[0,.092,.59]} size={[.36,.02,.07]} color={amber} />
          <Box at={[0,0,0]} size={[.57,.16,1.3]} color={navy} />
          {[-.42,-.21,0,.21,.42].map(z => <Box key={z} at={[0,.15,z]} size={[.48,.2,.08]} color={steel} />)}
          <Anchor id={2} at={[0,.26,0]} />
        </group>
      </Split>
      {sides.map(s => (
        <group key={s}>
          <Strip at={[s*1.04,-.47,1.61]} size={[.2,.11,.035]} color={sunrise} />
          <Split by={[s*1.16,-.23,-.18]} delay={.23}>
            {[-1,1].map(z => (
              <group key={z} position={[s*1.37,-.91,z]} rotation-y={s*half}>
                <RoverWheel />
                {s === 1 && z === 1 && <Anchor id={3} at={[0,0,.44]} />}
              </group>
            ))}
          </Split>
          <Split by={[s*.23,-.57,.26]} delay={.32}>
            {[-1,1].map(z => (
              <group key={z} position={[s*.79,-.91,z]}>
                <Drum at={[0,0,0]} r={.28} h={.72} axis="x" />
                <Drum at={[s*.26,0,0]} r={.29} h={.16} axis="x" color={sunrise} />
                <Drum at={[s*.5,0,0]} r={.1} h={.34} axis="x" color={steel} />
                {s === -1 && z === 1 && <Anchor id={4} at={[0,0,.28]} />}
              </group>
            ))}
          </Split>
        </group>
      ))}
      <Split by={[0,-1.75,.04]} delay={.12}>
        <Block position={[0,-1,0]} size={[1.94,.49,1.15]} color={navy} />
        {sides.map(s => <Drum key={s} at={[0,-1,s*.26]} axis="x" r={.22} h={2.02} color={royal} />)}
        <Strip at={[0,-1,.58]} size={[1.37,.07,.03]} color={amber} />
        <Box at={[1.02,-1,0]} size={[.09,.42,.98]} color={sunrise} />
        <Anchor id={5} at={[.37,-1,.54]} />
      </Split>
    </group>
  );
}

function Hinge() {
  return (
    <group>
      <Drum at={[0,0,0]} axis="z" r={.42} h={.8} color={navy} />
      {sides.map(s => (
        <group key={s}>
          <Drum at={[0,0,s*.42]} axis="z" r={.33} h={.1} />
          <Drum at={[0,0,s*.5]} axis="z" r={.23} h={.075} color={royal} />
          <Drum at={[0,0,s*.55]} axis="z" r={.1} h={.05} color={sunrise} />
        </group>
      ))}
    </group>
  );
}

export function Arm() {
  const base = useRef<Group>(null);
  const elbow = useRef<Group>(null);
  const jaws = useRef<Group>(null);
  const motion = useContext(Motion);
  useFrame(() => {
    const t = motion.current.time;
    const k = 1 - motion.current.spread;
    base.current!.rotation.y = Math.sin(t * .86) * .48 * k;
    elbow.current!.rotation.z = -2.12 + Math.sin(t * 1.72) * .26 * k;
    jaws.current!.scale.x = .82 + Math.sin(t * 1.72) * .18 * k;
  }, -1);
  return (
    <group position={[-.43,-1.9,0]}>
      <Drum at={[0,0,0]} r={1.1} h={.32} color={navy} />
      <Drum at={[0,.17,0]} r={1.06} h={.08} color={sky} />
      <Split by={[-.68,.06,.74]} delay={.26}>
        <group position={[-.18,.27,.83]} scale={.65}><Controller id={4} /></group>
      </Split>
      <Split by={[0,.5,0]} delay={.3}>
        <group ref={base}>
          <Drum at={[0,.32,0]} r={.83} h={.25} />
          <Drum at={[0,.53,0]} r={.64} h={.24} color={royal} />
          <Anchor id={3} at={[.73,.34,.31]} />
          <group position={[0,.94,0]} rotation-z={.42}>
            <Hinge />
            <Block position={[0,1.02,0]} size={[.56,1.94,.55]} radius={.13} />
            <Strip at={[0,1,.28]} size={[.11,1.4,.02]} color={royal} />
            <Split by={[-.3,0,.75]} delay={.16}>
              <Block position={[0,.46,.34]} size={[.53,.78,.24]} color={navy} />
              <Drum at={[0,.42,.48]} axis="z" h={.1} r={.17} color={sunrise} />
              <Anchor id={2} at={[0,.42,.54]} />
            </Split>
            <Split by={[0,.6,0]} delay={.1}>
              <group position={[0,2.01,0]} ref={elbow}>
                <Hinge />
                <Anchor id={0} at={[0,0,.56]} />
                <Block position={[0,1.14,0]} size={[.48,2.19,.54]} radius={.1} color={royal} />
                {sides.map(s => <Box key={s} at={[0,1.17,s*.28]} size={[.23,1.52,.07]} />)}
                <group position={[0,2.3,0]} rotation-z={-1.29}>
                  <group scale={.75}><Hinge /></group>
                  <Split by={[0,.71,0]}>
                    <Block position={[0,.43,0]} size={[1.05,.25,.43]} color={navy} />
                    <group ref={jaws}>
                      {sides.map(s => <group key={s}>
                        <Block position={[s*.46,.83,0]} size={[.19,.78,.31]} />
                        <Box at={[s*.33,1.16,0]} size={[.3,.21,.3]} color={sunrise} />
                      </group>)}
                      <Anchor id={1} at={[.44,.88,.12]} />
                    </group>
                  </Split>
                </group>
              </group>
            </Split>
          </group>
        </group>
      </Split>
    </group>
  );
}

function Lamp({ index, other }: { index: number; other: boolean }) {
  const light = useRef<MeshBasicMaterial>(null);
  const motion = useContext(Motion);
  useFrame(() => {
    const t = (motion.current.time + (other ? 5 : 0)) % 10;
    const active = t < 3 ? 2 : t < 4 ? 1 : 0;
    light.current!.color.set(index === active ? ["#ff3933", amber, "#34ed98"][index] : "#2e4361");
  }, -1);
  return (
    <group position={[0,1.76 - index * .46,.25]}>
      <Drum at={[0,0,0]} r={.215} h={.09} color={steel} axis="z" />
      <mesh position-z={.053}>
        <circleGeometry args={[.175,24]} />
        <meshBasicMaterial ref={light} />
      </mesh>
    </group>
  );
}

export function Crossing() {
  return (
    <group position={[0,-.74,0]}>
      <Block position={[0,-.24,0]} size={[4.8,.35,4.8]} color={navy} radius={.15} />
      <Box at={[0,-.065,0]} size={[4.71,.09,4.71]} color={steel} />
      <Anchor id={3} at={[0,.04,.55]} />
      {[0,1,2,3].map(i => (
        <group key={i} rotation-y={i*half}>
          <Box at={[1.62,0,1.62]} size={[1.45,.12,1.45]} />
          <Box at={[0,0,1.6]} size={[1.8,.06,1.48]} color={ocean} />
          <Box at={[0,.04,1.95]} size={[.044,.02,.64]} color={amber} />
          {[-.64,-.32,0,.32,.64].map(x => <Box key={x} at={[x,.042,1.22]} size={[.16,.02,.4]} color={cloud} />)}
        </group>
      ))}
      <Box at={[0,0,0]} size={[1.82,.061,1.82]} color={ocean} />
      {sides.map(s => (
        <group key={s} position={[s*1.32,0,-1.24]} rotation-y={s*-.42}>
          <Drum at={[0,.51,0]} h={.98} r={.079} />
          <Drum at={[0,.14,0]} h={.17} r={.29} color={royal} />
          <Split by={[s*.25,1.02,0]}>
            <Block position={[0,1.31,0]} size={[.76,1.66,.4]} color={amber} radius={.12} />
            <Block position={[0,1.31,.16]} size={[.64,1.55,.18]} color={ocean} />
            {[0,1,2].map(index => <Lamp key={index} index={index} other={s === 1} />)}
            {s === -1 && <Anchor id={0} at={[0,1.31,.32]} />}
          </Split>
        </group>
      ))}
      <Split by={[-.25,.85,.4]} delay={.16}>
        <group position={[-1.6,.13,1.6]} scale={.78}><Controller id={2} /></group>
      </Split>
      <Split by={[0,.54,0]} delay={.35}>
        {[sky,sunrise,royal].map((color, i) => (
          <group key={color} position={[0,.08 + i*.012,0]}>
            <Strip at={[.2,.02,1.74 + i*.16]} size={[2.48 + i*.32,.06,.06]} color={color} />
            <Strip at={[1.41 + i*.16,.02,.45]} size={[.06,.06,2.64 + i*.32]} color={color} />
            <Strip at={[-1.5 - i*.12,.02,.18]} size={[.06,.06,2.5]} color={color} />
          </group>
        ))}
        <Anchor id={1} at={[1.58,.13,0]} />
      </Split>
    </group>
  );
}
