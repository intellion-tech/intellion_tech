import { horizon } from "@/config/horizon";
import type { ProgramId } from "@/types/programs";

const nodes = [
  [92, 90], [92, 170], [92, 250],
  [230, 65], [230, 130], [230, 195], [230, 260],
  [368, 105], [368, 215],
] as const;

export function ProgramIllustration({ program, preview = false }: { program: ProgramId; preview?: boolean }) {
  return (
    <svg
      viewBox="0 0 460 340"
      className="program-illustration"
      role="img"
      aria-label={
        program === "ai"
          ? "Connected neural network layers"
          : program === "robotics"
            ? "Mechanical educational robot"
            : program === "programming"
              ? "Code brackets and programming symbols"
              : "Microcontroller and electronic circuit board"
      }
      data-program-illustration={program}
      fill="none"
    >
      {program === "ai" ? (
        <g>
          {preview && (
            <defs>
              {[["#67efff", "#0073d0"], ["#fff", "#719deb"], ["#ffae43", "#ed4600"]].map(([base, edge], index) => (
                <radialGradient key={base} id={`network-node-${index}`} cx=".33" cy=".27" r=".8">
                  <stop stopColor="white" />
                  <stop offset=".24" stopColor={base} />
                  <stop offset=".86" stopColor={edge} />
                  <stop offset="1" stopColor={base} />
                </radialGradient>
              ))}
            </defs>
          )}
          <g stroke={preview ? horizon.ice : horizon.sky} strokeWidth="2" opacity={preview ? ".8" : ".55"}>
            {nodes.slice(0, 3).flatMap(([x1, y1]) =>
              nodes.slice(3, 7).map(([x2, y2]) => <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />),
            )}
            {nodes.slice(3, 7).flatMap(([x1, y1]) =>
              nodes.slice(7).map(([x2, y2]) => <line key={`${x1}-${y1}-${x2}-${y2}`} x1={x1} y1={y1} x2={x2} y2={y2} />),
            )}
          </g>
          {nodes.map(([x, y], index) => (
            preview ? (
              <circle key={`${x}-${y}`} cx={x} cy={y} r={index > 6 ? 26 : 22}
                fill={`url(#network-node-${index < 3 ? 0 : index < 7 ? 1 : 2})`} />
            ) : <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="17" fill={horizon.ocean} stroke={index > 6 ? horizon.sunrise : horizon.sky} strokeWidth="3" />
              <circle cx={x} cy={y} r="7" fill={index > 6 ? horizon.amber : horizon.ice} />
            </g>
          ))}
        </g>
      ) : null}

      {program === "robotics" ? (
        <g stroke="#94A3B8" strokeWidth="3">
          <rect x="160" y="92" width="140" height="102" rx="20" fill={horizon.cloud} />
          <rect x="178" y="111" width="104" height="57" rx="12" fill={horizon.ocean} />
          <circle cx="206" cy="138" r="8" fill={horizon.sky} stroke="none" />
          <circle cx="254" cy="138" r="8" fill={horizon.sky} stroke="none" />
          <rect x="178" y="211" width="104" height="79" rx="17" fill={horizon.cloud} />
          <rect x="198" y="229" width="64" height="35" rx="5" fill={horizon.ocean} />
          <rect x="214" y="238" width="32" height="6" fill={horizon.sky} stroke="none" />
          <line x1="230" y1="92" x2="230" y2="61" />
          <circle cx="230" cy="51" r="10" fill={horizon.sunrise} />
          <line x1="196" y1="194" x2="196" y2="211" />
          <line x1="264" y1="194" x2="264" y2="211" />
          <rect x="124" y="217" width="34" height="83" rx="13" fill="#B8C3D1" />
          <rect x="302" y="217" width="34" height="83" rx="13" fill="#B8C3D1" />
          <rect x="190" y="290" width="31" height="28" rx="5" fill="#536177" />
          <rect x="239" y="290" width="31" height="28" rx="5" fill="#536177" />
        </g>
      ) : null}

      {program === "programming" ? (
        <g strokeLinecap="square" strokeLinejoin="miter">
          <path d="M155 78 63 170l92 92" stroke="#E2E8F0" strokeWidth="24" />
          <path d="m305 78 92 92-92 92" stroke="#E2E8F0" strokeWidth="24" />
          <path d="m256 52-52 236" stroke={horizon.sky} strokeWidth="25" />
          <rect x="214" y="285" width="32" height="9" fill={horizon.sunrise} stroke="none" />
        </g>
      ) : null}

      {program === "electronics" ? (
        <g strokeWidth="3">
          <rect x="71" y="58" width="318" height="224" rx="8" fill={horizon.royal} stroke={horizon.sky} />
          <rect x="157" y="104" width="146" height="128" rx="7" fill={horizon.ocean} stroke="#94A3B8" />
          <rect x="179" y="126" width="102" height="84" fill="#172337" stroke="#536177" />
          <circle cx="197" cy="144" r="6" fill={horizon.sunrise} stroke="none" />
          {Array.from({ length: 6 }, (_, index) => (
            <g key={index} stroke="#E2E8F0" strokeWidth="7">
              <line x1={176 + index * 22} y1="88" x2={176 + index * 22} y2="104" />
              <line x1={176 + index * 22} y1="232" x2={176 + index * 22} y2="248" />
            </g>
          ))}
          <path d="M105 99h30v45h22M105 226h30v-45h22M325 115h32V88M325 208h32v28" stroke={horizon.sky} />
          <circle cx="105" cy="99" r="8" fill={horizon.sky} stroke="none" />
          <circle cx="105" cy="226" r="8" fill={horizon.sky} stroke="none" />
          <circle cx="357" cy="88" r="8" fill={horizon.sunrise} stroke="none" />
          <circle cx="357" cy="236" r="8" fill={horizon.sky} stroke="none" />
        </g>
      ) : null}
    </svg>
  );
}
