"use client";

import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";
import { CanvasTexture, MathUtils, Object3D, SRGBColorSpace, type Group, type InstancedMesh } from "three";
import { horizon } from "@/config/horizon";

type Props = { exploded: boolean; reduced: boolean };

// Draw the package markings and copper traces once, in the surface's local coordinates.
function circuitTexture(surface: "lid" | "board" | "core") {
  const lid = surface === "lid";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = surface === "core" ? 256 : 512;
  const ctx = canvas.getContext("2d")!;
  ctx.scale(canvas.width / 768, canvas.height / 768);
  ctx.translate(384, 384);
  const fill = ctx.createLinearGradient(-360, -300, 340, 290);
  fill.addColorStop(0, lid ? "#237bff" : "#0f426e");
  fill.addColorStop(1, lid ? "#08206c" : "#07132d");
  ctx.fillStyle = fill;
  ctx.fillRect(-384, -384, 768, 768);
  ctx.strokeStyle = "#8cedff";
  ctx.lineWidth = 3;
  for (let quarter = 0; surface !== "core" && quarter < 4; quarter++) {
    ctx.rotate(Math.PI / 2);
    for (let pin = -7; pin <= 7; pin++) {
      const x = pin * 40;
      const reach = (lid ? 282 : 152) + Math.abs(pin) * (lid ? 6 : 15);
      ctx.beginPath();
      ctx.moveTo(x, -385);
      ctx.lineTo(x, -reach - 42);
      ctx.lineTo(x * .91, -reach - 15);
      ctx.lineTo(x * .91, -reach);
      ctx.globalAlpha = lid ? .36 : .72;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x * .91, -reach, 5, 0, Math.PI * 2);
      ctx.fillStyle = pin % 4 ? "#a0eaff" : horizon.amber;
      ctx.fill();
    }
  }
  if (surface === "core") {
    ctx.globalAlpha = 1;
    ctx.fillStyle = "#0562bb";
    ctx.fillRect(-384,-384,768,768);
    const glow = ctx.createRadialGradient(0,0,35,0,0,460);
    glow.addColorStop(0,"#efffff");
    glow.addColorStop(.5,"#48edff");
    glow.addColorStop(1,"#0293eb");
    ctx.fillStyle = glow;
    for (let x = -12; x < 12; x++) {
      for (let y = -12; y < 12; y++) {
        ctx.fillRect(x * 32, y * 32, (x + 12) % 6 === 5 ? 23 : 29, (y + 12) % 6 === 5 ? 23 : 29);
      }
    }
    ctx.strokeStyle = "#95faff";
    ctx.lineWidth = 16;
    ctx.strokeRect(-378,-378,756,756);
  } else if (lid) {
    ctx.globalAlpha = 1;
    ctx.strokeRect(-255,-255,510,510);
    ctx.fillStyle = "#f7feff";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = "700 340px " + getComputedStyle(document.documentElement).getPropertyValue("--font-sora").trim() + ", sans-serif";
    ctx.shadowColor = "#43e5ff";
    ctx.shadowBlur = 30;
    ctx.fillText("AI", 0, 20, 440);
  }
  const map = new CanvasTexture(canvas);
  map.colorSpace = SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function Traces({ size, y, map }: { size: number; y: number; map: CanvasTexture }) {
  return (
    <mesh rotation-x={-Math.PI / 2} position-y={y}>
      <planeGeometry args={[size, size]} />
      <meshBasicMaterial map={map} />
    </mesh>
  );
}

function Plate({ size, y, height, color, lit = false }: {
  size: number; y: number; height: number; color: string; lit?: boolean;
}) {
  return (
    <RoundedBox args={[size,height,size]} radius={Math.min(height * .45, .085)} smoothness={3} position-y={y}>
      {lit ? <meshBasicMaterial color={color} /> :
        <meshStandardMaterial color={color} metalness={.68} roughness={.24} />}
    </RoundedBox>
  );
}

function Contacts({ size, y, vertical = false }: { size: number; y: number; vertical?: boolean }) {
  const pins = useRef<InstancedMesh>(null);
  useLayoutEffect(() => {
    const transform = new Object3D();
    const mesh = pins.current!;
    for (let side = 0; side < 4; side++) {
      for (let n = 0; n < 17; n++) {
        transform.position.set((n - 8) * size / 20, y, size / 2);
        transform.rotation.y = side * Math.PI / 2;
        transform.position.applyEuler(transform.rotation);
        transform.updateMatrix();
        mesh.setMatrixAt(side * 17 + n, transform.matrix);
      }
    }
    mesh.instanceMatrix.needsUpdate = true;
  }, [size, y]);
  return (
    <instancedMesh ref={pins} args={[undefined,undefined,68]}>
      <boxGeometry args={vertical ? [.076,.26,.085] : [.096,.058,.37]} />
      <meshStandardMaterial color="#ffb466" metalness={.75} roughness={.24} />
    </instancedMesh>
  );
}

