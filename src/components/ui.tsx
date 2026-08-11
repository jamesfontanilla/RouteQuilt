import type { ButtonHTMLAttributes, HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Button({ className, variant = "primary", size = "md", ...props }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "danger"; size?: "sm" | "md" | "lg" }) {
  return (
    <button
      className={cn(
        "inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border font-medium transition duration-200 ease-out focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:cursor-not-allowed disabled:opacity-50",
        variant === "primary" && "border-mint bg-mint px-4 text-ink shadow-[0_0_24px_rgba(169,229,181,0.18)] hover:-translate-y-0.5 hover:bg-[#c1efc7]",
        variant === "secondary" && "border-line bg-white/[0.04] px-4 text-cloud hover:border-white/25 hover:bg-white/[0.08]",
        variant === "ghost" && "border-transparent px-3 text-fog hover:bg-white/[0.06] hover:text-cloud",
        variant === "danger" && "border-[#803f3f] bg-[#351e21] px-4 text-[#ffb4a6] hover:bg-[#482327]",
        size === "sm" && "px-3 text-xs",
        size === "lg" && "min-h-12 px-5 text-base",
        className,
      )}
      {...props}
    />
  );
}

export function Badge({ children, tone = "neutral", className }: { children: ReactNode; tone?: "neutral" | "green" | "blue" | "orange" | "purple"; className?: string }) {
  return <span className={cn("inline-flex items-center rounded-full border px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.12em]", tone === "neutral" && "border-white/10 bg-white/[0.04] text-fog", tone === "green" && "border-mint/20 bg-mint/10 text-mint", tone === "blue" && "border-sky/20 bg-sky/10 text-sky", tone === "orange" && "border-ember/20 bg-ember/10 text-ember", tone === "purple" && "border-lavender/20 bg-lavender/10 text-lavender", className)}>{children}</span>;
}

export function Panel({ children, className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("rounded-2xl border border-white/10 bg-panel/75 shadow-soft", className)} {...props}>{children}</div>;
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-fog">{children}</p>;
}

export function ProgressBar({ value, color = "bg-mint", label }: { value: number; color?: string; label?: string }) {
  return <div className="space-y-2" aria-label={label} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={value}>
    <div className="h-1.5 overflow-hidden rounded-full bg-white/10"><div className={cn("h-full rounded-full transition-[width] duration-500", color)} style={{ width: `${Math.min(100, Math.max(0, value))}%` }} /></div>
  </div>;
}
