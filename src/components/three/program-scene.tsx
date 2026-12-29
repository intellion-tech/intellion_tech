"use client";

import { horizon } from "@/config/horizon";
import { Environment, Lightformer, RoundedBox } from "@react-three/drei";
import { SceneCanvas } from "@/components/three/scene-canvas";
import type { SceneLifecycle } from "@/components/three/use-webgl-scene";
import { useFrame, useThree } from "@react-three/fiber";
import {
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
} from "react";
import {
  BufferGeometry,
  Color,
  Float32BufferAttribute,
  MathUtils,
  Object3D,
  Vector3,
  type Group,
  type InstancedMesh,
} from "three";
import type { ProgramId } from "@/types/programs";

type Vec3 = [number, number, number];

type ProgramSceneProps = {
  program: ProgramId;
  preview: boolean;
  description: string;
  lifecycle: SceneLifecycle;
};

export function Block({
  position,
  size,
  color = horizon.cloud,
  rotation = [0, 0, 0],
  radius = 0.06,
}: {
  position: Vec3;
  size: Vec3;
  color?: string;
  rotation?: Vec3;
  radius?: number;
}) {
  return (
    <RoundedBox args={size} radius={radius} smoothness={3} position={position} rotation={rotation}>
      <meshStandardMaterial color={color} metalness={0.32} roughness={0.28} />
    </RoundedBox>
  );
}

function IlluminatedBlock({ position, size, color = horizon.sky }: { position: Vec3; size: Vec3; color?: string }) {
  return (
    <mesh position={position}>
      <boxGeometry args={size} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.65} metalness={0.2} roughness={0.3} />
    </mesh>
  );
}

export const networkLayers: readonly (readonly Vec3[])[] = [
  [[-2, 1.25, 0], [-2, 0, 0], [-2, -1.25, 0]],
  [[0, 1.8, 0], [0, 0.65, 0], [0, -0.65, 0], [0, -1.8, 0]],
  [[2, 0.85, 0], [2, -0.85, 0]],
];

