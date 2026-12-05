import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";

// One classic tooth silhouette (44 x 48 box, crown at top, roots at bottom).
// Upper teeth are flipped so their roots point up into the gum.
const TOOTH_PATH =
  "M22 3 C15 0 6 2 4 10 C2 17 5 24 6 31 C7 38 8 46 12 46 C16 46 16 38 22 38 C28 38 28 46 32 46 C36 46 37 38 38 31 C39 24 42 17 40 10 C38 2 29 0 22 3 Z";

const TYPE_INFO = {
  central: {
    label: "Central incisor",
    concern:
      "Your most visible tooth — the star of your smile. Chips, gaps and stains show here first, which is why whitening and cosmetic care usually start with these.",
    service: "Teeth Whitening",
  },
  lateral: {
    label: "Lateral incisor",
    concern:
      "Frames the outline of your smile. Slightly smaller than the central incisor and prone to edge chips — small repairs here make a big visual difference.",
    service: "Teeth Whitening",
  },
  canine: {
    label: "Canine",
    concern:
      "The pointed tearing tooth and the cornerstone of your bite. If canines sit out of line, the whole bite feels it — orthodontics often starts by guiding these into place.",
    service: "Braces & Aligners",
  },
  premolar: {
    label: "Premolar",
    concern:
      "Crushes and tears food between the canines and molars. Premolars are among the most commonly filled teeth — their grooves hold onto plaque.",
    service: "General Dentistry",
  },
  molar: {
    label: "Molar",
    concern:
      "Your main chewing teeth, taking the heaviest bite force. Deep fissures trap food, so molars are the most common site for cavities — and for root canal treatment when decay reaches the nerve.",
    service: "Root Canal Treatment",
  },
  wisdom: {
    label: "Wisdom tooth",
    concern:
      "The last tooth to arrive, often with no room to spare. Impacted wisdom teeth can cause pain, swelling and crowding — many are removed before they cause trouble.",
    service: "General Dentistry",
  },
};

// Screen order follows a real dental chart: the patient's right side is on
// the viewer's left. [fdi, type, display name]
const UPPER = [
  [18, "wisdom", "Upper right wisdom tooth"],
  [17, "molar", "Upper right second molar"],
  [16, "molar", "Upper right first molar"],
  [15, "premolar", "Upper right second premolar"],
  [14, "premolar", "Upper right first premolar"],
  [13, "canine", "Upper right canine"],
  [12, "lateral", "Upper right lateral incisor"],
  [11, "central", "Upper right central incisor"],
  [21, "central", "Upper left central incisor"],
  [22, "lateral", "Upper left lateral incisor"],
  [23, "canine", "Upper left canine"],
  [24, "premolar", "Upper left first premolar"],
  [25, "premolar", "Upper left second premolar"],
  [26, "molar", "Upper left first molar"],
  [27, "molar", "Upper left second molar"],
  [28, "wisdom", "Upper left wisdom tooth"],
];

const LOWER = [
  [48, "wisdom", "Lower right wisdom tooth"],
  [47, "molar", "Lower right second molar"],
  [46, "molar", "Lower right first molar"],
  [45, "premolar", "Lower right second premolar"],
  [44, "premolar", "Lower right first premolar"],
  [43, "canine", "Lower right canine"],
  [42, "lateral", "Lower right lateral incisor"],
  [41, "central", "Lower right central incisor"],
  [31, "central", "Lower left central incisor"],
  [32, "lateral", "Lower left lateral incisor"],
  [33, "canine", "Lower left canine"],
  [34, "premolar", "Lower left first premolar"],
  [35, "premolar", "Lower left second premolar"],
  [36, "molar", "Lower left first molar"],
  [37, "molar", "Lower left second molar"],
  [38, "wisdom", "Lower left wisdom tooth"],
];

const TYPE_SCALE = {
  central: 0.92,
  lateral: 0.85,
  canine: 0.88,
  premolar: 0.95,
  molar: 1.12,
  wisdom: 1.05,
};

function archPositions(teeth, { cx, cy, rx, ry, from, to, flip }) {
  return teeth.map(([fdi, type, name], i) => {
    const theta = ((from + ((to - from) * i) / (teeth.length - 1)) * Math.PI) / 180;
    const x = cx + rx * Math.cos(theta);
    const y = cy - ry * Math.sin(theta);
    const tilt = (Math.cos(theta) * (flip ? -26 : 26)).toFixed(1);
    return { fdi, type, name, x, y, tilt, flip };
  });
}

