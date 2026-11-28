"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { profile } from "@/lib/content";

const links = [
  { href: "/hakkimda", label: "Hakkımda" },
  { href: "/islemler", label: "Özellikli İşlemler" },
  { href: "/ilgi-alanlari", label: "İlgi Alanları" },
  { href: "/yayinlar", label: "Yayınlar" },
  { href: "/blog", label: "Kalpten Yazılar" },
  { href: "/iletisim", label: "İletişim" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="group flex items-baseline gap-2" onClick={() => setOpen(false)}>
          <span className="font-display text-lg tracking-tight text-ink">
            {profile.name}
          </span>
          <span className="hidden font-mono text-[0.65rem] uppercase tracking-widest text-crimson sm:inline">
            Doç. Dr.
          </span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((l) => {
            const active = pathname === l.href || pathname.startsWith(`${l.href}/`);
            return (
              <Link
                key={l.href}
                href={l.href}
                className={`font-mono text-[0.72rem] uppercase tracking-widest transition-colors ${
                  active ? "text-crimson" : "text-ink-soft hover:text-ink"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <Link
            href="/iletisim"
            className="rounded-full border border-ink px-4 py-2 font-mono text-[0.7rem] uppercase tracking-widest text-ink transition-colors hover:bg-ink hover:text-paper"
          >
            Randevu
          </Link>
        </nav>

        <button
          className="flex flex-col gap-1.5 md:hidden"
          aria-label="Menüyü aç"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <span className={`h-[1.5px] w-6 bg-ink transition-transform ${open ? "translate-y-[6.5px] rotate-45" : ""}`} />
          <span className={`h-[1.5px] w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-[1.5px] w-6 bg-ink transition-transform ${open ? "-translate-y-[6.5px] -rotate-45" : ""}`} />
        </button>
      </div>

      {open && (
        <nav className="flex flex-col border-t border-line bg-paper px-6 py-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="border-b border-line/60 py-3 font-mono text-xs uppercase tracking-widest text-ink-soft last:border-none"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
}