function NetworkLinks() {
  const links = useRef<InstancedMesh>(null);
  const count = networkLayers.slice(1).reduce((n, layer, i) => n + layer.length * networkLayers[i].length, 0);

  useLayoutEffect(() => {
    const mesh = links.current;
    if (!mesh) return;
    const axis = new Vector3(0, 1, 0);
    const link = new Object3D();
    let index = 0;
    networkLayers.slice(1).forEach((layer, i) => {
      for (const start of networkLayers[i]) {
        for (const end of layer) {
          const direction = new Vector3(...end).sub(new Vector3(...start));
          link.position.set(...start).addScaledVector(direction, .5);
          link.scale.y = direction.length();
          link.quaternion.setFromUnitVectors(axis, direction.normalize());
          link.updateMatrix();
          mesh.setMatrixAt(index++, link.matrix);
        }
      }
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, []);

  return (
    <instancedMesh ref={links} args={[undefined, undefined, count]}>
      <cylinderGeometry args={[.014, .014, 1, 8]} />
      <meshStandardMaterial color="#b8ecff" emissive="#2578f2" emissiveIntensity={.45} metalness={.42} roughness={.25} />
    </instancedMesh>
  );
}

export function NeuralNetwork({ preview }: { preview: boolean }) {
  const nodes = useMemo(() => networkLayers.flatMap((layer) => [...layer]), []);
  const meshRef = useRef<InstancedMesh>(null);
  const geometry = useMemo(() => {
    if (preview) return undefined;
    const positions: number[] = [];
    networkLayers.slice(0, -1).forEach((layer, layerIndex) => {
      layer.forEach((start) => {
        networkLayers[layerIndex + 1].forEach((end) => positions.push(...start, ...end));
      });
    });
    return new BufferGeometry().setAttribute("position", new Float32BufferAttribute(positions, 3));
  }, [preview]);

  useLayoutEffect(() => {
    const mesh = meshRef.current;
    if (!mesh) return;
    const transform = new Object3D();
    nodes.forEach((position, index) => {
      transform.position.set(...position);
      const radius = index > 6 ? 0.26 : 0.21;
      transform.scale.setScalar(preview ? radius * 1.48 : radius);
      mesh.setColorAt(index, new Color(index < 3 ? horizon.sky : index < 7 ? horizon.ice : horizon.sunrise));
      transform.updateMatrix();
      mesh.setMatrixAt(index, transform.matrix);
    });
    mesh.instanceMatrix.needsUpdate = true;
  }, [nodes, preview]);

  useEffect(() => () => geometry?.dispose(), [geometry]);

  return (
    <group rotation={preview ? [0.19, -0.08, 0.09] : [0.08, -0.18, -0.08]}>
      {preview ? <NetworkLinks /> : <lineSegments geometry={geometry}>
        <lineBasicMaterial color={horizon.sky} transparent opacity={0.75} />
      </lineSegments>}
      <instancedMesh ref={meshRef} args={[undefined, undefined, nodes.length]}>
        <icosahedronGeometry args={[1, preview ? 4 : 2]} />
        <meshStandardMaterial metalness={preview ? .45 : .28} roughness={preview ? .16 : .22} />
      </instancedMesh>
      {!preview && nodes.slice(7).map((position) => (
        <mesh key={`${position.join("-")}-highlight`} position={position}>
          <torusGeometry args={[0.36, 0.018, 10, 40]} />
          <meshBasicMaterial color={horizon.amber} />
        </mesh>
      ))}
    </group>
  );
}

export function MechanicalRobot() {
  return (
    <group position={[0, -0.15, 0]}>
      <Block position={[0, 0.2, 0]} size={[1.55, 1.65, 0.9]} radius={0.18} />
      <Block position={[0, 1.6, 0]} size={[1.75, 1.15, 1.05]} radius={0.22} />
      <Block position={[0, 1.57, 0.55]} size={[1.35, 0.65, 0.08]} color={horizon.ocean} radius={0.12} />
      {[-0.37, 0.37].map((x) => (
        <mesh key={x} position={[x, 1.64, 0.61]}>
          <sphereGeometry args={[0.105, 20, 14]} />
          <meshStandardMaterial color={horizon.sky} emissive={horizon.sky} emissiveIntensity={1.25} />
        </mesh>
      ))}
      <Block position={[0, 0.92, 0]} size={[1.5, 0.12, 0.91]} color={horizon.sunrise} radius={0.04} />
      <Block position={[0, 0.28, 0.48]} size={[0.88, 0.62, 0.09]} color="#172337" />
      <IlluminatedBlock position={[0, 0.34, 0.54]} size={[0.5, 0.08, 0.04]} />
      <mesh position={[0, 2.38, 0]}>
        <cylinderGeometry args={[0.035, 0.035, 0.48, 12]} />
        <meshStandardMaterial color="#B8C3D1" metalness={0.85} roughness={0.25} />
      </mesh>
      <mesh position={[0, 2.66, 0]}>
        <sphereGeometry args={[0.13, 20, 14]} />
        <meshStandardMaterial color={horizon.sunrise} emissive={horizon.sunrise} emissiveIntensity={0.55} />
      </mesh>
      {([-1, 1] as const).map((side) => (
        <group key={side} position={[side * 1.12, 0.42, 0]} rotation={[0, 0, side * -0.16]}>
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.34, 24]} />
            <meshStandardMaterial color="#536177" metalness={0.75} roughness={0.28} />
          </mesh>
          <Block position={[0, -0.55, 0]} size={[0.42, 0.9, 0.48]} color="#B8C3D1" radius={0.12} />
          <Block position={[0, -1.08, 0.08]} size={[0.5, 0.28, 0.58]} color="#E2E8F0" radius={0.09} />
        </group>
      ))}
      {[-0.47, 0.47].map((x) => (
        <group key={x} position={[x, -1.13, 0]}>
          <Block position={[0, 0, 0]} size={[0.48, 0.9, 0.55]} color="#536177" radius={0.1} />
          <Block position={[0, -0.55, 0.16]} size={[0.64, 0.28, 0.9]} radius={0.1} />
        </group>
      ))}
    </group>
  );
}

function CodeBracket({ side, outward }: { side: -1 | 1; outward: boolean }) {
  const angle = side * (outward ? .78 : -.78);
  return (
    <group position={[side * 1.65, 0, 0]} rotation={[0, side * -0.12, 0]}>
      <Block position={[side * -0.28, 0.72, 0]} size={[0.3, 1.75, 0.42]} rotation={[0, 0, angle]} radius={0.04} />
      <Block position={[side * -0.28, -0.72, 0]} size={[0.3, 1.75, 0.42]} rotation={[0, 0, -angle]} radius={0.04} />
    </group>
  );
}

export function CodeSymbols({ outward = false }: { outward?: boolean }) {
  return (
    <group rotation={[-0.12, 0, 0]}>
      <CodeBracket outward={outward} side={-1} />
      <CodeBracket outward={outward} side={1} />
      <Block position={[0, 0, 0.35]} size={[0.35, 3.6, 0.45]} color={horizon.sky} rotation={[0, 0, -0.28]} radius={0.05} />
      <IlluminatedBlock position={[0.8, -1.75, 0]} size={[0.7, 0.09, 0.18]} color={horizon.sunrise} />
    </group>
  );
}

export function Microcontroller() {
  return (
    <group rotation={[-0.62, 0.12, -0.1]} position={[0, 0.15, 0]}>
      <Block position={[0, 0, 0]} size={[4.2, 2.8, 0.22]} color={horizon.royal} radius={0.12} />
      <Block position={[0, 0, 0.28]} size={[1.55, 1.35, 0.36]} color={horizon.ocean} radius={0.08} />
      <Block position={[0, 0, 0.49]} size={[1.15, 0.95, 0.08]} color="#172337" radius={0.04} />
      <mesh position={[-0.38, 0.27, 0.55]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.025, 16]} />
        <meshStandardMaterial color={horizon.sunrise} emissive={horizon.sunrise} emissiveIntensity={0.5} />
      </mesh>
      {Array.from({ length: 7 }, (_, index) => -0.66 + index * 0.22).flatMap((x) => [
        <Block key={`top-${x}`} position={[x, 0.86, 0.26]} size={[0.09, 0.42, 0.1]} color="#B8C3D1" radius={0.015} />,
        <Block key={`bottom-${x}`} position={[x, -0.86, 0.26]} size={[0.09, 0.42, 0.1]} color="#B8C3D1" radius={0.015} />,
      ])}
      {[-1.55, 1.55].flatMap((x) => [-0.85, 0.85].map((y) => (
        <group key={`${x}-${y}`}>
          <IlluminatedBlock position={[x * 0.75, y, 0.15]} size={[Math.abs(x), 0.055, 0.035]} color={y > 0 ? horizon.amber : horizon.sky} />
          <mesh position={[x, y, 0.18]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.13, 0.13, 0.06, 20]} />
            <meshStandardMaterial color={horizon.sky} emissive={horizon.sky} emissiveIntensity={0.45} />
          </mesh>
        </group>
      )))}
      {[-1.65, 1.65].map((x) => (
        <Block key={x} position={[x, 0, 0.22]} size={[0.3, 0.65, 0.28]} color="#536177" radius={0.04} />
      ))}
    </group>
  );
}

