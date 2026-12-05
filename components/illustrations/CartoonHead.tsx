/**
 * Reusable 3D-style cartoon head (SVG <g>) — the "Kalirajan" character, drawn
 * from his photo: oval face with full cheeks, high hairline receding at the
 * temples, short neat black hair greying above the ears, a stray tuft on top,
 * large ears, almond brown eyes, broad nose, full lips, medium moustache and a
 * short trimmed beard along the jaw and chin (grey at the chin).
 * Drawn around a 0..120 x 0..142 local box; position it with transform.
 */
export default function CartoonHead({
  transform,
  skin = "#9c6542",
  skinShade = "#6a3f26",
  hair = "#15100c",
  glasses = false,
  smile = "soft",
  blink = true,
  idPrefix = "h",
}: {
  transform?: string;
  skin?: string;
  skinShade?: string;
  hair?: string;
  glasses?: boolean;
  smile?: "open" | "soft";
  blink?: boolean;
  idPrefix?: string;
}) {
  const id = (n: string) => `${idPrefix}-${n}`;
  const face =
    "M60 6 C88 6 108 26 110 58 C112 78 110 96 104 110 C96 128 80 140 60 141 C40 140 24 128 16 110 C10 96 8 78 10 58 C12 26 32 6 60 6 Z";
  const hairPath =
    "M9 64 C4 36 14 8 40 0 C54 -5 70 -5 84 0 C106 8 116 36 111 64 L107 62 C106 46 102 30 92 20 C82 23 72 26 60 26 C48 26 38 23 28 20 C18 30 14 46 13 62 Z";
  const beard =
    "M12 84 C14 100 18 112 24 122 C34 136 46 141 60 141 C74 141 86 136 96 122 C102 112 106 100 108 84 C105 103 98 116 86 123 C80 126 77 119 73 116 C67 118 53 118 47 116 C43 119 40 126 34 123 C22 116 15 103 12 84 Z";
  const eyeL = "M27 63 Q38 53.5 49 63 Q38 69.5 27 63 Z";
  const eyeR = "M71 63 Q82 53.5 93 63 Q82 69.5 71 63 Z";
  return (
    <g transform={transform}>
      <defs>
        <radialGradient id={id("face")} cx="46%" cy="40%" r="68%">
          <stop offset="0%" stopColor="#bd845c" />
          <stop offset="50%" stopColor={skin} />
          <stop offset="100%" stopColor={skinShade} />
        </radialGradient>
        <linearGradient id={id("hair")} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3a2e26" />
          <stop offset="50%" stopColor={hair} />
          <stop offset="100%" stopColor="#0a0705" />
        </linearGradient>
        <radialGradient id={id("beard")} cx="50%" cy="92%" r="60%">
          <stop offset="0%" stopColor="#8d857c" />
          <stop offset="45%" stopColor="#3b312a" />
          <stop offset="100%" stopColor="#1e1712" />
        </radialGradient>
        <radialGradient id={id("iris")} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#7a4b2a" />
          <stop offset="100%" stopColor="#24130a" />
        </radialGradient>
        <clipPath id={id("hairclip")}><path d={hairPath} /></clipPath>
        <clipPath id={id("eyeL")}><path d={eyeL} /></clipPath>
        <clipPath id={id("eyeR")}><path d={eyeR} /></clipPath>
      </defs>

      {/* large ears */}
      <ellipse cx="5" cy="80" rx="10.5" ry="17" fill={skinShade} />
      <ellipse cx="115" cy="80" rx="10.5" ry="17" fill={skinShade} />
      <path d="M4 70 Q-1 80 4 92" stroke="#4a2b18" strokeWidth="2.4" fill="none" strokeLinecap="round" />
      <path d="M116 70 Q121 80 116 92" stroke="#4a2b18" strokeWidth="2.4" fill="none" strokeLinecap="round" />

      {/* face + 3D shading */}
      <path d={face} fill={`url(#${id("face")})`} />
      <ellipse cx="56" cy="36" rx="26" ry="10" fill="#fff" opacity=".1" />
      <path d="M12 70 C12 96 22 120 40 134" stroke="#000" strokeOpacity=".08" strokeWidth="6" fill="none" />
      <path d="M108 70 C108 96 98 120 80 134" stroke="#000" strokeOpacity=".1" strokeWidth="6" fill="none" />

      {/* hair: shadow + main + grey sides + top shine + stray tuft */}
      <path d={hairPath} fill="#000" opacity=".22" transform="translate(0 3)" />
      <path d={hairPath} fill={`url(#${id("hair")})`} />
      <g clipPath={`url(#${id("hairclip")})`}>
        <ellipse cx="9" cy="54" rx="11" ry="18" fill="#8f8880" opacity=".4" />
        <ellipse cx="111" cy="54" rx="11" ry="18" fill="#8f8880" opacity=".35" />
      </g>
      <path d="M32 7 C46 0 72 -1 88 6" stroke="#fff" strokeOpacity=".15" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M60 -2 C62 -10 68 -15 74 -16 M64 -2 C68 -8 72 -10 77 -10" stroke={hair} strokeWidth="2.2" strokeLinecap="round" fill="none" />

      {/* eyebrows — medium, gently arched */}
      <path d="M26 52 Q37 45.5 49 50" stroke={hair} strokeWidth="4.6" strokeLinecap="round" fill="none" />
      <path d="M71 50 Q83 45.5 94 52" stroke={hair} strokeWidth="4.6" strokeLinecap="round" fill="none" />

      {/* almond eyes */}
      <g className={blink ? "cartoon-blink" : undefined}>
        <path d={eyeL} fill="#f3ebe1" />
        <path d={eyeR} fill="#f3ebe1" />
        <g clipPath={`url(#${id("eyeL")})`}>
          <circle cx="38" cy="62" r="5.3" fill={`url(#${id("iris")})`} />
          <circle cx="38" cy="62" r="2.3" fill="#0b0604" />
          <circle cx="39.8" cy="60.2" r="1.3" fill="#fff" />
        </g>
        <g clipPath={`url(#${id("eyeR")})`}>
          <circle cx="82" cy="62" r="5.3" fill={`url(#${id("iris")})`} />
          <circle cx="82" cy="62" r="2.3" fill="#0b0604" />
          <circle cx="83.8" cy="60.2" r="1.3" fill="#fff" />
        </g>
        <path d="M26 63 Q38 53.5 50 62.5" stroke="#1f120a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M70 62.5 Q82 53.5 94 63" stroke="#1f120a" strokeWidth="2.4" fill="none" strokeLinecap="round" />
        <path d="M30 67 Q38 70 46 67" stroke={skinShade} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".7" />
        <path d="M74 67 Q82 70 90 67" stroke={skinShade} strokeWidth="1.4" fill="none" strokeLinecap="round" opacity=".7" />
      </g>

      {glasses && (
        <g>
          <rect x="24" y="54" width="28" height="19" rx="7" fill="rgba(250,204,21,0.08)" stroke="#facc15" strokeWidth="2.4" />
          <rect x="68" y="54" width="28" height="19" rx="7" fill="rgba(250,204,21,0.08)" stroke="#facc15" strokeWidth="2.4" />
          <path d="M52 62 Q60 58 68 62" stroke="#facc15" strokeWidth="2.2" fill="none" />
        </g>
      )}

      {/* broad, rounded nose */}
      <path d="M55 64 Q54 76 53 84" stroke={skinShade} strokeWidth="2.2" strokeLinecap="round" fill="none" opacity=".55" />
      <circle cx="60" cy="87" r="7" fill={skinShade} opacity=".12" />
      <ellipse cx="61" cy="84" rx="3.2" ry="4.5" fill="#fff" opacity=".14" />
      <path d="M48 87 Q47 94 54 94.5" stroke={skinShade} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M72 87 Q73 94 66 94.5" stroke={skinShade} strokeWidth="2.2" strokeLinecap="round" fill="none" />
      <path d="M55 95 Q60 97.5 65 95" stroke="#4a2b18" strokeWidth="2" strokeLinecap="round" fill="none" />

      {/* short trimmed beard: jawline + chin, grey at the chin */}
      <path d={beard} fill="#1e1712" opacity=".22" stroke="#1e1712" strokeWidth="3" strokeOpacity=".18" />
      <path d={beard} fill={`url(#${id("beard")})`} opacity=".88" />
      <g stroke="#d6cfc5" strokeWidth=".9" strokeLinecap="round" opacity=".5">
        <path d="M54 129 l.6 3.5" /><path d="M59 131 l0 4" /><path d="M64 129 l-.6 3.5" /><path d="M50 125 l1 3" /><path d="M69 125 l-1 3" />
      </g>
      {/* moustache joining the beard at the mouth corners */}
      <path d="M44 103 Q43 110 46 117" stroke={hair} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".4" />
      <path d="M76 103 Q77 110 74 117" stroke={hair} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity=".4" />
      <path d="M41 102 Q50 96 60 99 Q70 96 79 102 Q74 105 68 103.5 Q60 101.5 52 103.5 Q46 105 41 102 Z" fill={hair} />

      {/* full lips */}
      {smile === "open" ? (
        <g>
          <path d="M47 106 Q60 119 73 106 Q60 109 47 106 Z" fill="#4a1d1a" />
          <path d="M49 106.6 Q60 109.5 71 106.6 L70 109 Q60 111.5 50 109 Z" fill="#fff" />
        </g>
      ) : (
        <g>
          <path d="M47 106 Q53 103.5 60 105.5 Q67 103.5 73 106 Q60 108.5 47 106 Z" fill="#6b392c" />
          <path d="M47.5 106.3 Q60 115.5 72.5 106.3 Q60 109 47.5 106.3 Z" fill="#874c3c" />
          <ellipse cx="60" cy="110" rx="5" ry="1.4" fill="#fff" opacity=".18" />
        </g>
      )}
    </g>
  );
}
