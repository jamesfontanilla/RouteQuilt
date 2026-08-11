"use client";

import Link from "next/link";
import { FormEvent, useEffect, useState } from "react";
import { ArrowRight, Eye, EyeOff, Layers3, Loader2 } from "lucide-react";
import { Button } from "@/components/ui";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => setReady(true), []);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/signup";
    try {
      const response = await fetch(endpoint, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(Object.fromEntries(form)) });
      if (!response.ok) { const payload = await response.json().catch(() => ({})); setLoading(false); setError(payload.error || "Something went wrong. Try again."); return; }
      window.location.assign("/dashboard");
    } catch {
      setLoading(false);
      setError("We couldn’t reach RouteQuilt. Check your connection and try again.");
    }
  }

  return <main className="min-h-screen bg-canvas px-5 py-6 sm:px-8"><div className="mx-auto flex min-h-[calc(100vh-3rem)] max-w-6xl items-center justify-center"><div className="grid w-full overflow-hidden rounded-2xl border border-white/10 bg-panel/60 shadow-glow lg:grid-cols-[.95fr_1.05fr]">
    <div className="relative hidden min-h-[680px] overflow-hidden border-r border-white/10 bg-[radial-gradient(circle_at_40%_35%,rgba(169,229,181,.18),transparent_32%),linear-gradient(140deg,#132e2e,#081415)] p-10 lg:flex lg:flex-col lg:justify-between"><div className="absolute inset-0 opacity-40 [background-image:linear-gradient(rgba(169,229,181,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(169,229,181,0.04)_1px,transparent_1px)] [background-size:64px_64px]" /><Link className="relative flex items-center gap-3 font-mono text-sm font-semibold text-cloud" href="/"><span className="grid h-9 w-9 place-items-center rounded-xl border border-mint/25 bg-mint/10 text-mint"><Layers3 className="h-4 w-4" aria-hidden="true" /></span>RouteQuilt<span className="text-mint">.</span></Link><div className="relative"><p className="font-mono text-xs uppercase tracking-[.2em] text-mint">A softer kind of logistics</p><h1 className="mt-4 max-w-md text-4xl font-semibold text-cloud">Keep the route. Keep the room around it.</h1><p className="mt-5 max-w-sm leading-7 text-fog">A shared place for the decisions that make a trip feel like yours.</p></div><p className="relative max-w-sm font-mono text-xs leading-6 text-fog">“The map is not the trip. It’s the thread that lets everyone find each other.”</p></div>
    <div className="p-6 sm:p-10 lg:p-14"><Link className="flex items-center gap-3 font-mono text-sm font-semibold text-cloud lg:hidden" href="/"><span className="grid h-9 w-9 place-items-center rounded-xl border border-mint/25 bg-mint/10 text-mint"><Layers3 className="h-4 w-4" aria-hidden="true" /></span>RouteQuilt<span className="text-mint">.</span></Link><div className="mx-auto mt-12 max-w-md lg:mt-16"><p className="font-mono text-xs uppercase tracking-[.2em] text-mint">{mode === "login" ? "Welcome back" : "Start a new route"}</p><h2 className="mt-4 text-3xl font-semibold text-cloud">{mode === "login" ? "Pick up where you left off." : "Make a little room for the trip."}</h2><p className="mt-4 text-sm leading-6 text-fog">{mode === "login" ? "Your workspace, your people, your next decision." : "Create a shared workspace for the places you want to go."}</p><form className="mt-9 space-y-5" onSubmit={submit}>
      {mode === "signup" && <div><label htmlFor="name" className="mb-2 block text-sm font-medium text-cloud">Your name</label><input id="name" name="name" required autoComplete="name" className="h-12 w-full rounded-xl border border-line bg-ink/40 px-4 text-base text-cloud outline-none transition placeholder:text-fog/50 focus:border-mint focus:ring-2 focus:ring-mint/20" placeholder="Mina Reyes" /></div>}
      <div><label htmlFor="email" className="mb-2 block text-sm font-medium text-cloud">Email address</label><input id="email" name="email" required type="email" autoComplete="email" spellCheck={false} className="h-12 w-full rounded-xl border border-line bg-ink/40 px-4 text-base text-cloud outline-none transition placeholder:text-fog/50 focus:border-mint focus:ring-2 focus:ring-mint/20" placeholder="you@example.com" /></div>
      <div><label htmlFor="password" className="mb-2 block text-sm font-medium text-cloud">Password</label><div className="relative"><input id="password" name="password" required type={showPassword ? "text" : "password"} minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} className="h-12 w-full rounded-xl border border-line bg-ink/40 px-4 pr-12 text-base text-cloud outline-none transition placeholder:text-fog/50 focus:border-mint focus:ring-2 focus:ring-mint/20" placeholder={mode === "login" ? "Your password" : "8 characters or more"} /><button type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword((value) => !value)} className="absolute right-1 top-1 grid h-10 w-10 place-items-center rounded-lg text-fog transition hover:bg-white/5 hover:text-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint">{showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}</button></div></div>
      {error && <p role="alert" className="rounded-xl border border-[#803f3f] bg-[#351e21] px-3 py-2.5 text-sm text-[#ffb4a6]">{error}</p>}
      <Button className="w-full" size="lg" disabled={loading || !ready}>{loading ? <><Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> Connecting…</> : <>{mode === "login" ? "Enter workspace" : "Create workspace"}<ArrowRight className="h-4 w-4" aria-hidden="true" /></>}</Button>
    </form><p className="mt-7 text-center text-sm text-fog">{mode === "login" ? "New to RouteQuilt? " : "Already have a workspace? "}<Link className="font-medium text-mint underline-offset-4 hover:underline" href={mode === "login" ? "/signup" : "/login"}>{mode === "login" ? "Create one" : "Sign in"}</Link></p>{mode === "login" && <p className="mt-10 rounded-xl border border-white/10 bg-white/[.03] p-3 text-xs leading-5 text-fog"><span className="font-medium text-cloud">Demo login:</span> mina@routequilt.app · routequilt</p>}</div></div>
  </div></div></main>;
}
