"use client";

import { useState } from "react";
import { Menu, X, Terminal } from "lucide-react";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed top-4 left-0 right-0 z-50 mx-auto max-w-6xl px-4">
      <nav className="flex items-center justify-between rounded-2xl border border-slate-200/80 bg-white/85 px-5 py-3 backdrop-blur-xl shadow-sm">
        <a
          href="#"
          className="flex items-center gap-2 font-mono text-sm font-semibold tracking-wider text-slate-900"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-blue-600 text-white shadow-md shadow-indigo-500/20">
            <Terminal className="h-4 w-4" />
          </span>
          <span>MNM.MINHAJ</span>
        </a>

        <div className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition-colors hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/20 transition-all hover:brightness-110"
          >
            Hire Me
          </a>
        </div>

        <button
          onClick={() => setOpen(!open)}
          aria-label="Toggle Menu"
          className="rounded-lg p-1.5 text-slate-700 hover:bg-slate-100 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {open && (
        <div className="mt-2 flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white/95 p-5 shadow-lg backdrop-blur-xl md:hidden">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="text-sm font-medium text-slate-700 hover:text-indigo-600"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setOpen(false)}
            className="mt-1 rounded-xl bg-gradient-to-r from-indigo-600 to-blue-600 px-4 py-2 text-center text-sm font-semibold text-white"
          >
            Hire Me
          </a>
        </div>
      )}
    </header>
  );
}