function Tooth({ tooth, selected, onSelect }) {
  const s = TYPE_SCALE[tooth.type];
  const fill = selected ? "#FF7A59" : "#FFFDF8";
  const stroke = selected ? "#F0603D" : "#16423C";
  return (
    <g
      transform={`translate(${tooth.x.toFixed(1)} ${tooth.y.toFixed(1)}) rotate(${tooth.tilt})`}
      onClick={() => onSelect(tooth)}
      onMouseEnter={() => onSelect(tooth)}
      style={{ cursor: "pointer" }}
    >
      <title>{`Tooth ${tooth.fdi} — ${tooth.name}`}</title>
      <g transform={`scale(${s} ${tooth.flip ? -s : s})`}>
        <path
          d={TOOTH_PATH}
          transform="translate(-22 -24)"
          fill={fill}
          stroke={stroke}
          strokeWidth={selected ? 2.4 : 1.7}
          strokeLinejoin="round"
          style={{ transition: "fill 150ms ease" }}
        />
      </g>
      <text
        y={tooth.flip ? -34 : 40}
        textAnchor="middle"
        fontSize="10.5"
        fontWeight={selected ? 700 : 500}
        fill={selected ? "#F0603D" : "#7A8A87"}
      >
        {tooth.fdi}
      </text>
    </g>
  );
}

export default function TeethChart() {
  const upper = archPositions(UPPER, {
    cx: 320, cy: 118, rx: 258, ry: 88, from: 168, to: 12, flip: true,
  });
  const lower = archPositions(LOWER, {
    cx: 320, cy: 322, rx: 258, ry: 88, from: 192, to: 348, flip: false,
  });

  const byFdi = (fdi) =>
    [...upper, ...lower].find((t) => t.fdi === fdi) || upper[7];
  const [selected, setSelected] = useState(() => byFdi(11));
  const info = TYPE_INFO[selected.type];

  return (
    <section className="bg-ivory py-24">
      <div className="max-w-6xl mx-auto px-4">
        <Reveal className="mb-12 max-w-xl">
          <p className="flex items-center gap-3 text-coral-600 text-[0.72rem] font-semibold tracking-[0.32em] uppercase mb-4">
            <span className="inline-block w-10 h-px bg-coral-500/70" />
            Know Your Teeth
          </p>
          <h2 className="text-4xl md:text-[2.75rem] font-heading font-medium leading-[1.08] tracking-tight text-primary-700">
            Every tooth has a job to do
          </h2>
          <p className="text-slate-600 leading-relaxed mt-4">
            Adults have 32 permanent teeth, and each one does something
            different. Tap or hover any tooth to see what it does — and what
            to watch out for.
          </p>
        </Reveal>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          <Reveal className="lg:col-span-3">
            <div className="bg-sage rounded-[2rem] px-2 py-6 md:px-6 border border-primary-600/10">
              <svg viewBox="0 0 640 440" className="w-full h-auto" role="img" aria-label="Interactive dental chart of 32 teeth">
                {/* gum bands */}
                <path
                  d="M62 118 A258 88 0 0 1 578 118"
                  fill="none"
                  stroke="#FFB59F"
                  strokeWidth="34"
                  strokeLinecap="round"
                  opacity="0.45"
                  transform="translate(0 -14)"
                />
                <path
                  d="M62 322 A258 88 0 0 0 578 322"
                  fill="none"
                  stroke="#FFB59F"
                  strokeWidth="34"
                  strokeLinecap="round"
                  opacity="0.45"
                  transform="translate(0 14)"
                />
                {upper.map((t) => (
                  <Tooth key={t.fdi} tooth={t} selected={selected.fdi === t.fdi} onSelect={setSelected} />
                ))}
                {lower.map((t) => (
                  <Tooth key={t.fdi} tooth={t} selected={selected.fdi === t.fdi} onSelect={setSelected} />
                ))}
              </svg>
              <p className="text-center text-xs text-slate-500 mt-2">
                32 permanent teeth · FDI numbering · your right side appears on the left, as in a real dental chart
              </p>
            </div>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-2">
            <div className="bg-primary-700 rounded-[2rem] p-8 text-primary-50 lg:sticky lg:top-28">
              <p className="text-coral-400 text-[0.72rem] font-semibold tracking-[0.32em] uppercase mb-3">
                Tooth {selected.fdi}
              </p>
              <h3 className="font-heading font-semibold text-3xl text-ivory leading-tight mb-1">
                {selected.name}
              </h3>
              <p className="text-primary-100/60 text-sm mb-5">{info.label}</p>
              <p className="text-primary-100/85 leading-relaxed mb-7">{info.concern}</p>
              <p className="text-xs uppercase tracking-[0.22em] text-primary-100/50 mb-2">
                Related care
              </p>
              <Link
                to="/services"
                className="group inline-flex items-center gap-2 bg-ivory text-primary-700 font-semibold text-sm px-5 py-2.5 rounded-full hover:bg-coral-500 hover:text-white transition-colors"
              >
                {info.service}
                <span className="transition-transform duration-300 group-hover:translate-x-1">→</span>
              </Link>
              <p className="text-xs text-primary-100/45 leading-relaxed mt-7">
                Something hurting in this area? Book a check-up and mention
                the tooth number — it helps us prepare before you arrive.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
