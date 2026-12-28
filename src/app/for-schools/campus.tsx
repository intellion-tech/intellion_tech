import styles from "./schools.module.css";

// Ground coordinates are measured along the two axes of the circuit board.
function ground(x: number, depth: number) {
  return [112 + x + .8 * depth, 348 + .36 * x - .44 * depth];
}

function Block({ x, depth, width, length, height, base = 0, front, side, top }: {
  x: number; depth: number; width: number; length: number; height: number;
  base?: number; front: string; side: string; top: string;
}) {
  const [left, bottom] = ground(x, depth);
  return (
    <g transform={`translate(${left} ${bottom - base})`}>
      <rect transform="skewY(19.799)" width={width} y={-height} height={height} fill={front} />
      <rect transform={`translate(${width} ${width * .36}) matrix(.8 -.44 0 1 0 0)`}
        width={length} y={-height} height={height} fill={side} />
      <rect transform={`matrix(1 .36 .8 -.44 0 ${-height})`} width={width} height={length} fill={top} />
    </g>
  );
}

const stone = { front: "url(#school-wall)", side: "#83adec", top: "#f8faff" };
const roof = { front: "#163776", side: "#0b285b", top: "url(#school-roof)" };
const neon = { front: "#22d3ee", side: "#379dfb", top: "#bbfaff" };

function WindowRows({ columns }: { columns: number }) {
  return [0, 1].map(row => Array.from({ length: columns }, (_, i) => (
    <g key={row + "-" + i} transform={`translate(${i * 28} ${row * 50})`}>
      <rect x="-2" y="-2" width="23" height="34" rx="1" fill="#6284ae" />
      <rect width="19" height="30" fill={(i + row) % 3 ? "url(#school-glass)" : "url(#school-lit)"} />
      <path d="M0 9H19M9.5 9V30" stroke="#113568" strokeWidth="2" />
      <path d="M-3 32H22" stroke="#fff" strokeWidth="3" />
    </g>
  )));
}

const pins = Array.from({ length: 15 }, (_, i) => 17 + i * 26);

