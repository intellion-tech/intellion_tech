"use client";

import { useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import { AdditiveBlending, MathUtils, type Group, type ShaderMaterial } from "three";
import { horizon } from "@/config/horizon";
import { buildLayer, type Layer } from "./portal-geometry";
import type { RobotPose } from "./use-robot-intro";

const vertex = `
  varying vec3 local;
  varying vec3 strip;
  void main() {
    local = position;
    #ifdef USE_COLOR
      strip = color;
    #endif
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

// Bloom is confined to the geometry around each light. No full-frame blur pass.
const diffuser = `
  varying vec3 local;
  varying vec3 strip;
  uniform float time, power, sweep;
  void main() {
    float angle = atan(local.y, local.x);
    float distance = abs(strip.g);
    float core = 1. - smoothstep(.085, .215, distance);
    float glow = exp(-distance * distance * 4.8);
    float phase = angle + time * .52 + sweep * 6.283;
    float pulse = pow(max(0., cos(phase)), 26.);
    float surge = sin(sweep * 3.14159) * pulse;
    float amber = pow(max(0., cos(1.4 * time + angle * 3.)), 12.);
    vec3 blue = mix(vec3(.01, .32, 1.), vec3(.42, .96, 1.), core * (.56 + .44 * pulse));
    vec3 orange = vec3(1., .37 + .27 * amber, .065);
    vec3 light = mix(blue, orange, strip.r);
    float gain = mix(.81 + pulse * .45 + surge * .48, .7 + amber * .3, strip.r);
    gain *= mix(1., .86, strip.b);
    gl_FragColor = vec4(light, power * gain * (.82 * core + .39 * glow));
  }
`;

const atmosphere = `
  varying vec3 local;
  uniform float power;
  void main() {
    float radius = length(local.xy);
    float falloff = 1. - smoothstep(2.1, 4.1, radius);
    float halo = exp(-6. * pow(abs(radius - 2.92), 2.));
    float film = 1. - smoothstep(.0, .045, abs(radius - 2.66));
    float rim = 1. - smoothstep(.0, .017, abs(radius - 2.48));
    float shafts = sin(local.x * 4.2 / (1.4 - local.y * .12) + .6);
    float cone = (1. - smoothstep(.2, 2.2, abs(local.x) + local.y * .24));
    float haze = .055 + .54 * halo + .18 * film + .13 * rim + cone * (.18 + .06 * shafts);
    gl_FragColor = vec4(.055, .56, 1., falloff * haze * power);
  }
`;

// A brushed deck with analytic soft foot shadows and short, blurred reflections.
// Local +Y points away from the camera after rotating the deck into the XZ plane.
const deck = `
  varying vec3 local;
  uniform float power, stance, occupied;
  void main() {
    float radius = length(local.xy);
    vec2 p = vec2(abs(local.x) - stance, -local.y);
    float contact = 1. - smoothstep(.27, .65, length(vec2(p.x, (p.y - .19) * .60)));
    float reflection = exp(-pow(abs(p.x) * 3.5, 2.)) * smoothstep(.52, .83, p.y)
                     * (1. - smoothstep(.75, 1.45, p.y));
    float glancing = abs(sin(atan(local.y, local.x) * 2. + .38));
    vec3 surface = mix(vec3(.055, .135, .21), vec3(.23, .39, .5), glancing * .58);
    surface += vec3(.1, .42, .76) * power * pow(radius / 1.43, 8.) * .75;
    surface = mix(surface, vec3(.015, .05, .09), contact * occupied * .97);
    surface += vec3(.36, .56, .75) * reflection * occupied * .54;
    gl_FragColor = vec4(surface, 1.);
  }
`;

const baseShadow = `
  varying vec3 local;
  void main() {
    float r = length(local.xy / vec2(2.54, .48));
    float fade = 1. - smoothstep(.48, 1., r);
    gl_FragColor = vec4(.01, .043, .10, fade * .72);
  }
`;

const profile = {
  outer: { depth: 0, speed: -0.021, delay: 0.04 },
  middle: { depth: -0.23, speed: 0, delay: 0.10 },
  inner: { depth: -0.36, speed: 0.031, delay: 0.16 },
  platform: { depth: 0, speed: 0, delay: 0 },
};

function Assembly({ layer, pose }: { layer: Layer; pose: RobotPose }) {
  const { housing, leds } = useMemo(() => buildLayer(layer), [layer]);
  const group = useRef<Group>(null);
  const light = useRef<ShaderMaterial>(null);
  const elapsed = useRef(0);
  const floor = layer === "platform";
  const { depth, speed, delay } = profile[layer];

  useEffect(() => () => {
    housing.dispose();
    leds.dispose();
  }, [housing, leds]);

  useFrame((_, delta) => {
    if (!group.current || !light.current) return;
    const { chamber: entrance, guide } = pose.current;
    const chamber = floor ? entrance : entrance * (1 - guide);
    const amount = MathUtils.smootherstep(chamber, delay, delay + (floor ? 0.14 : 0.22));
    if (!floor && !amount && !group.current.visible) return;
    // Keep angular position continuous when the canvas resumes from demand mode.
    elapsed.current += Math.min(delta, 0.1);
    const time = elapsed.current;
    if (floor) {
      group.current.scale.z = 0.25 + 0.75 * amount;
    } else {
      group.current.visible = amount > 0;
      group.current.scale.setScalar(0.72 + amount * 0.28);
      group.current.position.z = depth - (1 - amount) * 1.8;
      group.current.rotation.z = speed * (time + (1 - amount) * 14);
    }
    const uniforms = light.current.uniforms;
    uniforms.power.value = amount;
    uniforms.time.value = time;
    uniforms.sweep.value = MathUtils.smoothstep(chamber, 0.48, 1);
  });

  return (
    <group ref={group}>
      <mesh geometry={housing} receiveShadow castShadow={!floor}>
        <meshStandardMaterial vertexColors metalness={0.75} roughness={0.34} />
      </mesh>
      <mesh geometry={leds} renderOrder={2}>
        <shaderMaterial
          ref={light} vertexColors transparent depthWrite={false} blending={AdditiveBlending}
          uniforms={{ time: { value: 0 }, power: { value: 0 }, sweep: { value: 0 } }}
          vertexShader={vertex} fragmentShader={diffuser}
        />
      </mesh>
    </group>
  );
}

export function EnergyPortal({ pose }: { pose: RobotPose }) {
  const halo = useRef<Group>(null);
  const haze = useRef<ShaderMaterial>(null);
  const surface = useRef<ShaderMaterial>(null);
  const plinth = useRef<Group>(null);

  useFrame(({ size }, delta) => {
    const { chamber, interactive, assembly, reveal } = pose.current;
    if (halo.current) {
      const ring = halo.current;
      ring.visible = chamber > 0 && pose.current.guide < 1;
      // Leave a margin for parallax on tall, narrow canvases.
      const scale = Math.min(1, 1.11 * size.width / size.height);
      ring.scale.setScalar(scale);
      ring.position.y = 1.19 + (1 - scale) * 2.65;
      ring.rotation.x = MathUtils.damp(ring.rotation.x, -0.11 - (interactive ? pose.current.lookY * .055 : 0), 3, delta);
      ring.rotation.y = MathUtils.damp(ring.rotation.y, 0.13 + (interactive ? pose.current.lookX * .075 : 0), 3, delta);
    }
    if (haze.current) haze.current.uniforms.power.value = MathUtils.smoothstep(chamber, 0, 0.5) * (1 - pose.current.guide);
    // Compensate for the entrance offset until the feet approach the deck.
    if (plinth.current) {
      plinth.current.visible = chamber > 0;
      plinth.current.position.y = -2.24 + 0.27 * (1 - MathUtils.smoothstep(chamber, 0.29, 0.47));
    }
    if (surface.current) {
      surface.current.uniforms.power.value = MathUtils.smoothstep(chamber, 0, 0.2);
      surface.current.uniforms.occupied.value = reveal;
      surface.current.uniforms.stance.value = 0.43 + 0.44 * (1 - MathUtils.smootherstep(assembly, 0.14, 0.78));
    }
  });

  return (
    <>
      <directionalLight position={[1, 3, -4]} intensity={1.45} color={horizon.sky} />
      <group ref={halo} position={[0, 1.19, -1.65]}>
        <mesh position={[0, 0, -0.75]}>
          <planeGeometry args={[8.2, 8.2]} />
          <shaderMaterial
            ref={haze}
            transparent depthWrite={false} blending={AdditiveBlending}
            uniforms={{ power: { value: 0 } }}
            vertexShader={vertex} fragmentShader={atmosphere}
          />
        </mesh>
        <Assembly layer="outer" pose={pose} />
        <Assembly layer="middle" pose={pose} />
        <Assembly layer="inner" pose={pose} />
      </group>
      <group ref={plinth} position={[0, -2.24, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <mesh position={[0, 0.18, -0.32]} rotation={[Math.PI / 2, 0, 0]}>
          <planeGeometry args={[5.08, 0.96]} />
          <shaderMaterial transparent depthWrite={false} vertexShader={vertex} fragmentShader={baseShadow} />
        </mesh>
        <Assembly layer="platform" pose={pose} />
        <mesh position={[0, 0, 0.006]}>
          <circleGeometry args={[1.43, 128]} />
          <shaderMaterial
            ref={surface}
            uniforms={{ power: { value: 0 }, stance: { value: 0.43 }, occupied: { value: 0 } }}
            vertexShader={vertex} fragmentShader={deck}
          />
        </mesh>
      </group>
    </>
  );
}
