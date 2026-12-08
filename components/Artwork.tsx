import Image from "next/image";
import { images, type ImageEntry, type Motif } from "@/content/images";
import type { ImageRef } from "@/content/types";

/** Blend two hex colours. t=0 → a, t=1 → b */
function mix(a: string, b: string, t: number) {
  const pa = [1, 3, 5].map((i) => parseInt(a.slice(i, i + 2), 16));
  const pb = [1, 3, 5].map((i) => parseInt(b.slice(i, i + 2), 16));
  return `#${pa.map((v, i) => Math.round(v + (pb[i] - v) * t).toString(16).padStart(2, "0")).join("")}`;
}

function MotifShapes({ motif, p }: { motif: Motif; p: ImageEntry["palette"] }) {
  const [bg, mid, fg] = p;
  const m1 = mix(bg, mid, 0.45);
  const m2 = mix(mid, fg, 0.35);
  const m3 = mix(mid, fg, 0.7);
  switch (motif) {
    case "hills":
      return (
        <>
          <circle cx="590" cy="190" r="70" fill={mix(bg, "#ffffff", 0.5)} />
          <path d="M0 330 C120 260 220 250 330 300 S560 230 800 280 V600 H0Z" fill={m1} />
          <path d="M0 400 C140 330 260 360 380 390 S620 320 800 360 V600 H0Z" fill={mid} />
          <path d="M0 470 C160 420 300 450 420 480 S650 430 800 450 V600 H0Z" fill={m2} />
          <path d="M0 540 C200 500 360 520 500 545 S700 515 800 525 V600 H0Z" fill={fg} />
        </>
      );
    case "river":
      return (
        <>
          <path d="M0 300 C150 240 300 270 420 250 S650 220 800 260 V600 H0Z" fill={m1} />
          <path d="M0 380 C200 330 330 360 470 340 S680 320 800 340 V600 H0Z" fill={mid} />
          <path d="M260 600 C330 520 300 470 420 430 S600 390 800 395 V430 C640 430 520 450 470 490 S420 560 420 600Z" fill={mix(bg, "#ffffff", 0.35)} />
          <path d="M0 470 C80 455 160 470 230 520 S270 600 260 600 H0Z" fill={m3} />
          <path d="M440 600 C460 540 520 500 620 480 S760 470 800 470 V600Z" fill={fg} />
        </>
      );
    case "paddies":
      return (
        <>
          <circle cx="200" cy="170" r="60" fill={mix(bg, "#ffffff", 0.45)} />
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <path key={i} d={`M0 ${280 + i * 48} C200 ${262 + i * 48} 520 ${300 + i * 48} 800 ${270 + i * 48} V600 H0Z`} fill={mix(m1, fg, i / 7)} />
          ))}
          <g fill={fg}>
            <rect x="640" y="150" width="6" height="140" />
            <circle cx="643" cy="150" r="34" />
            <rect x="700" y="180" width="5" height="110" />
            <circle cx="702" cy="182" r="26" />
          </g>
        </>
      );
    case "mangrove":
      return (
        <>
          <rect y="380" width="800" height="220" fill={mix(bg, mid, 0.3)} />
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={`w${i}`} d={`M0 ${410 + i * 38} Q200 ${400 + i * 38} 400 ${410 + i * 38} T800 ${410 + i * 38}`} stroke={mix(bg, "#ffffff", 0.5)} strokeWidth="2" fill="none" opacity="0.6" />
          ))}
          {[120, 330, 560, 720].map((x, i) => (
            <g key={x} stroke={fg} strokeWidth="7" fill="none" strokeLinecap="round">
              <path d={`M${x} 250 C${x - 40} 330 ${x - 70} 360 ${x - 90} 420`} />
              <path d={`M${x} 250 C${x + 10} 340 ${x + 20} 380 ${x + 10} 425`} />
              <path d={`M${x} 250 C${x + 50} 320 ${x + 80} 370 ${x + 100} 420`} />
              <ellipse cx={x} cy={200 + (i % 2) * 20} rx={110 - (i % 2) * 20} ry="70" fill={i % 2 ? mid : m2} stroke="none" />
            </g>
          ))}
        </>
      );
    case "coast":
      return (
        <>
          <path d="M80 420 C90 260 140 200 190 180 C240 200 260 300 270 420Z" fill={m2} />
          <path d="M230 420 C240 300 290 230 330 240 C370 260 380 340 390 420Z" fill={mid} />
          <path d="M560 420 C570 230 620 150 690 140 C740 170 760 300 770 420Z" fill={m3} />
          <rect y="410" width="800" height="190" fill={mix(mid, bg, 0.35)} />
          {[0, 1, 2, 3].map((i) => (
            <path key={i} d={`M0 ${450 + i * 40} Q200 ${440 + i * 40} 400 ${450 + i * 40} T800 ${450 + i * 40}`} stroke={mix(bg, "#ffffff", 0.6)} strokeWidth="2.5" fill="none" opacity="0.7" />
          ))}
          <path d="M0 560 C200 540 400 560 520 600 H0Z" fill={mix(bg, "#f2e6c8", 0.6)} />
        </>
      );
    case "weave":
      return (
        <>
          {Array.from({ length: 9 }).map((_, r) =>
            Array.from({ length: 11 }).map((__, c) => {
              const x = c * 80 - (r % 2) * 40;
              const y = r * 70;
              const color = (r + c) % 3 === 0 ? mid : (r + c) % 3 === 1 ? fg : mix(bg, mid, 0.25);
              return <path key={`${r}-${c}`} d={`M${x} ${y + 35} L${x + 40} ${y} L${x + 80} ${y + 35} L${x + 40} ${y + 70}Z`} fill={color} opacity={0.92} />;
            }),
          )}
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((r) => (
            <rect key={r} y={r * 70 + 32} width="800" height="6" fill={bg} opacity="0.55" />
          ))}
        </>
      );
    case "solar":
      return (
        <>
          <circle cx="620" cy="160" r="80" fill={mix(mid, "#ffffff", 0.35)} />
          <path d="M0 430 C200 400 500 420 800 400 V600 H0Z" fill={mix(mid, fg, 0.25)} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <path key={`${r}${c}`} d={`M${90 + c * 120 + r * 40} ${470 - r * 55} l100 0 l-30 -45 l-100 0Z`} fill={fg} stroke={mix(fg, "#ffffff", 0.35)} strokeWidth="2" />
            )),
          )}
          <path d="M0 540 C200 520 500 540 800 525 V600 H0Z" fill={mix(fg, mid, 0.2)} />
        </>
      );
    case "room":
      return (
        <>
          <rect x="460" y="90" width="230" height="250" rx="6" fill={mix(bg, "#ffffff", 0.45)} />
          <path d="M460 215 H690 M575 90 V340" stroke={mid} strokeWidth="8" />
          <path d="M120 80 C110 260 90 380 70 460 H360 C340 380 320 260 310 80Z" fill={mix(bg, "#ffffff", 0.7)} opacity="0.8" />
          <rect y="440" width="800" height="160" fill={m2} />
          <rect x="60" y="460" width="320" height="60" rx="6" fill={mid} />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={70 + i * 52} y="462" width="24" height="56" fill={m3} opacity="0.45" />
          ))}
        </>
      );
    case "ledger":
      return (
        <>
          <rect x="140" y="80" width="520" height="460" rx="10" fill={mix(bg, "#ffffff", 0.6)} transform="rotate(-4 400 310)" />
          <g transform="rotate(-4 400 310)">
            {Array.from({ length: 12 }).map((_, i) => (
              <path key={i} d={`M170 ${130 + i * 34} H630`} stroke={mid} strokeWidth="2" opacity="0.6" />
            ))}
            <path d="M330 100 V520 M480 100 V520" stroke={fg} strokeWidth="2" opacity="0.5" />
            {Array.from({ length: 8 }).map((_, i) => (
              <rect key={i} x={500} y={140 + i * 34} width={30 + ((i * 37) % 90)} height="10" rx="5" fill={fg} opacity="0.55" />
            ))}
          </g>
          <circle cx="680" cy="470" r="60" fill={mid} opacity="0.85" />
        </>
      );
    case "classroom":
      return (
        <>
          <rect x="80" y="90" width="300" height="190" rx="6" fill={fg} />
          {[0, 1, 2].map((i) => (
            <rect key={i} x={460 + i * 100} y="90" width="70" height="170" rx="4" fill={mix(bg, "#ffffff", 0.5)} />
          ))}
          <rect y="360" width="800" height="240" fill={m1} />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}${c}`} x={70 + c * 180 + r * 15} y={390 + r * 70} width="130" height="22" rx="4" fill={m3} />
            )),
          )}
        </>
      );
    case "stilts":
      return (
        <>
          <circle cx="160" cy="150" r="55" fill={mix(bg, "#ffffff", 0.5)} />
          <rect y="400" width="800" height="200" fill={mix(bg, mid, 0.5)} />
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M0 ${440 + i * 45} Q200 ${430 + i * 45} 400 ${440 + i * 45} T800 ${440 + i * 45}`} stroke={mix(bg, "#ffffff", 0.5)} strokeWidth="2" fill="none" opacity="0.6" />
          ))}
          <g fill={fg}>
            {[340, 400, 470, 530].map((x) => (
              <rect key={x} x={x} y="320" width="8" height="140" />
            ))}
            <rect x="320" y="250" width="240" height="80" />
            <path d="M300 255 L440 170 L580 255Z" fill={m3} />
          </g>
          <rect x="420" y="275" width="40" height="40" fill={mix(bg, "#ffffff", 0.3)} />
        </>
      );
  }
}

/**
 * Renders the image for a key in content/images.ts. If the entry has `src`, a real
 * photo is shown with next/image; otherwise a designed illustration is drawn.
 */
export function Artwork({ image, className = "", priority = false, sizes = "(min-width: 1024px) 33vw, 100vw" }: { image: ImageRef; className?: string; priority?: boolean; sizes?: string }) {
  const entry = images[image.key] ?? images.hero;
  if (entry.src) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image src={entry.src} alt={image.alt} fill sizes={sizes} preload={priority} loading={priority ? "eager" : undefined} fetchPriority={priority ? "high" : undefined} quality={70} className="object-cover" />
      </div>
    );
  }
  const [bg] = entry.palette;
  return (
    <div className={`relative overflow-hidden ${className}`} style={{ backgroundColor: bg }}>
      <svg viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full" role="img" aria-label={image.alt}>
        <title>{image.alt}</title>
        <MotifShapes motif={entry.motif} p={entry.palette} />
      </svg>
    </div>
  );
}
