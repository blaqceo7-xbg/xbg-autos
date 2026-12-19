"use client";

import { useState } from "react";
import Link from "next/link";

const navItems = [
  ["Home", "/"],
  ["Vehicles", "/vehicles"],
  ["Brands", "/brands"],
  ["Mercedes-Benz", "/mercedes"],
  ["Contact", "/#contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
      <div className="container flex h-[76px] items-center justify-between">
        <Link
          href="/"
          className="text-2xl font-black tracking-tight text-[#102b46]"
        >
          XBG <span className="text-[#d6a64b]">AUTOS</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              className="text-sm font-semibold text-gray-700 hover:text-[#174d78]"
            >
              {label}
            </Link>
          ))}
        </nav>

        <Link href="/checkout" className="btn-primary hidden md:inline-flex">
          Purchase enquiry
        </Link>

        <button
          className="rounded border px-3 py-2 text-sm font-bold md:hidden"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-label="Toggle menu"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav className="border-t bg-white px-5 py-3 md:hidden">
          {navItems.map(([label, href]) => (
            <Link
              key={label}
              href={href}
              onClick={() => setOpen(false)}
              className="block border-b border-gray-100 py-3 text-sm font-semibold"
            >
              {label}
            </Link>
          ))}
          <Link
            href="/checkout"
            onClick={() => setOpen(false)}
            className="mt-3 inline-flex btn-primary"
          >
            Purchase enquiry
          </Link>
        </nav>
      )}
    </header>
  );
}
