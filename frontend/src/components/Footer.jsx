import { Link } from "react-router-dom";
import SmileArc from "./SmileArc";
import { CLINIC } from "../config/clinic";

export default function Footer() {
  return (
    <footer className="bg-primary-700 text-primary-50">
      <div className="max-w-6xl mx-auto px-4 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="leading-none mb-3">
            <span className="text-2xl font-heading font-semibold text-ivory tracking-tight">
              SmileCare
            </span>
            <SmileArc className="w-24 h-2 mt-1.5" />
          </p>
          <p className="text-sm leading-relaxed text-primary-100/65 max-w-xs">
            Professional, compassionate dental care for healthy and confident smiles.
          </p>
        </div>
        <div>
          <h4 className="text-white text-[0.72rem] font-semibold uppercase tracking-[0.28em] mb-4">
            Contact
          </h4>
          <p className="text-sm text-primary-100/65 leading-loose">
            Phone: {CLINIC.phoneDisplay}
            <br />
            Email: {CLINIC.email}
            <br />
            Address: {CLINIC.address}
          </p>
        </div>
        <div>
          <h4 className="text-white text-[0.72rem] font-semibold uppercase tracking-[0.28em] mb-4">
            Hours
          </h4>
          <p className="text-sm text-primary-100/65 leading-loose">
            {CLINIC.hours}
            <br />
            {CLINIC.hoursNote}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-6xl mx-auto px-4 py-5 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-primary-100/45">
          <span>© {new Date().getFullYear()} SmileCare Dental Clinic. All rights reserved.</span>
          <div className="flex gap-5">
            <Link to="/privacy-policy" className="hover:text-primary-100 transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-primary-100 transition-colors">Terms & Disclaimer</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
