import { useState } from "react";
import { Link, useLocation } from "react-router-dom";

export const navLinks = [
  { label: "Home", to: "/" },
  { label: "Products", to: "/products" },
  { label: "Solutions", to: "/solutions" },
  { label: "Pricing", to: "/pricing" },
  { label: "Resources", to: "/resources" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <>
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur-sm border-b border-zinc-100 py-3.5 px-12 lg:px-6 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl bg-brand-purple flex items-center justify-center">
            <i className="bi bi-cloud-fill text-white text-lg" />
          </div>
          <span className="font-heading font-bold text-xl text-brand-text tracking-tight">
            Kloud<span className="text-brand-purple"> AI</span>
          </span>
        </Link>

        {/* Desktop links */}
        <div className="md:hidden flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              to={link.to}
              className={`font-body text-sm font-semibold transition-colors duration-200 ${
                pathname === link.to
                  ? "text-brand-purple"
                  : "text-brand-text-mid hover:text-brand-purple"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Desktop actions */}
        <div className="md:hidden flex items-center gap-3">
          <Link
            to="/meeting"
            className="font-body text-sm font-semibold text-brand-purple border border-brand-purple/30 hover:bg-brand-purple-bg transition-all duration-200 rounded-full px-4 py-2"
          >
            Join Kloud Meeting
          </Link>
          <Link
            to="/login"
            className="font-body text-sm font-semibold text-brand-text-mid hover:text-brand-purple transition-colors duration-200 px-3 py-2"
          >
            Login
          </Link>
          <Link
            to="/signup"
            className="font-body text-sm font-semibold text-white bg-brand-purple hover:bg-brand-purple-dark transition-colors duration-200 rounded-full px-5 py-2"
          >
            Sign Up
          </Link>
        </div>

        {/* Mobile hamburger */}
        <button
          className="hidden md:flex flex-col gap-1.5 p-2"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          <span className={`block w-6 h-0.5 bg-brand-text transition-all duration-200 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-text transition-all duration-200 ${menuOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-brand-text transition-all duration-200 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="hidden md:block fixed inset-0 z-40 bg-white pt-[64px]">
          <div className="flex flex-col p-6 gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.to}
                className="font-body text-lg font-semibold text-brand-text py-3 border-b border-zinc-100 hover:text-brand-purple transition-colors duration-200"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-6 flex flex-col gap-3">
              <Link
                to="/meeting"
                className="text-center font-body text-sm font-semibold text-brand-purple border border-brand-purple/30 rounded-full py-3"
                onClick={() => setMenuOpen(false)}
              >
                Join Kloud Meeting
              </Link>
              <Link
                to="/login"
                className="text-center font-body text-sm font-semibold text-brand-text-mid border border-zinc-200 rounded-full py-3"
                onClick={() => setMenuOpen(false)}
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="text-center font-body text-sm font-semibold text-white bg-brand-purple rounded-full py-3"
                onClick={() => setMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
