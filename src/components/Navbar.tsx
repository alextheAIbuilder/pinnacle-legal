"use client";
import { useState } from "react";

const links = [
  { href: "#about", label: "About" },
  { href: "#practice-areas", label: "Practice Areas" },
  { href: "#team", label: "Our Team" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full bg-navy-700/95 backdrop-blur-sm z-50 border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <a href="#" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gold-500 rounded flex items-center justify-center text-white font-bold text-sm">P</div>
            <span className="text-white font-semibold text-lg tracking-tight">Pinnacle Legal</span>
          </a>
          <div className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <a key={l.href} href={l.href} className="text-gray-300 hover:text-gold-400 text-sm transition-colors">{l.label}</a>
            ))}
            <a href="#contact" className="bg-gold-500 hover:bg-gold-600 text-white px-5 py-2 rounded text-sm font-medium transition-colors">Free Consultation</a>
          </div>
          <button onClick={() => setOpen(!open)} className="md:hidden text-white" aria-label="Menu">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {open ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
            </svg>
          </button>
        </div>
      </div>
      {open && (
        <div className="md:hidden bg-navy-800 border-t border-navy-600">
          {links.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-4 py-3 text-gray-300 hover:text-gold-400 hover:bg-navy-700 text-sm">{l.label}</a>
          ))}
        </div>
      )}
    </nav>
  );
}