export function Campus() {
  const [x, y] = ground(205, 29);
  return (
    <svg className={styles.campus} data-depth viewBox="0 0 780 620" role="img"
      aria-label="A school building on a processor with illuminated circuit connections">
      <defs>
        <linearGradient id="school-wall" x2=".25" y2="1">
          <stop stopColor="#8db7ed" /><stop offset=".26" stopColor="#f9fcff" /><stop offset="1" stopColor="#c7dffb" />
        </linearGradient>
        <linearGradient id="school-roof" x2="1" y2=".2">
          <stop stopColor="#143fc5" /><stop offset="1" stopColor="#397fff" />
        </linearGradient>
        <linearGradient id="school-glass" x2=".3" y2="1">
          <stop stopColor="#061939" /><stop offset="1" stopColor="#2178cb" />
        </linearGradient>
        <linearGradient id="school-lit" x2="0" y2="1">
          <stop stopColor="#ff7729" /><stop offset="1" stopColor="#ffda76" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#61cfff">
        <circle cx="407" cy="300" r="265" opacity=".15" strokeDasharray="3 8" strokeWidth="2" />
        <circle cx="407" cy="300" r="246" opacity=".25" />
        <path d="M407 38V72M389 55H425M141 300H180M652 281V319M633 300H671" opacity=".6"/>
      </g>
      <g transform="matrix(1 .36 .8 -.44 112 385)" fill="none" strokeLinejoin="round">
        {pins.map((n, i) => {
          const shift = (i % 3 - 1) * 32;
          const end = 78 + (i % 4) * 30;
          const line = `M${n} 0V-45l${shift} -32V-${end}`;
          return (
            <g key={n} stroke={i % 4 === 1 ? "var(--sunrise)" : "var(--sky)"}>
              <path d={line} opacity=".5" strokeWidth="1.8" />
              <path className={styles.signal} d={line} pathLength="100" strokeWidth="3" strokeDasharray="17 83" style={{ animationDelay: (i % 5) * .12 + "s" }} />
              <circle cx={n + shift} cy={-end} r="4" strokeWidth="2" />
            </g>
          );
        })}
        {[0, 1].map(side => (
          <g key={side} transform={side ? "translate(410 0) scale(-1 1)" : undefined} stroke="var(--sky)">
            {[22, 52, 82, 112, 142, 172, 202].map((n, i) => (
              <g key={n}>
                <path d={`M0 ${n}H-34l-22 22h-${(6-i) * 6}`} opacity=".55" strokeWidth="2" />
                <circle cx={-56 - (6-i) * 6} cy={n + 22} r="4" fill={i % 3 ? "var(--sky)" : "var(--sunrise)"} stroke="none" />
              </g>
            ))}
          </g>
        ))}
      </g>
      <g className={styles.processor}>
        {pins.map(n => <Block key={n} x={n - 6} depth={-18} width={12} length={24} height={8} base={-36} {...stone} />)}
        {pins.slice(0, 8).map(n => <Block key={n} x={397} depth={n} width={31} length={14} height={8} base={-36} {...stone} />)}
        <Block x={0} depth={0} width={410} length={230} height={24} base={-42} front="#153570" side="#102a52" top="#355288" />
        <Block x={0} depth={0} width={410} length={230} height={5} base={-18} {...neon} />
        <Block x={0} depth={0} width={410} length={230} height={13} base={-13} front="#2154a4" side="#123066" top="url(#school-glass)" />
        <g transform="matrix(1 .36 .8 -.44 112 348)" stroke="var(--sky)" fill="none">
          <rect x="8" y="8" width="394" height="214" rx="6" strokeWidth="2" />
          {[40, 87, 322, 367].map(n => <path key={n} d={`M${n} 17v9l14 14v30`} strokeWidth="3" />)}
        </g>
      </g>
      <g className={styles.building}>
        <Block x={24} depth={58} width={362} length={132} height={120} {...stone} />
        {[24, 266].map(start => (
          <g key={start} transform={`translate(${ground(start + 12, 58).join(" ")}) skewY(19.799) translate(0 -103)`}>
            <WindowRows columns={4} />
          </g>
        ))}
        <g transform={`translate(${ground(386, 74).join(" ")}) matrix(.8 -.44 0 1 0 -103)`}>
          <WindowRows columns={4} />
        </g>
        <Block x={18} depth={52} width={374} length={144} height={11} base={120} {...roof} />
        <Block x={25} depth={60} width={360} length={128} height={3} base={131} {...neon} />
        <Block x={30} depth={65} width={350} length={118} height={9} base={134} {...roof} />
        <Block x={146} depth={29} width={118} length={130} height={184} {...stone} side="none" />
        {/* The right wing conceals the lower part of the clock tower. */}
        <g transform={`translate(${ground(264, 29).join(" ")}) matrix(.8 -.44 0 1 0 0)`}>
          <path d="M0 0H29V-120H23V-131H31V-134H36V-143H130V-184H0Z" fill={stone.side} />
          <path d="M0-177H130V-184H0Z" fill="#5d8edb" />
        </g>
        <g transform={`translate(${x} ${y}) skewY(19.799)`}>
          <path d="M-59-184 0-229 59-184Z" fill="#edf7ff" />
          <rect x="-44" y="-98" width="88" height="91" fill="url(#school-glass)" />
          <path d="M-19-9V-73H19V-9M0-73V-9" fill="#2962ff" stroke="white" strokeWidth="3" />
          <circle cy="-154" r="28" fill="white" stroke="#143c87" strokeWidth="6" />
          <path d="M0-172V-154L13-147" fill="none" stroke="#071528" strokeWidth="5" strokeLinecap="round" />
          <circle cy="-154" r="4" fill="var(--sunrise)" />
        </g>
        <path transform={`translate(${x} ${y})`} d="M0-229 104-286.2 170-215 66-158Z" fill="url(#school-roof)" />
        <path transform={`translate(${x} ${y}) skewY(19.799)`} d="M-66-179 0-229 66-179" fill="none" stroke="#143c87" strokeWidth="10" />
        <Block x={139} depth={18} width={132} length={20} height={10} base={96} {...roof} />
        {[153, 245].map(n => <Block key={n} x={n} depth={20} width={12} length={12} height={85} base={11} {...stone} />)}
        {[0, 1, 2].map(n => <Block key={n} x={142 + 4*n} depth={n*8} width={126 - 8*n} length={30 - n*8} height={5} base={5*n} {...stone} />)}
        <g transform={`translate(${x + 30} ${y - 245})`}>
          <path d="M0 0V-84" stroke="white" strokeWidth="4" />
          <path d="M2-81C30-99 43-65 79-82L67-60 78-47C48-30 28-63 2-46Z" fill="url(#school-lit)" />
          <circle cy="-85" r="4" fill="var(--amber)" />
        </g>
      </g>
    </svg>
  );
}
