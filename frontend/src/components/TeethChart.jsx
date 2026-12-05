import { useState } from "react";
import { Link } from "react-router-dom";
import Reveal from "./Reveal";
import TeethModel3D from "./TeethModel3D";

export const TYPE_INFO = {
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
export const UPPER = [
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

export const LOWER = [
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

export default function TeethChart() {
  const allTeeth = [...UPPER, ...LOWER].map(([fdi, type, name]) => ({
    fdi,
    type,
    name,
  }));

  const byFdi = (fdi) =>
    allTeeth.find((t) => t.fdi === fdi) || allTeeth[7];
  const selectByFdi = (fdi) => setSelected(byFdi(fdi));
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
              <TeethModel3D selectedFdi={selected.fdi} onSelect={selectByFdi} />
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
