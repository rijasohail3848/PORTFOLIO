"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems } from "@/data/resume";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/utils";

export function Navigation() {
  const active = useActiveSection();
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpen(false);
  };

  return (
    <>
      <nav
        aria-label="Primary"
        className="fixed top-4 left-1/2 z-50 hidden -translate-x-1/2 md:block"
      >
        <ul className="flex max-w-[92vw] items-center gap-0.5 overflow-x-auto rounded-full border border-white/12 bg-[rgba(6,12,24,0.78)] px-1.5 py-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl">
          {navItems.map((item) => (
            <li key={item.id}>
              <a
                href={item.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(item.href);
                }}
                className={cn(
                  "rounded-full px-2.5 py-1.5 text-[11px] font-medium tracking-wide whitespace-nowrap transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300",
                  active === item.id
                    ? "bg-cyan-400/15 text-cyan-200"
                    : "text-slate-400 hover:text-slate-100",
                )}
                aria-current={active === item.id ? "page" : undefined}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <div className="fixed top-4 right-4 z-50 md:hidden">
        <button
          type="button"
          className="rounded-full border border-white/15 bg-[rgba(6,12,24,0.85)] p-2.5 text-slate-100 backdrop-blur-xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
        {open ? (
          <ul
            id="mobile-nav"
            className="absolute top-12 right-0 w-48 rounded-2xl border border-white/12 bg-[rgba(6,12,24,0.95)] p-2 shadow-xl backdrop-blur-xl"
          >
            {navItems.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(item.href);
                  }}
                  className={cn(
                    "block rounded-xl px-3 py-2.5 text-sm",
                    active === item.id
                      ? "bg-cyan-400/15 text-cyan-200"
                      : "text-slate-300",
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </>
  );
}
