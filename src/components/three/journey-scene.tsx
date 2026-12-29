"use client";

import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import { MathUtils, type Group } from "three";
import { useEffect, useRef, type ReactNode } from "react";
import { horizon } from "@/config/horizon";
import { stops } from "@/data/learning-journey";
import { Block, networkLayers } from "./program-scene";
import type { JourneyState } from "./journey-experience";

type Point = [number, number, number];
const { sunrise, sky, royal, ocean, cloud, ice, amber } = horizon;
const blue = "#1244ca", dark = "#081935", metal = "#97b1d3";
const sides = [-1, 1];
const half = Math.PI / 2;

function Ball({ at, r, color, lit = false }: { at: Point; r: number; color: string; lit?: boolean }) {
  return (
    <mesh position={at}>
      <sphereGeometry args={[r, 24, 16]} />
      <meshStandardMaterial color={color} roughness={.2} metalness={.3} emissive={color} emissiveIntensity={lit ? .7 : .035} />
    </mesh>
  );
}

function Disc({ at, r, depth, color }: { at: Point; r: number; depth: number; color: string }) {
  return (
    <mesh position={at} rotation={[half, 0, 0]}>
      <cylinderGeometry args={[r, r, depth, 32]} />
      <meshStandardMaterial color={color} metalness={.35} roughness={.32} />
    </mesh>
  );
}

// Parts share a damped transform. Demand rendering stops as soon as they settle.
function Motion({ open, offset = [0,0,0], turn = 0, zoom = 1, children, initial = 0 }: {
  open: boolean; offset?: Point; turn?: number; zoom?: number; children: ReactNode; initial?: number;
}) {
  const group = useRef<Group>(null);
  const value = useRef(initial);
  useFrame(({ invalidate }, delta) => {
    const target = Number(open);
    const n = MathUtils.damp(value.current, target, 9, Math.min(delta, .04));
    value.current = Math.abs(target - n) < .001 ? target : n;
    const t = value.current;
    const obj = group.current!;
    obj.position.set(offset[0]*t, offset[1]*t, offset[2]*t);
    obj.scale.setScalar(1 + (zoom-1)*t);
    obj.rotation.y = turn*t;
    if (t !== target) invalidate();
  });
  return <group ref={group}>{children}</group>;
}

function Core({ open }: { open: boolean }) {
  return (
    <group rotation={[.43, -.64, -.09]}>
      <Ball at={[0,0,0]} r={.96} color={amber} lit />
      {sides.map(side => (
        <Motion key={side} open={open} offset={[0,side*.62,0]}>
          <Block position={[0,side*.73,0]} size={[2.68,1.24,2.68]} color={blue} radius={.24} />
          <Block position={[0,side*.11,0]} size={[2.45,.14,2.45]} color={sky} />
          <Block position={[0,side*1.36,0]} size={[2.12,.08,2.12]} color={ocean} radius={.035} />
          <Block position={[0,side*1.43,0]} size={[1.54,.12,1.54]} color={sky} />
          <Block position={[0,side*1.5,0]} size={[1.18,.06,1.18]} color={ice} radius={.03} />
          {sides.map(x => (
            <Block key={x} position={[x*.9,side*.75,1.339]} size={[.15,.15,.045]} color={cloud} radius={.02} />
          ))}
          {[-.68,-.23,.23,.68].map(z => (
            <Block key={z} position={[1.34,side*.74,z]} size={[.08,.51,.18]} color={side === 1 ? sky : dark} radius={.04} />
          ))}
        </Motion>
      ))}
      <group rotation={[-.74,.18,.28]}>
        <mesh>
          <torusGeometry args={[2.27,.036,10,96]} />
          <meshStandardMaterial color={royal} />
        </mesh>
        <Ball at={[2.27,0,0]} r={.2} color={sunrise} />
        <Ball at={[-2.27,0,0]} r={.13} color={sky} />
      </group>
    </group>
  );
}

