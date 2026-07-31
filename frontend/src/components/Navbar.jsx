import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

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
    <header className="sticky top-0 z-50 bg-ivory/90 backdrop-blur border-b border-primary-600/10">
      <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-18 py-3">
        <Link to="/" className="text-2xl font-heading font-semibold text-primary-700">
          SmileCare
        </Link>

        <nav className="hidden md:flex gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`relative text-sm font-medium transition-colors pb-1 ${
                isActive(link.path)
                  ? "text-coral-600"
                  : "text-slate-600 hover:text-coral-600"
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
          className="hidden md:inline-block bg-coral-500 hover:bg-coral-600 text-white text-sm font-semibold px-6 py-2.5 rounded-full transition-all duration-200 hover:scale-[1.03] active:scale-[0.98]"
        >
          Book Appointment
        </Link>

        <button
          className="md:hidden text-primary-700 text-xl transition-transform duration-200 active:scale-90"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-3 animate-drop-in">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`font-medium ${
                isActive(link.path) ? "text-coral-600" : "text-slate-600"
              }`}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/appointment"
            className="bg-coral-500 text-white text-center font-semibold py-2 rounded-full"
          >
            Book Appointment
          </Link>
        </div>
      )}
    </header>
  );
}