"use client";

import { cn } from "@/lib/utils";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "ghost" | "glass";
  asChild?: boolean;
};

export function Button({
  className,
  variant = "primary",
  children,
  ...props
}: ButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300 disabled:opacity-50";

  const variants = {
    primary:
      "bg-cyan-400/90 text-slate-950 hover:bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.25)]",
    ghost:
      "border border-white/25 bg-transparent text-slate-100 hover:border-cyan-300/60 hover:bg-white/5",
    glass:
      "border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md hover:bg-white/10",
  };

  return (
    <button className={cn(base, variants[variant], className)} {...props}>
      {children}
    </button>
  );
}

type LinkButtonProps = React.AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: "primary" | "ghost" | "glass";
};

export function LinkButton({
  className,
  variant = "primary",
  children,
  ...props
}: LinkButtonProps) {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-sm font-medium tracking-wide transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-300";

  const variants = {
    primary:
      "bg-cyan-400/90 text-slate-950 hover:bg-cyan-300 shadow-[0_0_24px_rgba(34,211,238,0.25)]",
    ghost:
      "border border-white/25 bg-transparent text-slate-100 hover:border-cyan-300/60 hover:bg-white/5",
    glass:
      "border border-white/15 bg-white/5 text-slate-100 backdrop-blur-md hover:bg-white/10",
  };

  return (
    <a className={cn(base, variants[variant], className)} {...props}>
      {children}
    </a>
  );
}
