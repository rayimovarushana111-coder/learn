import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig, Easing } from "remotion";

// ---------- palette ----------
const PAPER = "#EAD9BC", INK = "#3B2A22", BROWN = "#8A5A36", BROWN_L = "#A8794E", MUSTARD = "#D9A93F",
  SKY = "#A9C1D6", BORDO = "#8C2F3A", RED = "#B3262E", SKIN = "#F2D6BC", HIJAB = "#CDB497", CREAM = "#F6EEDD",
  SAGE = "#9DB38A", PINK = "#E3A9A0";
const HAND = "'Segoe Print', 'Comic Sans MS', cursive";
const SERIF = "Georgia, 'Times New Roman', serif";
const FPS = 30;
const S = (sec: number) => Math.round(sec * FPS);

// ---------- ssenariy: subtitrlar [sekund, matn] (*so'z* = qizil, tagi chizilgan) ----------
const CAPS: [number, string][] = [
  [0, "*200 mingga* bolani"], [1.4, "boshdan-oyoq"], [2.3, "kiyintirsa bo‘ladimi?"],
  [3.4, "Hozir *ko‘rsataman!*"],
  [4.8, "Mana *original* kofta,"], [6.6, "mana *shim,*"], [8.2, "mana *paypoq.*"],
  [10.0, "Hammasi *Nishon* tumanida,"], [12.4, "bizning *magazinda.*"], [14.6, "Narxi dona"], [16.0, "*200 mingdan.*"],
  [18.0, "Mato *yumshoq,*"], [20.2, "bolaning terisiga *qulay.*"], [22.6, "Faqat *original* tovar."],
  [25.0, "Farzandingiz"], [26.0, "*necha yoshda?*"], [27.4, "Izohda *yozing,*"], [28.8, "*tanlab beraman!*"],
];
const SCENES = [0, 3.4, 10.0, 18.0, 25.0];
export const DURATION = S(31);

