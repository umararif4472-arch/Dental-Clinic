import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import SmileArc from "./SmileArc";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Services", path: "/services" },
  { name: "Dentist", path: "/dentist" },
  { name: "Testimonials", path: "/testimonials" },
  { name: "FAQs", path: "/faqs" },
  { name: "Contact", path: "/contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-primary-700/95 backdrop-blur border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between py-4">
        <Link to="/" className="leading-none">
          <span className="text-[1.55rem] font-heading font-semibold text-ivory tracking-tight">
            SmileCare
          </span>
          <SmileArc className="w-24 h-2 mt-1" />
        </Link>

        <nav className="hidden md:flex gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-[0.8rem] font-medium uppercase tracking-[0.14em] transition-colors pb-1 ${
                isActive(link.path)
                  ? "text-white"
                  : "text-primary-100/60 hover:text-white"
              }`}
            >
              {link.name}
              <span
                className={`absolute left-0 -bottom-0.5 h-[2px] bg-coral-500 rounded-full transition-all duration-300 ${
                  isActive(link.path) ? "w-full" : "w-0"
                }`}
              />
            </Link>
          ))}
        </nav>

        <Link
          to="/appointment"
          className="hidden md:inline-block bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-colors duration-200"
        >
          Book Appointment
        </Link>

        <button
          className="md:hidden text-ivory text-xl transition-transform duration-200 active:scale-90"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-5 flex flex-col gap-3 animate-drop-in border-t border-white/10 pt-4">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`font-medium ${
                isActive(link.path) ? "text-coral-400" : "text-primary-100/75"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/appointment"
            className="bg-coral-500 text-white text-center font-semibold py-2.5 rounded-full mt-1"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}
