"use client";

import { useEffect, useState, type ElementType } from "react";
import { Globe2, MapPin, MousePointer2, Sparkles } from "lucide-react";
import type { Destination } from "@/lib/types";
import { cn } from "@/lib/utils";

type SplineSceneProps = {
  destinations?: Destination[];
  activeDestinationId?: string;
  onDestinationSelect?: (destinationId: string) => void;
  className?: string;
  compact?: boolean;
};

export function SplineScene({ destinations = [], activeDestinationId, onDestinationSelect, className, compact = false }: SplineSceneProps) {
  const [sceneReady, setSceneReady] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const sceneUrl = process.env.NEXT_PUBLIC_SPLINE_SCENE_URL;

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReducedMotion(query.matches);
    syncMotion();
    query.addEventListener("change", syncMotion);
    return () => query.removeEventListener("change", syncMotion);
  }, []);

  useEffect(() => {
    if (!sceneUrl || reducedMotion || customElements.get("spline-viewer")) return;
    const script = document.createElement("script");
    script.src = "https://unpkg.com/@splinetool/viewer@1.10.6/build/spline-viewer.js";
    script.async = true;
    script.onload = () => setSceneReady(true);
    document.head.appendChild(script);
    return () => {
      if (script.parentNode) script.parentNode.removeChild(script);
    };
  }, [sceneUrl, reducedMotion]);

  useEffect(() => {
    if (sceneReady || customElements.get("spline-viewer")) setSceneReady(true);
  }, [sceneReady]);

  useEffect(() => {
    if (!activeDestinationId) return;
    window.dispatchEvent(new CustomEvent("routequilt:destination-highlight", { detail: { destinationId: activeDestinationId } }));
  }, [activeDestinationId]);

  const showSpline = Boolean(sceneUrl && sceneReady && !reducedMotion);
  const pins = destinations.length ? destinations : [
    { id: "a", name: "Kyoto", country: "Japan", lat: 35, lon: 136, date: "Apr 18", color: "#a9e5b5" },
    { id: "b", name: "Naoshima", country: "Japan", lat: 34, lon: 134, date: "Apr 23", color: "#9bd3ff" },
    { id: "c", name: "Takamatsu", country: "Japan", lat: 34, lon: 134, date: "Apr 26", color: "#ff9d73" },
  ];

  return (
    <div className={cn("relative isolate overflow-hidden rounded-2xl border border-white/10 bg-[#0a1a1d]", className)} aria-label="Interactive route globe">
      {showSpline ? (
        <div className="absolute inset-0 z-0">
          {/* The native viewer is lazy-loaded and receives routequilt:destination-highlight events. */}
          {(() => {
            const SplineViewer = "spline-viewer" as unknown as ElementType;
            return <SplineViewer url={sceneUrl} loading="lazy" events-target="global" />;
          })()}
        </div>
      ) : (
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(91,168,154,0.3),transparent_37%),radial-gradient(circle_at_58%_70%,rgba(72,111,139,0.22),transparent_40%),linear-gradient(140deg,#0b2022,#091316_75%)]" />
          <div className={cn("route-globe-sphere absolute left-1/2 top-[49%] aspect-square w-[65%] -translate-x-1/2 -translate-y-1/2 rounded-full border border-mint/25 bg-[radial-gradient(circle_at_38%_30%,#4c877d,#254d4e_42%,#11292c_72%,#0b171a_100%)] shadow-[inset_-40px_-20px_80px_rgba(0,0,0,0.72),inset_25px_18px_40px_rgba(208,255,220,0.16),0_0_90px_rgba(129,215,189,0.15)]", !reducedMotion && "animate-globe-drift")}>
            <div className="route-globe-orbit route-globe-orbit-one" aria-hidden="true" />
            <div className="route-globe-orbit route-globe-orbit-two" aria-hidden="true" />
            <div className="route-globe-grid route-globe-grid-latitude-one" aria-hidden="true" />
            <div className="route-globe-grid route-globe-grid-latitude-two" aria-hidden="true" />
            <div className="route-globe-grid route-globe-grid-longitude-one" aria-hidden="true" />
            <div className="route-globe-grid route-globe-grid-longitude-two" aria-hidden="true" />
            <div className="absolute inset-[9%] rounded-full border border-white/10 opacity-60" />
            <div className="absolute inset-[20%] rounded-full border border-white/10 opacity-50" />
            <div className="route-globe-sheen" aria-hidden="true" />
            <svg className="absolute inset-[11%] h-[78%] w-[78%] overflow-visible opacity-60" viewBox="0 0 300 300" fill="none" aria-hidden="true">
              <path className={!reducedMotion ? "route-path-dash" : undefined} d="M34 151C78 88 126 65 175 92C204 108 217 130 265 142" stroke="#b5e5d5" strokeWidth="1.6" strokeDasharray="4 6" />
              <path className={!reducedMotion ? "route-path-dash route-path-dash-delay" : undefined} d="M34 151C102 184 149 174 206 147C231 135 249 129 265 142" stroke="#9bd3ff" strokeWidth="1.6" strokeDasharray="4 6" />
              <path className={!reducedMotion ? "route-path-dash route-path-dash-slow" : undefined} d="M77 92C122 123 179 129 241 95" stroke="#ff9d73" strokeWidth="1.2" strokeDasharray="3 7" opacity=".72" />
            </svg>
            {pins.map((pin, index) => {
              const positions = ["left-[25%] top-[35%]", "left-[57%] top-[46%]", "left-[69%] top-[59%]"];
              const active = pin.id === activeDestinationId;
              return (
                <button
                  key={pin.id}
                  type="button"
                  aria-label={`Highlight ${pin.name}`}
                  onClick={() => onDestinationSelect?.(pin.id)}
                  className={cn("absolute z-10 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 transition duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-mint focus-visible:ring-offset-2 focus-visible:ring-offset-[#0a1a1d]", positions[index % positions.length], active ? "h-8 w-8 border-cloud bg-mint shadow-[0_0_0_8px_rgba(169,229,181,0.15),0_0_26px_rgba(169,229,181,0.8)]" : "h-5 w-5 border-[#071317] shadow-[0_0_0_4px_rgba(169,229,181,0.12)]", !reducedMotion && "hover:scale-125")}
                  style={{ backgroundColor: active ? undefined : pin.color }}
                >
                  {!reducedMotion && <span className="route-pin-pulse" aria-hidden="true" />}
                  <MapPin className={cn("relative z-10 h-3 w-3", active ? "text-ink" : "text-ink")} aria-hidden="true" />
                </button>
              );
            })}
          </div>
        </div>
      )}

      <div className="relative z-10 flex h-full min-h-[260px] flex-col justify-between p-4 sm:p-5">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-2 rounded-full border border-white/10 bg-black/20 px-3 py-1.5 text-[11px] font-medium uppercase tracking-[0.16em] text-cloud/75 backdrop-blur-md">
            <Globe2 className="h-3.5 w-3.5 text-mint" aria-hidden="true" />
            {showSpline ? "Live Spline scene" : reducedMotion ? "Still route view" : "Route preview"}
          </div>
          <div className="rounded-full border border-white/10 bg-black/20 p-2 text-cloud/70 backdrop-blur-md" title="Select a pin to sync the itinerary" aria-label="Select a pin to sync the itinerary">
            <MousePointer2 className="h-4 w-4" aria-hidden="true" />
          </div>
        </div>
        {!compact && (
          <div className="mt-auto max-w-[230px] rounded-xl border border-white/10 bg-[#071317]/80 p-3 backdrop-blur-md">
            <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-cloud"><Sparkles className="h-3.5 w-3.5 text-mint" aria-hidden="true" />{activeDestinationId ? "Pinned to your plan" : "A living route"}</div>
            <p className="text-xs leading-relaxed text-fog">{activeDestinationId ? "The globe and timeline are in sync. Pick another stop to move through the trip." : "Your destinations stay connected to the plan, so the shape of the trip is always visible."}</p>
          </div>
        )}
      </div>
    </div>
  );
}
