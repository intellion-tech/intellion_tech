import { horizon } from "@/config/horizon";
import { cx } from "class-variance-authority";

export function RobotIllustration({ className }: { className?: string }) {
  return (
    <svg
      className={cx("robot-illustration", className)}
      viewBox="0 0 620 700"
      role="img"
      aria-labelledby="robot-illustration-title robot-illustration-description"
    >
      <title id="robot-illustration-title">Intellion educational robot</title>
      <desc id="robot-illustration-description">
        An original friendly robot with a ceramic silver shell, mechanical joints
        and sky blue illuminated details.
      </desc>
      <defs>
        <linearGradient id="robot-ceramic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={horizon.cloud} />
          <stop offset="0.48" stopColor="#E2E8F0" />
          <stop offset="1" stopColor="#8996A9" />
        </linearGradient>
        <linearGradient id="robot-metal" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#536177" />
          <stop offset="0.5" stopColor="#C7D1DE" />
          <stop offset="1" stopColor="#536177" />
        </linearGradient>
        <radialGradient id="robot-blue">
          <stop offset="0" stopColor={horizon.ice} />
          <stop offset="0.35" stopColor={horizon.sky} />
          <stop offset="1" stopColor={horizon.royal} />
        </radialGradient>
        <filter id="robot-soft-light" x="-100%" y="-100%" width="300%" height="300%">
          <feGaussianBlur stdDeviation="8" />
        </filter>
      </defs>

      <g opacity="0.42" fill="none" stroke={horizon.sky}>
        <ellipse cx="330" cy="345" rx="245" ry="278" strokeDasharray="2 14" />
        <path d="M74 348h42M524 348h42M323 52v34" opacity="0.6" />
      </g>
      <ellipse cx="321" cy="642" rx="170" ry="25" fill="#02050B" opacity="0.65" />
      <ellipse cx="321" cy="638" rx="108" ry="13" fill={horizon.sky} opacity="0.18" filter="url(#robot-soft-light)" />

      <g stroke="#111C2E" strokeWidth="3" strokeLinejoin="round">
        <g transform="translate(0 150) scale(1 .76)">
          <g>
            <path d="M243 470l-8 99 57 2 7-102z" fill="url(#robot-ceramic)" />
            <path d="M342 470l7 101 57-2-8-101z" fill="url(#robot-ceramic)" />
            <path d="M230 554h68v36h-68zM343 554h68v36h-68z" fill="#152238" />
            <circle cx="265" cy="566" r="16" fill="url(#robot-metal)" />
            <circle cx="377" cy="566" r="16" fill="url(#robot-metal)" />
            <path d="M230 583l-12 44q32 18 91 2l-11-43zM343 586l-10 43q57 16 91-2l-13-44z" fill="url(#robot-ceramic)" />
            <path d="M224 620h79M339 620h78" stroke={horizon.sky} strokeWidth="5" />
          </g>

          <g transform="rotate(14 220 300)">
            <path d="M232 291q-48-4-64 34l-25 80 48 13 43-91z" fill="url(#robot-ceramic)" />
            <path d="M159 360l43 14" stroke={horizon.sunrise} strokeWidth="7" />
            <circle cx="174" cy="407" r="29" fill="#152238" />
            <circle cx="174" cy="407" r="17" fill="url(#robot-metal)" />
            <g transform="rotate(33 174 407)">
              <path d="M150 421l-21 78 47 12 30-80z" fill="url(#robot-ceramic)" />
              <path d="M132 497l-10 28 14 29 17-8 6 14 16-7 10 12 15-13-7-45z" fill="url(#robot-metal)" />
            </g>
          </g>
          <g transform="rotate(-14 416 300)">
            <path d="M404 290q48-2 65 37l21 80-48 11-40-92z" fill="url(#robot-ceramic)" />
            <path d="M437 374l44-14" stroke={horizon.sunrise} strokeWidth="7" />
            <circle cx="468" cy="408" r="29" fill="#152238" />
            <circle cx="468" cy="408" r="17" fill="url(#robot-metal)" />
            <g transform="rotate(-33 468 408)">
              <path d="M447 432l28 79 47-14-27-79z" fill="url(#robot-ceramic)" />
              <path d="M474 506l-6 46 16 12 10-12 16 7 6-14 17 8 13-29-25-29z" fill="url(#robot-metal)" />
            </g>
          </g>

          <path d="M252 258h140l34 52-16 150-48 30h-92l-49-30-14-150z" fill="url(#robot-ceramic)" />
          <path d="M251 281h141l15 31-12 105-35 25h-78l-39-25-9-105z" fill="#101B2D" />
          <path d="M269 298h105l11 22-8 68-25 18h-65l-26-18-6-68z" fill="#18263B" />
          <path d="M285 414h72l17 56-31 19h-46l-30-19z" fill="url(#robot-metal)" />
          <circle cx="321" cy="350" r="43" fill="#0A1322" stroke="#536177" />
          <circle cx="321" cy="350" r="30" fill="none" stroke={horizon.sky} strokeWidth="5" />
          <circle cx="321" cy="350" r="14" fill="url(#robot-blue)" stroke="none" />
          <path d="M260 434h24M358 434h24" stroke={horizon.sunrise} strokeWidth="5" />
          <path d="M293 461h55" stroke="#111C2E" strokeWidth="5" />

          <path d="M297 240h48v35h-48z" fill="url(#robot-metal)" />
          <path d="M288 253h66" stroke={horizon.sky} strokeWidth="4" />

          <g fill="#E2E8F0" stroke="none">
            <circle cx="245" cy="286" r="4" />
            <circle cx="395" cy="286" r="4" />
            <circle cx="243" cy="452" r="4" />
            <circle cx="399" cy="452" r="4" />
          </g>
        </g>

        <g transform="translate(321 188) rotate(3) scale(1.54 1.35) translate(-321 -156)">
          <path d="M235 119q3-47 51-55h72q47 8 51 55l8 78q-4 55-54 62h-83q-51-7-55-62z" fill="url(#robot-ceramic)" />
          <path d="M251 129q5-33 39-38h64q35 5 40 38l5 63q-4 36-40 42h-75q-37-6-41-42z" fill="#101B2D" />
          <path d="M268 118q18-17 44-17h24" fill="none" stroke="#536177" strokeWidth="4" />
          {[275, 367].map((x) => (
            <g key={x} stroke="none">
              <ellipse cx={x} cy="149" rx="22" ry="26" fill={horizon.sky} />
              <ellipse cx={x} cy="148" rx="16" ry="20" fill="#071A30" />
              <circle cx={x - 6} cy="140" r="5.5" fill={horizon.cloud} />
              <circle cx={x + 6} cy="154" r="2.5" fill={horizon.ice} />
              <ellipse cx={x < 321 ? 262 : 380} cy="187" rx="10" ry="4" fill={horizon.sunrise} />
            </g>
          ))}
          <path d="M302 189q19 24 38 0" fill="none" stroke={horizon.sky} strokeWidth="6" strokeLinecap="round" />
          <path d="M224 146l-22 9 5 54 22 7M414 146l23 9-5 54-21 7" fill="url(#robot-metal)" />
          <path d="M209 165v27M430 165v27" stroke={horizon.sky} strokeWidth="5" />
          <path d="M318 64V38" stroke="url(#robot-metal)" strokeWidth="8" />
          <circle cx="318" cy="31" r="12" fill={horizon.sunrise} />
        </g>
      </g>
    </svg>
  );
}
