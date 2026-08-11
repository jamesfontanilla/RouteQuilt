import Link from "next/link";
import { ArrowRight, CalendarDays, Check, Compass, Layers3, Map, Sparkles, UsersRound } from "lucide-react";
import { SplineScene } from "@/components/spline-scene";
import { Badge, Button, Panel, SectionLabel } from "@/components/ui";
import { getDemoTrip } from "@/lib/demo-data";

export default function HomePage() {
  const trip = getDemoTrip("trip-kyoto");

  return (
    <main className="min-h-screen overflow-hidden bg-canvas">
      <div className="pointer-events-none fixed inset-0 opacity-60 [background-image:linear-gradient(rgba(169,229,181,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(169,229,181,0.03)_1px,transparent_1px)] [background-size:72px_72px]" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <header className="flex items-center justify-between py-6">
          <Link href="/" className="flex min-h-11 items-center gap-3 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint" aria-label="RouteQuilt home">
            <span className="grid h-9 w-9 place-items-center rounded-xl border border-mint/25 bg-mint/10 text-mint"><Layers3 className="h-4 w-4" aria-hidden="true" /></span>
            <span className="font-mono text-sm font-semibold tracking-[-0.03em] text-cloud">RouteQuilt<span className="text-mint">.</span></span>
          </Link>
          <nav className="hidden items-center gap-1 text-sm text-fog md:flex" aria-label="Main navigation">
            <a className="rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-cloud" href="#how-it-works">How it works</a>
            <a className="rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-cloud" href="#features">For your crew</a>
            <Link className="rounded-lg px-3 py-2 transition hover:bg-white/5 hover:text-cloud" href="/login">Sign in</Link>
          </nav>
          <Link href="/signup"><Button size="sm">Start planning <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button></Link>
        </header>

        <section className="grid items-center gap-12 pb-20 pt-14 lg:grid-cols-[1.02fr_.98fr] lg:gap-16 lg:pb-28 lg:pt-24">
          <div className="animate-float-in">
            <Badge tone="green"><Sparkles className="mr-1.5 h-3 w-3" aria-hidden="true" /> The trip takes shape here</Badge>
            <h1 className="mt-7 max-w-2xl text-5xl font-semibold leading-[.98] text-cloud sm:text-6xl lg:text-[5.4rem]">Make room for the <span className="text-mint">in-between.</span></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-fog sm:text-lg">RouteQuilt turns a loose collection of places into a trip you can feel — shared, flexible, and clear enough to leave room for the good surprises.</p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/signup"><Button size="lg">Build your first route <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button></Link>
              <a href="#features"><Button variant="secondary" size="lg">See the workspace</Button></a>
            </div>
            <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3 text-xs text-fog">
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-mint" aria-hidden="true" /> Free to start</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-mint" aria-hidden="true" /> Invite your crew</span>
              <span className="flex items-center gap-2"><Check className="h-4 w-4 text-mint" aria-hidden="true" /> Share when ready</span>
            </div>
          </div>

          <div className="relative animate-float-in [animation-delay:120ms]">
            <div className="absolute -inset-12 rounded-full bg-mint/10 blur-3xl" />
            <div className="relative rounded-[1.5rem] border border-white/10 bg-[#0a191b]/80 p-2 shadow-glow backdrop-blur-xl sm:p-3">
              <div className="mb-2 flex items-center justify-between px-2 py-2 text-[10px] font-semibold uppercase tracking-[.18em] text-fog"><span className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-mint shadow-[0_0_12px_#a9e5b5]" /> Live route preview</span><span>3 stops · 10 days</span></div>
              <SplineScene destinations={trip.destinations} activeDestinationId="naoshima" className="h-[420px] sm:h-[510px]" />
            </div>
            <div className="absolute -bottom-5 -left-4 hidden w-52 rounded-xl border border-white/10 bg-panel/90 p-3 shadow-soft backdrop-blur-xl sm:block"><p className="text-[10px] uppercase tracking-[.18em] text-fog">Next up</p><p className="mt-1 font-mono text-xs text-cloud">Naoshima · Fri, Apr 23</p><p className="mt-2 text-xs text-mint">Art island loop</p></div>
          </div>
        </section>

        <section id="features" className="grid gap-4 border-y border-white/10 py-7 sm:grid-cols-3">
          {[
            [Compass, "See the whole shape", "A live route view keeps the big picture in reach while you work through the details."],
            [UsersRound, "Plan together", "Editors, viewers, and one shared source of truth for the people coming with you."],
            [CalendarDays, "Leave room", "Dates, weather, holidays, and budgets help you decide without locking you in."],
          ].map(([Icon, title, text]) => {
            const FeatureIcon = Icon as typeof Compass;
            return <div key={title as string} className="group flex gap-4 py-3"><span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/10 bg-white/[.04] text-mint transition group-hover:border-mint/30 group-hover:bg-mint/10"><FeatureIcon className="h-4 w-4" aria-hidden="true" /></span><div><h2 className="font-mono text-sm font-semibold text-cloud">{title as string}</h2><p className="mt-1.5 text-sm leading-6 text-fog">{text as string}</p></div></div>;
          })}
        </section>

        <section id="how-it-works" className="grid gap-10 py-24 lg:grid-cols-[.8fr_1.2fr] lg:py-32">
          <div><SectionLabel>One calm workspace</SectionLabel><h2 className="mt-4 max-w-md text-3xl font-semibold text-cloud sm:text-4xl">A plan that gets more useful as it gets real.</h2><p className="mt-5 max-w-md leading-7 text-fog">RouteQuilt is for the messy middle: when the flight is booked but the best day is still a question.</p></div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[{ n: "01", title: "Collect", body: "Drop in the places, dates, and ideas you already have." }, { n: "02", title: "Compose", body: "Arrange a route with your people and see the tradeoffs." }, { n: "03", title: "Carry", body: "Take the finished plan with you, online or off." }].map((step) => <Panel key={step.n} className="p-5 transition duration-200 hover:-translate-y-1 hover:border-mint/20"><span className="font-mono text-xs text-mint">{step.n}</span><h3 className="mt-12 font-mono text-lg font-semibold text-cloud">{step.title}</h3><p className="mt-2 text-sm leading-6 text-fog">{step.body}</p></Panel>)}
          </div>
        </section>

        <section className="relative mb-12 overflow-hidden rounded-2xl border border-mint/20 bg-[radial-gradient(circle_at_80%_20%,rgba(169,229,181,.15),transparent_32%),#12272a] p-7 sm:p-10 lg:p-14"><div className="relative z-10 max-w-xl"><SectionLabel>Ready when you are</SectionLabel><h2 className="mt-4 text-3xl font-semibold text-cloud sm:text-4xl">The best trips rarely start with a perfect plan.</h2><p className="mt-4 leading-7 text-fog">Start with one route. Let the shape of it tell you what to do next.</p><Link href="/signup" className="mt-7 inline-flex"><Button size="lg">Open your workspace <ArrowRight className="h-4 w-4" aria-hidden="true" /></Button></Link></div><Map className="absolute -right-12 -top-12 h-80 w-80 text-mint/10" aria-hidden="true" /></section>

        <footer className="flex flex-col gap-3 border-t border-white/10 py-7 text-xs text-fog sm:flex-row sm:items-center sm:justify-between"><p>© 2026 RouteQuilt. Made for the in-between.</p><p className="font-mono">Open-Meteo · Nager.Date · Frankfurter</p></footer>
      </div>
    </main>
  );
}
