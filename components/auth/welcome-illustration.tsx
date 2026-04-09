import * as React from 'react';
import Svg, {
  Circle,
  Defs,
  Ellipse,
  LinearGradient,
  Path,
  Rect,
  Stop,
  G,
  Line,
} from 'react-native-svg';

export function WelcomeIllustration() {
  return (
    <Svg width="100%" height="100%" viewBox="0 0 360 340" fill="none">
      <Defs>
        {/* Warm background gradient */}
        <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FFF7ED" />
          <Stop offset="100%" stopColor="#FFEDD5" />
        </LinearGradient>
        {/* Counter surface */}
        <LinearGradient id="counterGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#F5F0E8" />
          <Stop offset="100%" stopColor="#E8DDD0" />
        </LinearGradient>
        {/* Container lid glass */}
        <LinearGradient id="lidGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
          <Stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.6" />
        </LinearGradient>
        {/* Green gradient for veggies */}
        <LinearGradient id="greenGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#86EFAC" />
          <Stop offset="100%" stopColor="#4ADE80" />
        </LinearGradient>
        {/* Orange gradient for carrots / peppers */}
        <LinearGradient id="orangeGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#FDB976" />
          <Stop offset="100%" stopColor="#F97316" />
        </LinearGradient>
        {/* Red gradient for tomatoes */}
        <LinearGradient id="redGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#FCA5A5" />
          <Stop offset="100%" stopColor="#EF4444" />
        </LinearGradient>
        {/* Grain / rice */}
        <LinearGradient id="grainGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FEF3C7" />
          <Stop offset="100%" stopColor="#FDE68A" />
        </LinearGradient>
        {/* Protein (chicken) */}
        <LinearGradient id="proteinGrad" x1="0" y1="0" x2="1" y2="1">
          <Stop offset="0%" stopColor="#FCD9A0" />
          <Stop offset="100%" stopColor="#D97706" />
        </LinearGradient>
        {/* Container body */}
        <LinearGradient id="containerGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
          <Stop offset="100%" stopColor="#F1F5F9" stopOpacity="0.9" />
        </LinearGradient>
        {/* Shadow */}
        <LinearGradient id="shadowGrad" x1="0" y1="0" x2="0" y2="1">
          <Stop offset="0%" stopColor="#C2A882" stopOpacity="0.25" />
          <Stop offset="100%" stopColor="#C2A882" stopOpacity="0" />
        </LinearGradient>
      </Defs>

      {/* ── Background ── */}
      <Rect width="360" height="340" fill="url(#bgGrad)" rx="24" />

      {/* Subtle decorative circles */}
      <Circle cx="310" cy="40" r="60" fill="#FED7AA" fillOpacity="0.3" />
      <Circle cx="40" cy="280" r="50" fill="#BBF7D0" fillOpacity="0.25" />
      <Circle cx="330" cy="260" r="35" fill="#FCA5A5" fillOpacity="0.2" />

      {/* ── Counter / table surface ── */}
      <Rect x="0" y="240" width="360" height="100" fill="url(#counterGrad)" rx="0" />
      <Line x1="0" y1="240" x2="360" y2="240" stroke="#D4C4AE" strokeWidth="1.5" />

      {/* ── Scattered fresh ingredients (background layer) ── */}

      {/* Herb sprig top-left */}
      <G transform="translate(28, 60) rotate(-20)">
        <Path d="M0 30 Q-4 15 -2 0" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <Ellipse cx="-5" cy="12" rx="5" ry="3" fill="#86EFAC" transform="rotate(-30 -5 12)" />
        <Ellipse cx="2" cy="6" rx="4" ry="2.5" fill="#4ADE80" transform="rotate(20 2 6)" />
        <Ellipse cx="-3" cy="20" rx="4" ry="2.5" fill="#86EFAC" transform="rotate(-10 -3 20)" />
      </G>

      {/* Cherry tomatoes cluster top-right */}
      <Circle cx="295" cy="80" r="11" fill="url(#redGrad)" />
      <Circle cx="312" cy="72" r="9" fill="url(#redGrad)" />
      <Circle cx="300" cy="65" r="8" fill="#FCA5A5" />
      <Path d="M295 69 Q296 64 299 62" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <Path d="M312 63 Q313 58 316 56" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />

      {/* Carrot top-left area */}
      <G transform="translate(55, 155) rotate(35)">
        <Path d="M0 0 L-5 28" stroke="url(#orangeGrad)" strokeWidth="7" strokeLinecap="round" />
        <Path d="M-5 28 L-3 38" stroke="#EA7C2B" strokeWidth="5" strokeLinecap="round" />
        {/* Carrot lines */}
        <Path d="M-2 8 L-6 8" stroke="#FDB976" strokeWidth="1" strokeLinecap="round" />
        <Path d="M-1 16 L-7 16" stroke="#FDB976" strokeWidth="1" strokeLinecap="round" />
        {/* Tops */}
        <Path d="M0 0 Q3 -6 1 -10" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        <Path d="M0 0 Q-3 -5 -1 -9" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      </G>

      {/* Lemon slice */}
      <G transform="translate(315, 155)">
        <Circle cx="0" cy="0" r="18" fill="#FEF08A" />
        <Circle cx="0" cy="0" r="14" fill="#FDE047" />
        <Path d="M0 -14 L0 14" stroke="#FEF08A" strokeWidth="1" />
        <Path d="M-14 0 L14 0" stroke="#FEF08A" strokeWidth="1" />
        <Path d="M-10 -10 L10 10" stroke="#FEF08A" strokeWidth="1" />
        <Path d="M10 -10 L-10 10" stroke="#FEF08A" strokeWidth="1" />
        <Circle cx="0" cy="0" r="4" fill="#FEF08A" />
        <Circle cx="0" cy="0" r="18" fill="none" stroke="#FCD34D" strokeWidth="2" />
      </G>

      {/* ── Main prep containers (foreground) ── */}

      {/* === Container LEFT (tall, rice + veggies) === */}
      <G transform="translate(40, 140)">
        {/* Shadow */}
        <Ellipse cx="55" cy="106" rx="50" ry="8" fill="url(#shadowGrad)" />
        {/* Container body */}
        <Rect x="5" y="20" width="100" height="82" rx="10" fill="url(#containerGrad)" stroke="#E2E8F0" strokeWidth="1" />
        {/* Rice / grain fill */}
        <Rect x="8" y="52" width="94" height="47" rx="0" fill="url(#grainGrad)" />
        {/* Rice texture dots */}
        {[16, 26, 36, 46, 56, 66, 76, 86, 96].map((x, i) =>
          [58, 65, 72, 79, 86, 93].map((y, j) => (
            <Ellipse key={`r-${i}-${j}`} cx={x} cy={y} rx="2" ry="1" fill="#FDE68A" transform={`rotate(${(i + j) * 25} ${x} ${y})`} />
          ))
        )}
        {/* Broccoli florets */}
        <Circle cx="25" cy="42" r="10" fill="#4ADE80" />
        <Circle cx="35" cy="35" r="8" fill="#22C55E" />
        <Circle cx="47" cy="38" r="9" fill="#4ADE80" />
        <Circle cx="57" cy="32" r="7" fill="#16A34A" />
        <Circle cx="67" cy="37" r="9" fill="#4ADE80" />
        <Circle cx="78" cy="34" r="8" fill="#22C55E" />
        <Circle cx="88" cy="40" r="7" fill="#4ADE80" />
        {/* Broccoli stems */}
        <Path d="M25 48 L25 54" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        <Path d="M47 44 L47 54" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        <Path d="M78 42 L78 54" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
        {/* Container lid */}
        <Rect x="5" y="12" width="100" height="16" rx="5" fill="url(#lidGrad)" stroke="#BAE6FD" strokeWidth="1" />
        {/* Lid handle */}
        <Rect x="42" y="8" width="26" height="8" rx="4" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
      </G>

      {/* === Container CENTER (wide, protein + peppers) === */}
      <G transform="translate(130, 158)">
        {/* Shadow */}
        <Ellipse cx="50" cy="96" rx="46" ry="7" fill="url(#shadowGrad)" />
        {/* Body */}
        <Rect x="0" y="18" width="100" height="74" rx="10" fill="url(#containerGrad)" stroke="#E2E8F0" strokeWidth="1" />
        {/* Protein (grilled chicken slices) */}
        <Ellipse cx="30" cy="55" rx="22" ry="16" fill="url(#proteinGrad)" />
        <Path d="M12 52 Q30 44 48 52" stroke="#D97706" strokeWidth="1.5" fill="none" />
        <Path d="M14 58 Q30 50 46 58" stroke="#D97706" strokeWidth="1.5" fill="none" />
        <Ellipse cx="30" cy="55" rx="22" ry="16" fill="none" stroke="#B45309" strokeWidth="1" />
        {/* Grill marks */}
        <Path d="M18 48 L22 62" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M28 46 L32 60" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        <Path d="M38 48 L42 62" stroke="#92400E" strokeWidth="1.5" strokeLinecap="round" />
        {/* Bell pepper slices */}
        <Path d="M58 40 Q72 35 80 45 Q82 60 72 68 Q60 70 56 60 Z" fill="#EF4444" fillOpacity="0.85" />
        <Path d="M64 42 Q72 52 64 65" stroke="#DC2626" strokeWidth="1" fill="none" />
        <Path d="M62 42 Q52 35 60 28 Q70 24 74 36" fill="#FCD34D" fillOpacity="0.85" />
        <Path d="M66 30 Q68 40 62 44" stroke="#CA8A04" strokeWidth="1" fill="none" />
        {/* Lid */}
        <Rect x="0" y="10" width="100" height="14" rx="5" fill="url(#lidGrad)" stroke="#BAE6FD" strokeWidth="1" />
        <Rect x="37" y="6" width="26" height="8" rx="4" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
      </G>

      {/* === Container RIGHT (tall, salad) === */}
      <G transform="translate(240, 145)">
        {/* Shadow */}
        <Ellipse cx="50" cy="100" rx="46" ry="7" fill="url(#shadowGrad)" />
        {/* Body */}
        <Rect x="0" y="20" width="98" height="78" rx="10" fill="url(#containerGrad)" stroke="#E2E8F0" strokeWidth="1" />
        {/* Leafy greens base */}
        <Path d="M5 70 Q25 55 49 65 Q70 55 93 68 L93 95 Q70 90 49 95 Q25 92 5 95 Z" fill="#86EFAC" />
        {/* Lettuce leaves */}
        <Path d="M10 65 Q25 50 35 62" stroke="#4ADE80" strokeWidth="2" fill="none" strokeLinecap="round" />
        <Path d="M30 60 Q45 48 55 60" stroke="#22C55E" strokeWidth="2" fill="none" strokeLinecap="round" />
        <Path d="M55 62 Q68 50 80 63" stroke="#4ADE80" strokeWidth="2" fill="none" strokeLinecap="round" />
        {/* Cucumber slices */}
        <Circle cx="20" cy="50" r="10" fill="#86EFAC" stroke="#4ADE80" strokeWidth="1" />
        <Circle cx="20" cy="50" r="6" fill="#DCFCE7" />
        <Circle cx="44" cy="44" r="9" fill="#86EFAC" stroke="#4ADE80" strokeWidth="1" />
        <Circle cx="44" cy="44" r="5" fill="#DCFCE7" />
        {/* Radish */}
        <Circle cx="68" cy="48" r="9" fill="#FB7185" />
        <Circle cx="68" cy="48" r="5" fill="#FECDD3" />
        <Path d="M68 39 Q70 34 72 31" stroke="#4ADE80" strokeWidth="1.5" fill="none" strokeLinecap="round" />
        {/* Cherry tomatoes in salad */}
        <Circle cx="82" cy="55" r="7" fill="#EF4444" />
        <Circle cx="82" cy="55" r="3" fill="#FCA5A5" fillOpacity="0.5" />
        {/* Lid */}
        <Rect x="0" y="12" width="98" height="14" rx="5" fill="url(#lidGrad)" stroke="#BAE6FD" strokeWidth="1" />
        <Rect x="36" y="8" width="26" height="8" rx="4" fill="#E0F2FE" stroke="#BAE6FD" strokeWidth="1" />
      </G>

      {/* ── Small utensils ── */}
      {/* Fork */}
      <G transform="translate(22, 190) rotate(-10)">
        <Rect x="-2" y="0" width="4" height="36" rx="2" fill="#94A3B8" />
        <Rect x="-5" y="0" width="2" height="14" rx="1" fill="#94A3B8" />
        <Rect x="3" y="0" width="2" height="14" rx="1" fill="#94A3B8" />
        <Path d="M-5 14 Q-2 18 2 18 Q5 18 5 14" fill="#94A3B8" />
      </G>

      {/* Measuring spoon */}
      <G transform="translate(326, 195) rotate(15)">
        <Rect x="-2" y="10" width="4" height="28" rx="2" fill="#94A3B8" />
        <Ellipse cx="0" cy="8" rx="8" ry="5" fill="#CBD5E1" stroke="#94A3B8" strokeWidth="1" />
      </G>
    </Svg>
  );
}
