import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-primary-700 text-primary-50 mt-20">
      <div className="max-w-6xl mx-auto px-4 py-14 grid gap-8 md:grid-cols-3">
        <div>
          <h3 className="text-white font-heading font-semibold text-xl mb-2">SmileCare</h3>
          <p className="text-sm text-primary-100/70">
            Professional, compassionate dental care for healthy and confident smiles.
          </p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2">Contact</h4>
          <p className="text-sm text-primary-100/70">Phone: [Placeholder]</p>
          <p className="text-sm text-primary-100/70">Email: [Placeholder]</p>
          <p className="text-sm text-primary-100/70">Address: [Placeholder]</p>
        </div>
        <div>
          <h4 className="text-white font-medium mb-2">Hours</h4>
          <p className="text-sm text-primary-100/70">Mon–Sat: 9:00 AM – 5:00 PM</p>
          <p className="text-sm text-primary-100/70">Sunday: Closed</p>
        </div>
      </div>

      <div className="border-t border-primary-100/10 max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row justify-between items-center gap-2 text-xs text-primary-100/50">
        <span>© {new Date().getFullYear()} SmileCare Dental Clinic. All rights reserved.</span>
        <div className="flex gap-4">
          <Link to="/privacy-policy" className="hover:text-primary-100">Privacy Policy</Link>
          <Link to="/terms" className="hover:text-primary-100">Terms & Disclaimer</Link>
        </div>
      </div>
    </footer>
  );
}