function Processor({ exploded, reduced }: Props) {
  const { gl, viewport, invalidate } = useThree();
  const maps = useMemo(() => ({
    board: circuitTexture("board"),
    core: circuitTexture("core"),
    lid: circuitTexture("lid"),
  }), []);
  useEffect(() => () => {
    for (const map of Object.values(maps)) map.dispose();
  }, [maps]);
  const body = useRef<Group>(null);
  const lid = useRef<Group>(null);
  const base = useRef<Group>(null);
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const canvas = gl.domElement;
    function move(event: PointerEvent) {
      if (reduced || event.pointerType !== "mouse") return;
      target.current.x = (event.offsetY / canvas.clientHeight - .5) * .35;
      target.current.y = (event.offsetX / canvas.clientWidth - .5) * .82;
      invalidate();
    }
    function reset() {
      target.current.x = target.current.y = 0;
      invalidate();
    }
    reset();
    canvas.addEventListener("pointermove", move);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      canvas.removeEventListener("pointermove", move);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [gl, invalidate, reduced]);
  useEffect(() => { invalidate(); }, [exploded, invalidate]);

  useFrame((_, delta) => {
    const top = lid.current!, bottom = base.current!, root = body.current!;
    const offset = exploded ? 1.28 : .4;
    const step = Math.min(delta, 1/24);
    const ease = (from: number, to: number) => {
      if (reduced || Math.abs(to - from) < .001) return to;
      invalidate();
      return MathUtils.damp(from, to, 8, step);
    };
    top.position.y = ease(top.position.y, offset);
    bottom.position.y = ease(bottom.position.y, -offset);
    root.rotation.x = ease(root.rotation.x, target.current.x);
    root.rotation.y = ease(root.rotation.y, target.current.y);
  });

  return (
    <group ref={body} scale={Math.min(viewport.width / 6.3, viewport.height / 6.25)}>
      <group ref={base} position-y={-.4}>
        <Plate size={4.08} height={.26} y={-.05} color="#587ca7" />
        <Plate size={4.1} height={.055} y={-.07} color={horizon.sky} lit />
        <Plate size={3.98} height={.11} y={.116} color="#173251" />
        <Traces size={3.86} y={.173} map={maps.board} />
        <Contacts size={3.78} y={.19} />
        <Plate size={2.84} y={.2} height={.07} color="#061c34" />
        <Plate size={2.66} y={.245} height={.025} color={horizon.sky} lit />
        <Traces size={2.6} y={.26} map={maps.core} />
      </group>
      <Plate size={3.54} height={.22} y={.015} color="#163653" />
      <Plate size={3.56} height={.044} y={0} color="#5af5ff" lit />
      <Traces size={3.43} y={.127} map={maps.board} />
      <Contacts size={3.1} y={.14} />
      <Plate size={2.28} y={.17} height={.075} color="#9bceff" />
      <Plate size={2.08} y={.22} height={.035} color="#2bcfff" lit />
      <Traces size={2.02} y={.24} map={maps.core} />
      <group ref={lid} position-y={.4}>
        <Plate size={2.8} y={.06} height={.28} color="#131f40" />
        <Contacts size={2.78} y={.073} vertical />
        <Plate size={2.85} y={.219} height={.08} color="#c2deff" />
        <Plate size={2.69} y={.264} height={.042} color="#7ffaff" lit />
        <Plate size={2.58} y={.32} height={.09} color="#224fbc" />
        <Traces size={2.49} y={.367} map={maps.lid} />
      </group>
    </group>
  );
}

export default function ChipScene({ lifecycle, ...props }: Props & { lifecycle: SceneLifecycle }) {
  return (
    <SceneCanvas lifecycle={lifecycle} orthographic camera={{ position: [4.8,5.8,7.6], zoom: 72 }}>
      <ambientLight intensity={1.3} />
      <directionalLight position={[-4,7,4]} intensity={3.2} />
      <directionalLight position={[5,4,-4]} color={horizon.sky} intensity={3} />
      <Environment resolution={64}>
        <Lightformer position={[0,4,4]} scale={[7,3,1]} intensity={3} />
        <Lightformer position={[4,1,0]} scale={[3,6,1]} rotation-y={Math.PI/2} color={horizon.ice} intensity={2} />
      </Environment>
      <Processor {...props} />
    </SceneCanvas>
  );
}