type ModelProps = Pick<ProgramSceneProps, "program" | "preview">;

function TransitionObject({ program, preview }: ModelProps) {
  const groupRef = useRef<Group>(null);
  const { invalidate, gl } = useThree();
  const tilt = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (!preview) return;
    const canvas = gl.domElement;
    function track(event: PointerEvent) {
      if (event.pointerType !== "mouse") return;
      tilt.current.x = (event.offsetY / canvas.clientHeight - .5) * .38;
      tilt.current.y = (event.offsetX / canvas.clientWidth - .5) * .62;
      invalidate();
    }
    function reset() {
      tilt.current.x = tilt.current.y = 0;
      invalidate();
    }
    canvas.addEventListener("pointermove", track);
    canvas.addEventListener("pointerleave", reset);
    return () => {
      canvas.removeEventListener("pointermove", track);
      canvas.removeEventListener("pointerleave", reset);
    };
  }, [gl, invalidate, preview]);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;
    // The first demand frame can include the entire idle interval.
    const step = Math.min(delta, 1 / 24);
    const yaw = .28 + tilt.current.y;
    group.rotation.x = MathUtils.damp(group.rotation.x, tilt.current.x, 8, step);
    group.rotation.y = MathUtils.damp(group.rotation.y, yaw, 6, step);
    const scale = MathUtils.damp(group.scale.x, 1, 6, step);
    group.scale.setScalar(scale);
    if (Math.abs(group.rotation.x - tilt.current.x) > .001 || Math.abs(group.rotation.y - yaw) > .001 || Math.abs(scale - 1) > .001) invalidate();
  });

  return (
    <group ref={groupRef} rotation={[0, -0.65, 0]} scale={0.78}>
      {program === "ai" ? <NeuralNetwork preview={preview} /> : null}
      {program === "robotics" ? <MechanicalRobot /> : null}
      {program === "programming" ? <CodeSymbols /> : null}
      {program === "electronics" ? <Microcontroller /> : null}
    </group>
  );
}

