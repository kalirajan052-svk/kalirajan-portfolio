/**
 * Business-suit torso (SVG <g>) for the cartoon character — navy jacket,
 * white shirt, gold tie and pocket square. Local box is 0..240 x -16..150, with
 * the neck centred at x = 120. Pair with <CartoonHead> above it.
 */
export default function SuitTorso({
  transform,
  skinShade = "#6e4429",
  idPrefix = "st",
}: {
  transform?: string;
  skinShade?: string;
  idPrefix?: string;
}) {
  const id = (n: string) => `${idPrefix}-${n}`;
  const tie = "M115 40 L125 40 L133 104 L120 120 L107 104 Z";
  return (
    <g transform={transform}>
      <defs>
        <linearGradient id={id("jacket")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f3f63" />
          <stop offset="100%" stopColor="#0f1626" />
        </linearGradient>
        <linearGradient id={id("lapel")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#26344f" />
          <stop offset="100%" stopColor="#0b1120" />
        </linearGradient>
        <linearGradient id={id("shirt")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d5dae3" />
        </linearGradient>
        <linearGradient id={id("tie")} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fcd34d" />
          <stop offset="55%" stopColor="#f59e0b" />
          <stop offset="100%" stopColor="#b45309" />
        </linearGradient>
        <clipPath id={id("tieclip")}>
          <path d={tie} />
        </clipPath>
      </defs>

      {/* neck + chin shadow */}
      <path d="M102 -18 L138 -18 L137 22 Q120 32 103 22 Z" fill={skinShade} />
      <ellipse cx="120" cy="-12" rx="20" ry="7" fill="#000" opacity=".25" />

      {/* jacket */}
      <path d="M0 150 C0 70 30 28 92 16 L120 24 L148 16 C210 28 240 70 240 150 Z" fill={`url(#${id("jacket")})`} />
      <path d="M18 92 C26 56 54 32 92 20" stroke="#fff" strokeOpacity=".12" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M222 92 C214 56 186 32 148 20" stroke="#fff" strokeOpacity=".08" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* shirt */}
      <path d="M92 16 L120 24 L148 16 L136 90 L120 128 L104 90 Z" fill={`url(#${id("shirt")})`} />
      {/* collar */}
      <path d="M92 13 L120 26 L107 46 Z" fill="#fff" stroke="#cbd2dc" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M148 13 L120 26 L133 46 Z" fill="#fff" stroke="#cbd2dc" strokeWidth="1.2" strokeLinejoin="round" />

      {/* tie */}
      <path d="M112 26 L128 26 L125 40 L115 40 Z" fill="#b45309" />
      <path d={tie} fill={`url(#${id("tie")})`} />
      <g clipPath={`url(#${id("tieclip")})`} stroke="#7c2d12" strokeOpacity=".35" strokeWidth="3">
        <path d="M100 62 L140 46" />
        <path d="M100 80 L140 64" />
        <path d="M100 98 L140 82" />
        <path d="M100 116 L140 100" />
      </g>
      <path d="M118 44 L116 100" stroke="#fff" strokeOpacity=".3" strokeWidth="1.6" strokeLinecap="round" />

      {/* lapels */}
      <path d="M92 16 L104 90 L120 130 L74 66 L86 58 L70 32 Z" fill={`url(#${id("lapel")})`} />
      <path d="M148 16 L136 90 L120 130 L166 66 L154 58 L170 32 Z" fill={`url(#${id("lapel")})`} />
      <path d="M70 32 L86 58 L74 66 L120 130" stroke="#fff" strokeOpacity=".14" strokeWidth="1.5" fill="none" />
      <path d="M170 32 L154 58 L166 66 L120 130" stroke="#fff" strokeOpacity=".1" strokeWidth="1.5" fill="none" />

      {/* lapel pin, pocket square, button */}
      <circle cx="158" cy="46" r="3.2" fill="#facc15" />
      <path d="M176 86 L198 84 L196 90 L178 92 Z" fill="#0b1120" opacity=".6" />
      <path d="M178 86 L184 76 L188 84 L193 74 L197 84 Z" fill="#facc15" />
      <circle cx="120" cy="140" r="3.6" fill="#0b1120" stroke="#fff" strokeOpacity=".3" />
    </g>
  );
}
