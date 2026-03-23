"use client";

import Link from "next/link";
import { useState } from "react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Fleet", href: "#fleet" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#173969] bg-[#10284f]/96 backdrop-blur-sm">
      <div className="hidden border-b border-white/15 bg-[#0c1c3a] md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-2 text-xs text-white/90 sm:px-6 lg:px-8">
          <p className="uppercase tracking-wider">We Customize Transport Services</p>
          <p>
            Toll Free:{" "}
            <a href="tel:+18777425844" className="font-semibold text-amber-300 hover:text-amber-200">
              1-877-PICK-THG
            </a>
          </p>
        </div>
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <Link href="#home" className="text-xl font-extrabold tracking-wide text-white">
          THG <span className="text-amber-400">Transport</span>
        </Link>

        <button
          type="button"
          className="rounded-sm border border-white/30 px-3 py-2 text-sm text-white md:hidden"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
          aria-label="Toggle navigation menu"
        >
          Menu
        </button>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-semibold uppercase tracking-wide text-white/90 transition hover:text-amber-300"
            >
              {item.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="rounded-sm bg-amber-400 px-4 py-2 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-amber-300"
          >
            Book Online
          </Link>
        </nav>
      </div>

      {isOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-white/10 bg-[#10284f] px-4 py-4 md:hidden"
          aria-label="Mobile primary"
        >
          <ul className="space-y-4">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block text-sm font-semibold uppercase tracking-wide text-white/90 transition hover:text-amber-300"
                  onClick={() => setIsOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="#contact"
                className="inline-block rounded-sm bg-amber-400 px-4 py-2 text-sm font-bold uppercase tracking-wide text-black transition hover:bg-amber-300"
                onClick={() => setIsOpen(false)}
              >
                Book Now
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