function Network({ open }: { open: boolean }) {
  return (
    <group rotation={[.1,-.32,-.09]} scale={.94}>
      {networkLayers.map((layer, i) => layer.map((p, j) => {
        const hot = open && j === 1;
        return (
          <group key={p.join()}>
            {networkLayers[i + 1]?.map((q, k) => {
              const dx = q[0]-p[0], dy = q[1]-p[1];
              const traced = hot && k === 1;
              return (
                <mesh key={k} position={[p[0]+dx/2,p[1]+dy/2,0]} rotation={[0,0,-Math.atan2(dx,dy)]}>
                  <cylinderGeometry args={[traced ? .07 : .028,traced ? .07 : .028,Math.hypot(dx,dy),8]} />
                  <meshBasicMaterial color={traced ? sunrise : "#699eea"} />
                </mesh>
              );
            })}
            <group position={p}>
              <Motion open={hot} zoom={1.25}>
                <Ball at={[0,0,0]} r={i === 2 ? .39 : .33} color={hot ? sunrise : [sky,blue,sunrise][i]} lit={hot} />
              </Motion>
            </group>
          </group>
        );
      }))}
    </group>
  );
}

function Chip({ open }: { open: boolean }) {
  return (
    <group rotation={[.53,-.58,.05]} position={[0,-.72,0]} scale={.94}>
      <Block position={[0,0,0]} size={[4,.21,3.15]} color={blue} radius={.09} />
      <Block position={[0,-.14,0]} size={[3.95,.09,3.1]} color={dark} radius={.04} />
      <Block position={[0,.13,0]} size={[2.15,.07,1.8]} color={ocean} radius={.03} />
      {sides.map(s => (
        <group key={s}>
          {[-1,-.5,0,.5,1].map(z => (
            <group key={z}>
              <Block position={[s*1.25,.12,z]} size={[.9,.03,.07]} color={sky} radius={.01} />
              <Ball at={[s*1.71,.14,z]} r={.115} color={amber} />
            </group>
          ))}
          <Block position={[0,.22,s*1.25]} size={[2.3,.23,.29]} color={dark} />
          <Block position={[0,.34,s*1.25]} size={[1.87,.05,.11]} color={sunrise} radius={.02} />
        </group>
      ))}
      <Motion open={open} offset={[0,-1.28,0]}>
        <Block position={[0,1.72,0]} size={[2.1,.42,1.72]} color={dark} radius={.1} />
        <Block position={[0,1.95,0]} size={[1.65,.08,1.32]} color={metal} radius={.04} />
        <Block position={[0,2.02,0]} size={[1.3,.1,1]} color={blue} radius={.04} />
        <Block position={[0,2.08,0]} size={[.61,.04,.48]} color={sky} radius={.02} />
        {sides.map(s => [-.8,-.4,0,.4,.8].map(x => (
          <Block key={s*x+":"+s} position={[x,1.54,s*.94]} size={[.16,.4,.24]} color={amber} />
        )))}
      </Motion>
    </group>
  );
}

export function RoverWheel({ rover = true }: { rover?: boolean }) {
  return (
    <>
      <Disc at={[0,0,0]} r={.76} depth={.54} color={dark} />
      <Disc at={[0,0,.28]} r={.55} depth={.07} color={rover ? sunrise : blue} />
      <Disc at={[0,0,.34]} r={.34} depth={.1} color={ice} />
      <Disc at={[0,0,.41]} r={.17} depth={.07} color={ocean} />
      <mesh position={[0,0,.2]}>
        <torusGeometry args={[.66,.07,8,32]} />
        <meshStandardMaterial color={ocean} />
      </mesh>
    </>
  );
}

export function UltrasonicLens() {
  return (
    <>
      <Disc at={[0,0,0]} r={.5} depth={.46} color={metal} />
      <Disc at={[0,0,.23]} r={.41} depth={.05} color={dark} />
      <Disc at={[0,0,.27]} r={.27} depth={.04} color={royal} />
      <Ball at={[0,0,.29]} r={.18} color={sky} lit />
    </>
  );
}

function Wheels({ rover, open }: { rover: boolean; open: boolean }) {
  return sides.map(s => (
    <Motion key={s} open={open} offset={[s*.47,-.15,0]}>
      {(rover ? [-.93,.93] : [0]).map(z => (
        <group key={z} position={[s*1.32,-.96,z]} rotation={[0,s*half,0]}>
          <RoverWheel rover={rover} />
        </group>
      ))}
    </Motion>
  ));
}