// ---------- helpers ----------
const usePop = (startSec: number, damping = 11) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  return spring({ frame: f - S(startSec), fps, config: { damping, stiffness: 170, mass: 0.8 } });
};
const Pop: React.FC<{ at: number; x: number; y: number; children: React.ReactNode }> = ({ at, x, y, children }) => {
  const p = usePop(at);
  if (p <= 0.001) return null;
  return <g transform={`translate(${x} ${y}) scale(${p}) translate(${-x} ${-y})`} opacity={Math.min(1, p * 2)}>{children}</g>;
};
const Stamp: React.FC<{ at: number; x: number; y: number; text: string; rot?: number; size?: number }> = ({ at, x, y, text, rot = -8, size = 64 }) => {
  const f = useCurrentFrame(); const t = f - S(at);
  if (t < 0) return null;
  const k = interpolate(t, [0, 6], [2.4, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) });
  const o = interpolate(t, [0, 3], [0, 0.92], { extrapolateRight: "clamp" });
  const w = text.length * size * 0.62 + 50;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k})`} opacity={o}>
      <rect x={-w / 2} y={-size * 0.85} width={w} height={size * 1.5} rx={10} fill="none" stroke={RED} strokeWidth={7} />
      <rect x={-w / 2 + 10} y={-size * 0.85 + 10} width={w - 20} height={size * 1.5 - 20} rx={6} fill="none" stroke={RED} strokeWidth={2.5} />
      <text x={0} y={size * 0.28} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={size} fill={RED} letterSpacing={3}>{text}</text>
    </g>
  );
};
const Sign: React.FC<{ at: number; x: number; y: number; text: string; w?: number; size?: number }> = ({ at, x, y, text, w = 420, size = 58 }) => {
  const f = useCurrentFrame(); const { fps } = useVideoConfig();
  const p = spring({ frame: f - S(at), fps, config: { damping: 8, stiffness: 90 } });
  if (f < S(at)) return null;
  const drop = (1 - p) * -260; const swing = Math.sin((f - S(at)) / 9) * 2.5 * Math.exp(-(f - S(at)) / 40);
  return (
    <g transform={`translate(${x} ${y + drop}) rotate(${swing})`}>
      <line x1={-w / 3} y1={-200} x2={-w / 3} y2={-40} stroke={INK} strokeWidth={4} />
      <line x1={w / 3} y1={-200} x2={w / 3} y2={-40} stroke={INK} strokeWidth={4} />
      <rect x={-w / 2} y={-45} width={w} height={size * 1.6} rx={8} fill={BROWN_L} stroke={INK} strokeWidth={5} />
      <text x={0} y={size * 0.62} textAnchor="middle" fontFamily={SERIF} fontStyle="italic" fontWeight={700} fontSize={size} fill={INK}>{text}</text>
    </g>
  );
};

// ---------- qahramon: hijobli doodle qiz ----------
type Pose = "up" | "wave" | "point" | "open" | "hold" | "down";
const Girl: React.FC<{ x: number; y: number; pose: Pose; jump?: boolean; holding?: React.ReactNode }> = ({ x, y, pose, jump, holding }) => {
  const f = useCurrentFrame();
  const bob = jump ? -Math.abs(Math.sin(f / 6)) * 38 : Math.sin(f / 14) * 3;
  const blink = f % 95 < 4;
  const wv = Math.sin(f / 4) * 14;
  const hands: Record<Pose, [number, number, number, number]> = {
    up: [-100, -380, 100, -380], wave: [-70, -150, 95 + wv * 0.3, -370 + Math.abs(wv)], point: [-70, -150, 125, -250],
    open: [-112, -205, 112, -205], hold: [-38, -175, 38, -175], down: [-70, -145, 70, -145],
  };
  const [lx, ly, rx, ry] = hands[pose];
  const arm = (sx: number, hx: number, hy: number) => (
    <g>
      <path d={`M ${sx} -232 Q ${(sx + hx) / 2 + (sx < 0 ? -12 : 12)} ${(-232 + hy) / 2} ${hx} ${hy}`} stroke={INK} strokeWidth={19} fill="none" strokeLinecap="round" />
      <path d={`M ${sx} -232 Q ${(sx + hx) / 2 + (sx < 0 ? -12 : 12)} ${(-232 + hy) / 2} ${hx} ${hy}`} stroke={BORDO} strokeWidth={12} fill="none" strokeLinecap="round" />
      <circle cx={hx} cy={hy} r={10} fill={SKIN} stroke={INK} strokeWidth={4} />
    </g>
  );
  return (
    <g transform={`translate(${x} ${y + bob})`}>
      <ellipse cx={0} cy={-bob + 4} rx={70 + bob * 0.4} ry={10} fill={INK} opacity={0.12} />
      <ellipse cx={-24} cy={-6} rx={20} ry={9} fill={INK} />
      <ellipse cx={24} cy={-6} rx={20} ry={9} fill={INK} />
      <path d="M -40 -238 Q -52 -120 -82 -16 Q 0 -4 82 -16 Q 52 -120 40 -238 Z" fill={BORDO} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <path d="M -30 -120 Q 0 -110 30 -120" stroke={INK} strokeWidth={2.5} fill="none" opacity={0.35} />
      {arm(-36, lx, ly)}
      {arm(36, rx, ry)}
      {holding ? <g transform={`translate(${(lx + rx) / 2} ${(ly + ry) / 2})`}>{holding}</g> : null}
      <path d="M -66 -300 Q -66 -378 0 -380 Q 66 -378 66 -300 Q 70 -248 84 -222 Q 0 -200 -84 -222 Q -70 -248 -66 -300 Z" fill={HIJAB} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      <ellipse cx={0} cy={-300} rx={38} ry={44} fill={SKIN} stroke={INK} strokeWidth={4} />
      {blink ? (<><line x1={-19} y1={-306} x2={-9} y2={-306} stroke={INK} strokeWidth={4} /><line x1={9} y1={-306} x2={19} y2={-306} stroke={INK} strokeWidth={4} /></>)
        : (<><circle cx={-14} cy={-306} r={5} fill={INK} /><circle cx={14} cy={-306} r={5} fill={INK} /></>)}
      <circle cx={-25} cy={-288} r={6} fill="#E7A9A0" opacity={0.6} />
      <circle cx={25} cy={-288} r={6} fill="#E7A9A0" opacity={0.6} />
      <path d={pose === "up" || jump ? "M -14 -284 Q 0 -268 14 -284 Z" : "M -12 -284 Q 0 -274 12 -284"} stroke={INK} strokeWidth={4} fill={pose === "up" || jump ? "#7A2A2A" : "none"} strokeLinecap="round" />
    </g>
  );
};

// ---------- bolalar kiyimi ----------
type Kind = "kofta" | "shim" | "paypoq" | "kombinezon" | "kuylak";
const PATHS: Record<Kind, string> = {
  kofta: "M -60 -80 L -30 -95 Q 0 -75 30 -95 L 60 -80 L 110 -20 L 80 5 L 55 -25 L 55 90 L -55 90 L -55 -25 L -80 5 L -110 -20 Z",
  shim: "M -55 -90 L 55 -90 L 62 100 L 12 100 L 0 -20 L -12 100 L -62 100 Z",
  paypoq: "M -25 -90 L 25 -90 L 25 20 Q 70 30 70 70 Q 70 100 30 100 Q -25 100 -25 60 Z",
  kombinezon: "M -50 -90 L -25 -90 Q 0 -65 25 -90 L 50 -90 L 95 -50 L 70 -20 L 50 -40 L 50 40 Q 50 70 20 90 L 0 100 L -20 90 Q -50 70 -50 40 L -50 -40 L -70 -20 L -95 -50 Z",
  kuylak: "M -30 -95 Q 0 -75 30 -95 L 40 -40 L 90 100 L -90 100 L -40 -40 Z",
};
const Garment: React.FC<{ kind: Kind; x: number; y: number; fill: string; s?: number; rot?: number }> = ({ kind, x, y, fill, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={PATHS[kind]} fill={fill} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {kind === "kofta" ? <path d="M -30 -95 Q 0 -75 30 -95" stroke={INK} strokeWidth={4} fill="none" /> : null}
    {kind === "kofta" ? <circle cx={0} cy={10} r={14} fill={CREAM} stroke={INK} strokeWidth={3} /> : null}
    {kind === "paypoq" ? <rect x={-25} y={-90} width={50} height={18} fill={CREAM} stroke={INK} strokeWidth={4} /> : null}
    {kind === "shim" ? <line x1={-55} y1={-62} x2={55} y2={-62} stroke={INK} strokeWidth={4} /> : null}
    {kind === "kuylak" ? <path d="M -38 -30 Q 0 -10 38 -30" stroke={INK} strokeWidth={4} fill="none" /> : null}
  </g>
);
const Hanger: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}><path d="M 0 0 L 0 -18 Q 12 -30 0 -40" stroke={INK} strokeWidth={4} fill="none" /><path d="M 0 -18 L -50 8 L 50 8 Z" stroke={INK} strokeWidth={4} fill="none" strokeLinejoin="round" /></g>
);
const Heart: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M 0 20 C -40 -10 -30 -40 0 -22 C 30 -40 40 -10 0 20 Z" fill={RED} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

// ---------- sahnalar ----------
const GY = 1180;
const Ground = () => <path d="M -20 1180 Q 540 1172 1100 1182" stroke={INK} strokeWidth={5} fill="none" />;

// 1) Hook: 0–3.4
const Scene1 = () => {
  const f = useCurrentFrame();
  const q = usePop(2.4, 8);
  const items: [Kind, number, number, string, number, number][] = [
    ["kofta", 800, 560, SKY, 0.9, 10], ["shim", 270, 520, MUSTARD, 0.9, -8], ["paypoq", 860, 860, PINK, 0.8, 14], ["kombinezon", 220, 820, SAGE, 0.85, -12], ["kuylak", 640, 330, BORDO, 0.7, 6],
  ];
  return (
    <g>
      {items.map(([k, x, y, c, s, r], i) => <Pop key={k} at={0.3 + i * 0.35} x={x} y={y}><Garment kind={k} x={x} y={y + Math.sin(f / 10 + i) * 8} fill={c} s={s} rot={r} /></Pop>)}
      <Girl x={540} y={GY} pose="open" jump={f > S(2)} />
      <Stamp at={0.2} x={540} y={760} text="200 000" size={110} rot={-6} />
      {q > 0.01 ? <g transform={`translate(560 520) scale(${q})`}><text textAnchor="middle" fontFamily={HAND} fontSize={160} fill={RED} stroke={INK} strokeWidth={4}>?</text></g> : null}
    </g>
  );
};

// 2) Kiyimlar: 3.4–10
const Scene2 = () => {
  const f = useCurrentFrame();
  const bob = (i: number) => Math.sin(f / 12 + i) * 6;
  return (
    <g>
      {/* kiyim ilgichi stoykasi */}
      <Pop at={3.5} x={540} y={420}>
        <line x1={120} y1={400} x2={960} y2={400} stroke={INK} strokeWidth={8} strokeLinecap="round" />
        <line x1={120} y1={400} x2={120} y2={GY} stroke={INK} strokeWidth={8} /><line x1={960} y1={400} x2={960} y2={GY} stroke={INK} strokeWidth={8} />
      </Pop>
      <Pop at={4.8} x={260} y={600}><Hanger x={260} y={400} /><Garment kind="kofta" x={260} y={520 + bob(0)} fill={SKY} s={1.35} /></Pop>
      <Pop at={6.6} x={540} y={600}><Hanger x={540} y={400} /><Garment kind="shim" x={540} y={520 + bob(1)} fill={MUSTARD} s={1.35} /></Pop>
      <Pop at={8.2} x={820} y={600}><Hanger x={820} y={400} /><Garment kind="paypoq" x={820} y={520 + bob(2)} fill={PINK} s={1.35} /></Pop>
      <Stamp at={5.6} x={620} y={800} text="ORIGINAL" size={64} rot={-9} />
      <Pop at={6.8} x={540} y={840}><text x={540} y={850} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>Xitoydan</text></Pop>
      <Girl x={300} y={GY} pose={f < S(6.6) ? "point" : f < S(8.2) ? "open" : "up"} />
    </g>
  );
};

// 3) Narx va magazin: 10–18
const Scene3 = () => {
  const f = useCurrentFrame(); const t = f - S(10);
  const tag = usePop(14.4, 9);
  return (
    <g>
      <Pop at={10.1} x={540} y={700}>
        {/* magazin */}
        <rect x={150} y={640} width={780} height={540} rx={10} fill={CREAM} stroke={INK} strokeWidth={6} />
        <path d="M 120 640 L 150 520 H 930 L 960 640 Z" fill={RED} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => <path key={i} d={`M ${160 + i * 130} 640 q 32 40 65 0`} fill={i % 2 ? CREAM : MUSTARD} stroke={INK} strokeWidth={4} />)}
        <rect x={190} y={730} width={290} height={250} rx={8} fill={SKY} stroke={INK} strokeWidth={5} />
        <rect x={600} y={760} width={230} height={420} rx={8} fill={BROWN_L} stroke={INK} strokeWidth={5} />
        <circle cx={800} cy={980} r={10} fill={INK} />
      </Pop>
      <Pop at={10.9} x={540} y={450}><Sign at={10.9} x={540} y={470} text="NISHON" w={420} size={60} /></Pop>
      <Pop at={11.8} x={340} y={850}><Garment kind="kofta" x={260} y={870} fill={MUSTARD} s={0.7} /><Garment kind="kuylak" x={400} y={870} fill={BORDO} s={0.6} /></Pop>
      {t > S(2.4) ? <Pop at={12.4} x={540} y={1240}><text x={540} y={1250} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={INK}>📍 Nishon tumani</text></Pop> : null}
      {tag > 0.01 ? (
        <g transform={`translate(720 1000) rotate(${-8 + Math.sin(f / 7) * 3}) scale(${tag})`}>
          <path d="M -200 -60 L 130 -60 L 200 0 L 130 60 L -200 60 Z" fill={MUSTARD} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
          <circle cx={150} cy={0} r={12} fill={PAPER} stroke={INK} strokeWidth={4} />
          <text x={-20} y={22} textAnchor="middle" fontFamily={SERIF} fontWeight={700} fontSize={64} fill={INK}>200 000</text>
        </g>) : null}
      <Pop at={16.2} x={800} y={820}><text x={800} y={830} textAnchor="middle" fontFamily={HAND} fontSize={44} fill={RED}>dona narxi</text></Pop>
      <Girl x={170} y={GY} pose={t < S(4.4) ? "wave" : "point"} />
    </g>
  );
};

// 4) Mato: 18–25
const Scene4 = () => {
  const f = useCurrentFrame();
  const waves = (i: number) => `M 0 ${i * 24} q 40 ${-12 + Math.sin(f / 10 + i) * 6} 80 0 t 80 0 t 80 0 t 80 0`;
  return (
    <g>
      <Pop at={18.1} x={540} y={620}>
        <g transform="translate(250 380)">
          <rect x={0} y={0} width={580} height={420} rx={20} fill={SKY} stroke={INK} strokeWidth={6} />
          {Array.from({ length: 16 }).map((_, i) => <path key={i} d={waves(i)} transform="translate(100 0)" stroke={CREAM} strokeWidth={4} fill="none" opacity={0.7} strokeLinecap="round" />)}
          <rect x={0} y={0} width={580} height={420} rx={20} fill="none" stroke={INK} strokeWidth={6} />
        </g>
      </Pop>
      <Pop at={19.0} x={540} y={330}><text x={540} y={340} textAnchor="middle" fontFamily={HAND} fontSize={52} fill={INK}>nozik, yumshoq mato ☁</text></Pop>
      <Pop at={20.4} x={870} y={360}><Heart x={880} y={360} s={1.6} /></Pop>
      <Pop at={20.8} x={210} y={420}><Heart x={190} y={430} s={1.1} /></Pop>
      <Pop at={21.2} x={850} y={820}>
        <g transform="translate(850 850)">
          <circle cx={0} cy={0} r={70} fill={SKIN} stroke={INK} strokeWidth={5} />
          <circle cx={-24} cy={-8} r={7} fill={INK} /><circle cx={24} cy={-8} r={7} fill={INK} />
          <path d="M -18 24 Q 0 40 18 24" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
          <circle cx={-44} cy={14} r={9} fill={PINK} opacity={0.7} /><circle cx={44} cy={14} r={9} fill={PINK} opacity={0.7} />
          <path d="M -8 -68 Q 0 -90 12 -70" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
        </g>
      </Pop>
      <Stamp at={22.6} x={640} y={960} text="ORIGINAL" size={74} rot={-8} />
      <Girl x={180} y={GY} pose={f < S(22.6) ? "open" : "up"} jump={f > S(23.4) && f < S(24.8)} />
    </g>
  );
};

// 5) CTA: 25–31
const Scene5 = () => {
  const f = useCurrentFrame();
  const bubble = (at: number, x: number, y: number, txt: string, c: string) => (
    <Pop at={at} x={x} y={y}>
      <rect x={x - 110} y={y - 44} width={220} height={78} rx={30} fill={c} stroke={INK} strokeWidth={5} />
      <text x={x} y={y + 12} textAnchor="middle" fontFamily={HAND} fontSize={40} fill={INK}>{txt}</text>
    </Pop>
  );
  return (
    <g>
      <Sign at={25.1} x={560} y={430} text="Necha yoshda?" w={620} size={56} />
      {bubble(26.6, 800, 760, "2 yosh", SKY)}
      {bubble(27.0, 360, 830, "5 yosh", PINK)}
      {bubble(27.4, 820, 920, "9 yosh", SAGE)}
      <Pop at={28.6} x={330} y={620}>
        <g transform={`translate(330 ${650 + Math.sin(f / 6) * 8})`}>
          <path d="M 0 40 C -50 -20 -50 -60 0 -60 C 50 -60 50 -20 0 40 Z" fill={RED} stroke={INK} strokeWidth={5} />
          <circle cx={0} cy={-26} r={14} fill={CREAM} stroke={INK} strokeWidth={4} />
        </g>
      </Pop>
      <Pop at={29.0} x={540} y={1060}><text x={540} y={1070} textAnchor="middle" fontFamily={HAND} fontSize={46} fill={INK}>Manzil profilda 👆</text></Pop>
      <Girl x={170} y={GY} pose="wave" />
    </g>
  );
};

// ---------- subtitr ----------
const Caption: React.FC = () => {
  const f = useCurrentFrame(); const sec = f / FPS;
  let i = -1; CAPS.forEach(([t], k) => { if (sec >= t - 0.05) i = k; });
  if (i < 0) return null;
  const [t0, txt] = CAPS[i];
  const k = interpolate(f - Math.round((t0 - 0.05) * FPS), [0, 5], [0.86, 1], { extrapolateRight: "clamp", easing: Easing.out(Easing.back(2)) });
  const parts = txt.split(/(\*[^*]+\*)/).filter(Boolean);
  return (
    <div style={{ position: "absolute", top: 1300, width: "100%", textAlign: "center", transform: `scale(${k})` }}>
      <span style={{ fontFamily: SERIF, fontStyle: "italic", fontWeight: 700, fontSize: 76, color: INK, lineHeight: 1.2, padding: "0 60px", display: "inline-block" }}>
        {parts.map((p, j) => p.startsWith("*")
          ? <span key={j} style={{ color: RED, textDecoration: "underline", textDecorationThickness: 6, textUnderlineOffset: 10 }}>{p.slice(1, -1)}</span>
          : <span key={j}>{p}</span>)}
      </span>
    </div>
  );
};

// ---------- asosiy ----------
const SCENE_COMPS = [Scene1, Scene2, Scene3, Scene4, Scene5];
export const Reels: React.FC = () => {
  const f = useCurrentFrame(); const sec = f / FPS;
  let si = 0; SCENES.forEach((t, k) => { if (sec >= t && k < SCENE_COMPS.length) si = k; });
  const Sc = SCENE_COMPS[si];
  const into = f - S(SCENES[si]);
  const fade = si === 0 ? 1 : interpolate(into, [0, 6], [0, 1], { extrapolateRight: "clamp" });
  const seed = Math.floor(f / 4) % 6;
  return (
    <AbsoluteFill style={{ backgroundColor: PAPER }}>
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute" }}>
        <defs>
          <filter id="wob" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves={2} seed={seed} />
            <feDisplacementMap in="SourceGraphic" scale={5} />
          </filter>
          <radialGradient id="vig" cx="50%" cy="45%" r="75%"><stop offset="60%" stopColor="#000" stopOpacity={0} /><stop offset="100%" stopColor="#5a3d22" stopOpacity={0.28} /></radialGradient>
        </defs>
        {[[160, 260, 90], [880, 340, 120], [300, 1500, 110], [900, 1650, 80], [620, 180, 60], [120, 900, 70], [980, 1000, 95]].map(([x, y, r], k) => (
          <circle key={k} cx={x} cy={y} r={r} fill="none" stroke="#C9B48F" strokeWidth={4} opacity={0.35} />))}
        <g filter="url(#wob)">
          <Ground />
          <g opacity={fade}><Sc /></g>
        </g>
        <rect width={1080} height={1920} fill="url(#vig)" />
      </svg>
      <Caption />
    </AbsoluteFill>
  );
};