function ProgramWorld({ program, preview }: ModelProps) {
  const { viewport, invalidate } = useThree();
  const fit = Math.min(viewport.width / 5.9, viewport.height / (preview && program !== "robotics" ? 5 : 6.1));

  useEffect(() => {
    invalidate();
  }, [invalidate, program]);

  useFrame(({ gl }) => {
    if (gl.domElement.dataset.activeProgram !== program) {
      gl.domElement.dataset.activeProgram = program;
    }
  });

  return (
    <>
      <ambientLight intensity={0.85} />
      <hemisphereLight args={[horizon.cloud, "#172337", 1.5]} />
      <directionalLight position={[4, 7, 6]} intensity={2.5} color={horizon.cloud} />
      <directionalLight position={[-5, 2, -3]} intensity={1.4} color={horizon.sky} />
      <Environment resolution={64}>
        <Lightformer intensity={2} color={horizon.cloud} scale={[5, 3, 1]} position={[0, 3, 4]} />
        <Lightformer intensity={1.3} color={horizon.ice} scale={[2, 5, 1]} position={[-4, 2, 1]} rotation={[0, Math.PI / 2, 0]} />
      </Environment>
      <group scale={fit}>
        <TransitionObject key={program} program={program} preview={preview} />
      </group>
      {/* A soft footprint without a depth pass or blur render targets. */}
      <mesh position={[0, -2.05 * fit, 0]} rotation-x={-Math.PI / 2} scale={fit}>
        <planeGeometry args={[5, 3]} />
        <shaderMaterial
          transparent depthWrite={false}
          vertexShader="varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }"
          fragmentShader="varying vec2 vUv; void main(){ float a=1.-smoothstep(.0,.5,length(vUv-.5)); gl_FragColor=vec4(.027,.082,.157,.42*a); }"
        />
      </mesh>
    </>
  );
}

export default function ProgramScene({ program, description, lifecycle, preview }: ProgramSceneProps) {
  return (
    <SceneCanvas
      lifecycle={lifecycle}
      orthographic
      camera={{ position: [5, 4, 7], zoom: 65, near: 0.1, far: 60 }}
      role="img"
      aria-label={description}
      data-program-canvas={program}
      onCreated={({ gl }) => {
        gl.setClearColor(horizon.ocean, 0);
        gl.domElement.dataset.renderer = "webgl";
        gl.domElement.dataset.programScene = "ready";
      }}
    >
      <ProgramWorld program={program} preview={preview} />
    </SceneCanvas>
  );
}