function Bot({ open, rover = false }: { open: boolean; rover?: boolean }) {
  return (
    <group rotation={[.27,rover ? -.65 : -.44,0]} scale={rover ? .93 : 1} position={[0,rover ? .25 : -.14,0]}>
      <Block position={[0,-.76,0]} size={[2.38,.92,rover ? 3.1 : 2]} radius={.24} />
      <Block position={[0,-.29,0]} size={[2.31,.22,rover ? 2.98 : 1.86]} color={blue} radius={.1} />
      <Block position={[0,-.79,rover ? 1.55 : 1]} size={[1.49,.35,.12]} color={dark} />
      {sides.map(s => <Block key={s} position={[s*.47,-.77,rover ? 1.62 : 1.07]} size={[.39,.15,.06]} color={sunrise} radius={.03} />)}
      <Wheels rover={rover} open={!rover && open} />
      <Block position={[0,.02,0]} size={[.89,.59,.87]} color={ocean} />
      {rover ? (
        <Motion open={open} turn={1.17}>
          <Block position={[0,.68,0]} size={[2.63,1.26,1.58]} color={sunrise} radius={.24} />
          <Block position={[0,.68,.75]} size={[2.45,1.14,.2]} color={blue} radius={.1} />
          {sides.map(s => (
            <group key={s} position={[s*.58,.68,.9]}>
              <UltrasonicLens />
            </group>
          ))}
          {open && [1.62,1.98,2.34].map(z => (
            <mesh key={z} position={[0,.68,z]} rotation={[half,0,0]}>
              <torusGeometry args={[z*.49,.045,8,32,1.55]} />
              <meshBasicMaterial color={royal} />
            </mesh>
          ))}
        </Motion>
      ) : (
        <Motion open={open} offset={[0,.65,0]}>
          <Block position={[0,.92,0]} size={[2.75,1.7,1.78]} radius={.45} />
          <Block position={[0,.92,.83]} size={[2.35,1.29,.35]} color={dark} radius={.17} />
          {sides.map(s => (
            <group key={s}>
              <Block position={[s*.51,.96,1.01]} size={[.31,.52,.14]} color={sky} radius={.07} />
              <group position={[s*1.35,.91,0]} rotation={[0,s*half,0]}>
                <Disc at={[0,0,0]} r={.44} depth={.23} color={blue} />
                <Disc at={[0,0,.14]} r={.25} depth={.09} color={sky} />
              </group>
            </group>
          ))}
          <Block position={[0,1.94,0]} size={[.1,.5,.1]} color={ocean} radius={.04} />
          <Ball at={[0,2.21,0]} r={.21} color={sunrise} />
        </Motion>
      )}
    </group>
  );
}

function World({ active, explored }: JourneyState) {
  const { viewport, invalidate } = useThree();
  useEffect(() => invalidate(), [active, explored, invalidate]);

  return (
    <>
      <hemisphereLight args={[cloud, "#91acda", 1.3]} />
      <directionalLight position={[-5, 8, 5]} intensity={2.15} />
      <directionalLight position={[5, 2, -3]} intensity={1.6} color={sky} />
      <Environment resolution={64}>
        <Lightformer intensity={3} scale={[6, 3, 1]} position={[0, 4, 4]} />
        <Lightformer intensity={2} scale={[2, 6, 1]} position={[-4, 1, 1]} rotation={[0,half,0]} />
      </Environment>
      <group scale={viewport.width / 1000}>
        {[Core, Network, Chip, Bot, Bot].map((Model, i) => (
          <group key={i} position={[i*200-400, 52-stops[i], 0]} scale={[27,31,32,28,31][i]}>
            <Motion open={active === i} zoom={1.17} turn={.14} initial={Number(active === i)}>
              <Model open={explored === i || (i === 3 && active < 3)} rover={i === 4} />
            </Motion>
          </group>
        ))}
      </group>
    </>
  );
}

export default function JourneyScene({ lifecycle, ...props }: JourneyState & { lifecycle: SceneLifecycle }) {
  return (
    <SceneCanvas lifecycle={lifecycle} orthographic
      camera={{ position: [0,0,800], zoom: 1, far: 1600 }}
      gl={{ alpha: true, antialias: true, powerPreference: "low-power" }}
      fallback={null}>
      <World {...props} />
    </SceneCanvas>
  );
}
