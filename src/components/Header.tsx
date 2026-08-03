"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { label: "Submit a Project", href: "https://forms.gle/vtTPQE1tkVu96EQZA" },
  ];

  return (
    <header className="sticky top-0 left-0 right-0 z-[70] bg-primary px-6 md:px-12 py-8 flex items-center justify-between shadow-lg border-b border-white/5">
      <Link href="/" className="flex items-center gap-4 group">
        <div className="relative w-12 h-12">
          <Image
            src="/logo.png"
            alt="1911 Consulting Logo"
            fill
            className="object-contain"
            priority
            fetchPriority="high"
          />
        </div>
        <span className="font-headline font-semibold text-xl tracking-tight text-white transition-colors">
          1911 Consulting
        </span>
      </Link>



      <nav className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <Link
            key={item.label}
            href={item.href}
            className="text-sm font-medium transition-colors hover:text-accent text-white/80"
          >
            {item.label}
          </Link>
        ))}
        <div className="flex gap-4">
          <Button
            asChild
            className="rounded-none px-8 py-4 uppercase text-xs font-bold tracking-widest transition-all shadow-lg bg-white text-primary hover:bg-secondary"
          >
            <Link href="/#join">Interest Form</Link>
          </Button>
          <Button
            asChild
            className="rounded-none px-8 py-4 uppercase text-xs font-bold tracking-widest transition-all shadow-lg border border-white/20 bg-transparent text-white hover:bg-white/10"
          >
            <Link href="#footer">Contact Us</Link>
          </Button>
        </div>
      </nav>

      <button className="md:hidden" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
        {mobileMenuOpen ? (
          <X className="text-white" />
        ) : (
          <Menu className="text-white" />
        )}
      </button>

      {mobileMenuOpen && (
        <div className="fixed inset-0 top-0 bg-primary z-[80] p-8 flex flex-col gap-8 animate-in slide-in-from-top duration-300 pt-24">
          <div className="flex justify-end mb-4">
            <button onClick={() => setMobileMenuOpen(false)}>
              <X className="text-white w-8 h-8" />
            </button>
          </div>
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setMobileMenuOpen(false)}
              className="text-2xl font-headline text-white hover:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <div className="flex flex-col gap-4 w-full">
            <Button asChild className="bg-accent text-white rounded-none w-full py-8 text-lg font-headline">
              <Link href="/#join" onClick={() => setMobileMenuOpen(false)}>Interest Form</Link>
            </Button>
            <Button asChild className="bg-transparent border border-white/20 text-white rounded-none w-full py-8 text-lg font-headline hover:bg-white/10">
              <Link href="#footer" onClick={() => setMobileMenuOpen(false)}>Contact Us</Link>
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
