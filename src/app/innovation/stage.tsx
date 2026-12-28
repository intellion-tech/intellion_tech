"use client";

import { Environment, Lightformer } from "@react-three/drei";
import { horizon } from "@/config/horizon";
import { Arm, Car, Crossing } from "./models";

export const views = {
  car: { Model: Car, yaw: -.73, pitch: .42, size: 5.35, open: 7.55 },
  arm: { Model: Arm, yaw: -.43, pitch: .27, size: 5.4, open: 6.5 },
  traffic: { Model: Crossing, yaw: -.34, pitch: .52, size: 6.92, open: 7.55 },
};

export function Lights() {
  return (
    <>
      <hemisphereLight args={[horizon.cloud, "#97b1d3", 1.45]} />
      <directionalLight position={[-4,6,5]} intensity={2.5} />
      <directionalLight position={[5,3,-4]} color={horizon.sky} intensity={2.5} />
      <Environment resolution={64}>
        <Lightformer position={[0,4,4]} scale={[6,3,1]} intensity={2.5} />
        <Lightformer position={[4,1,0]} scale={[3,6,1]} rotation-y={Math.PI/2} color={horizon.ice} intensity={2} />
      </Environment>
    </>
  );
}
