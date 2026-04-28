"use client";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { useState } from "react";
import AnnouncementBar from "./AnnouncementBar";

export default function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);

  const links = [
    { href: "/produtos?cat=iphone", label: "iPhone" },
    { href: "/produtos?cat=macbook", label: "Mac" },
    { href: "/produtos?cat=airpods", label: "AirPods" },
    { href: "/troca", label: "Troca Inteligente" },
  ];

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-piggy-line">
        <nav className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition">
            <div className="w-8 h-8 bg-piggy-navy rounded-full flex items-center justify-center text-white text-sm font-bold">
              🐷
            </div>
            <span className="font-semibold text-sm tracking-tight hidden sm:inline">
              Piggy Imports
            </span>
          </Link>

          <ul className="hidden md:flex items-center gap-8">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-xs text-piggy-dark hover:text-piggy-subtle transition"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-4">
            <Link
              href="/carrinho"
              className="relative text-xs flex items-center gap-1 hover:opacity-80 transition"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path
                  d="M6 2l1 4h13l-2 8H8L6 2zM6 2H3M9 22a1 1 0 100-2 1 1 0 000 2zM18 22a1 1 0 100-2 1 1 0 000 2z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 bg-piggy-navy text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center animate-scale-in">
                  {count}
                </span>
              )}
            </Link>
            <button onClick={() => setOpen(!open)} className="md:hidden">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M3 12h18M3 18h18" />
              </svg>
            </button>
          </div>
        </nav>

        {open && (
          <div className="md:hidden border-t border-piggy-line bg-white animate-fade-up">
            <ul className="px-6 py-4 space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={() => setOpen(false)} className="block text-sm">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </header>
    </>
  );
}
