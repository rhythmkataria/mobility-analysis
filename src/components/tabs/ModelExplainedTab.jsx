import React from "react";
import { Card, CardContent } from "../ui/Card";
import {
  Bus, Car, Bike, Truck, ArrowRight, BookOpen,
  Layers, ParkingSquare, Calculator, CheckCircle, Info
} from "lucide-react";

export function ModelExplainedTab({ results, state }) {
  const fmt = (v, d = 0) => {
    if (v === undefined || isNaN(v) || v === null) return "—";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: d }).format(v);
  };

  const stagingModes = [
    {
      letter: "A",
      icon: <Bus  className="w-4 h-4" />,
      label: "Shuttle Buses Staging",
      bays:  results.internalShuttleBays,
      factor: 2.5,
      ecs:   results.internalShuttleEcs,
      color: "indigo",
    },
    {
      letter: "B",
      icon: <Truck className="w-4 h-4" />,
      label: "Auto Rickshaws Staging",
      bays:  results.internalAutoBays,
      factor: 0.5,
      ecs:   results.internalAutoEcs,
      color: "amber",
    },
    {
      letter: "C",
      icon: <Car  className="w-4 h-4" />,
      label: "Taxis / Cars Staging",
      bays:  results.internalCarBays,
      factor: 1.0,
      ecs:   results.internalCarEcs,
      color: "emerald",
    },
    {
      letter: "D",
      icon: <Bike className="w-4 h-4" />,
      label: "Two-Wheelers Staging",
      bays:  results.internal2WBays,
      factor: 0.25,
      ecs:   results.internal2WEcs,
      color: "rose",
    },
    {
      letter: "E",
      icon: <Truck className="w-4 h-4" />,
      label: "Service Vehicles & Others",
      bays:  results.internalOtherBays,
      factor: 1.0,
      ecs:   results.internalOtherEcs,
      color: "slate",
    },
  ];

  const colorMap = {
    indigo:  { bg: "bg-indigo-50",  border: "border-indigo-200", text: "text-indigo-700",  badge: "bg-indigo-100 text-indigo-800 border-indigo-200",  dot: "bg-indigo-500"  },
    amber:   { bg: "bg-amber-50",   border: "border-amber-200",  text: "text-amber-700",   badge: "bg-amber-100 text-amber-800 border-amber-200",   dot: "bg-amber-500"   },
    emerald: { bg: "bg-emerald-50", border: "border-emerald-200",text: "text-emerald-700", badge: "bg-emerald-100 text-emerald-800 border-emerald-200", dot: "bg-emerald-500" },
    rose:    { bg: "bg-rose-50",    border: "border-rose-200",   text: "text-rose-700",    badge: "bg-rose-100 text-rose-800 border-rose-200",    dot: "bg-rose-500"    },
    slate:   { bg: "bg-slate-50",   border: "border-slate-200",  text: "text-slate-600",   badge: "bg-slate-100 text-slate-700 border-slate-200",   dot: "bg-slate-400"   },
  };

  return (
    <div className="max-w-3xl mx-auto space-y-10 pb-20">

      {/* ── HEADER ─────────────────────────────────────────────── */}
      <div className="border-b border-slate-200 pb-6">
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-5 h-5 text-indigo-600" />
          <span className="text-[10px] uppercase font-bold tracking-widest text-indigo-600">Technical Explainer</span>
        </div>
        <h1 className="font-heading text-2xl font-extrabold text-slate-900 leading-tight mb-3">
          Understanding "Plus Local Shuttle Staging"
        </h1>
        <p className="text-sm text-slate-500 leading-relaxed">
          This page explains what the <em>Additional ECS</em> item in the outer parking demand calculation represents —
          why the space is needed, how it is calculated, and the step-by-step math behind every figure.
        </p>
      </div>

      {/* ── SECTION 1 ──────────────────────────────────────────── */}
      <ExplainerSection
        num="1"
        title="The Core Concept: The 'Transfer Station' Inside the Outer Parking Lot"
      >
        <Prose>
          When pilgrims arrive at the outer city borders, they don't just park their cars and walk to the
          riverfront ghats — which can be several kilometres away. Instead, the journey unfolds in three steps:
        </Prose>

        <div className="grid grid-cols-3 gap-3 my-4">
          {[
            { n: "Step 1", icon: <Car  className="w-5 h-5 text-indigo-600" />, c: "border-indigo-200 bg-indigo-50", t: "They park their private car, bus, or motorcycle in the long-stay spaces at PWD outer lots." },
            { n: "Step 2", icon: <ArrowRight className="w-5 h-5 text-amber-600" />, c: "border-amber-200 bg-amber-50", t: "They walk over to a Transit Terminal built inside the outer parking lot itself." },
            { n: "Step 3", icon: <Bus  className="w-5 h-5 text-emerald-600" />, c: "border-emerald-200 bg-emerald-50", t: "They board local Shuttle Buses, Auto Rickshaws, and Taxis that drive them into the inner city." },
          ].map(s => (
            <div key={s.n} className={`border rounded-xl p-4 ${s.c}`}>
              <div className="flex items-center gap-2 mb-2">{s.icon}<span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">{s.n}</span></div>
              <p className="text-[11px] text-slate-700 leading-relaxed">{s.t}</p>
            </div>
          ))}
        </div>

        <Callout icon={<Info className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" />} color="amber">
          Because these local shuttles must wait in line, turn around, and board pilgrims — we must design
          physical space (boarding bays) <strong>inside</strong> the outer parking lot to hold these transit vehicles.
          This is what we call <strong>Local Shuttle Staging</strong>.
        </Callout>
      </ExplainerSection>

      {/* ── SECTION 2 ──────────────────────────────────────────── */}
      <ExplainerSection
        num="2"
        title="The Planning Assumption: Conservation of Flow"
      >
        <Prose>
          To calculate how much staging space the shuttles need at the outer parking lot, engineers use a
          simple, logical shortcut:
        </Prose>

        <blockquote className="my-4 border-l-4 border-indigo-400 bg-indigo-50 rounded-r-xl px-5 py-4">
          <p className="text-sm italic text-indigo-900 font-medium leading-relaxed">
            "The rate at which pilgrims get into shuttle buses at the outer parking lot is exactly the same
            as the rate at which they get out of shuttle buses at the inner drop-off zone."
          </p>
        </blockquote>

        <Prose>
          Therefore, <strong>the physical boarding space (ECS) needed to load shuttles at the outer parking lot
          is assumed to be exactly equal to the space needed to unload them at the inner drop-off zone.</strong>
        </Prose>

        <Prose>
          So, the model takes the <strong>Inner Parking ECS</strong> turnaround bay requirements we calculated
          for each mode and duplicates them as <strong>"Additional Staging ECS"</strong> inside the outer lots.
        </Prose>
      </ExplainerSection>

      {/* ── SECTION 3 ──────────────────────────────────────────── */}
      <ExplainerSection
        num="3"
        title="The Step-by-Step Staging Math & Results"
      >
        <Prose>
          We take the turnaround bay space calculated for each local transit mode and add them up:
        </Prose>

        <div className="space-y-3 my-4">
          {stagingModes.map((m) => {
            const c = colorMap[m.color];
            return (
              <div key={m.letter} className={`border rounded-xl overflow-hidden ${c.border} ${c.bg}`}>
                <div className="flex items-stretch">
                  {/* Letter */}
                  <div className={`w-10 flex items-center justify-center shrink-0 font-extrabold text-sm ${c.text}`}>
                    {m.letter}
                  </div>
                  {/* Content */}
                  <div className="flex-1 p-4 border-l border-current/10">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        <span className={c.text}>{m.icon}</span>
                        <span className={`font-bold text-sm ${c.text}`}>{m.label}</span>
                      </div>
                      {/* Equation chips */}
                      <div className="flex items-center gap-1.5 font-mono text-xs">
                        <span className={`px-2 py-0.5 rounded border font-bold ${c.badge}`}>
                          {fmt(m.bays, 0)} bays
                        </span>
                        <span className="text-slate-400">×</span>
                        <span className={`px-2 py-0.5 rounded border font-bold ${c.badge}`}>
                          {m.factor} size factor
                        </span>
                        <span className="text-slate-400">=</span>
                        <span className={`font-extrabold text-sm ${c.text}`}>{fmt(m.ecs)} ECS</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </ExplainerSection>

      {/* ── SECTION 4 ──────────────────────────────────────────── */}
      <ExplainerSection
        num="4"
        title="Summing the Staging Space — The Outcome"
      >
        <Prose>
          By summing these together, we get the total <strong>"Plus Local Shuttle Staging"</strong> added to our
          outer parking demand:
        </Prose>

        {/* Summation visual */}
        <div className="my-5 bg-slate-900 rounded-2xl p-6 text-white font-mono text-sm space-y-2">
          <p className="text-[10px] uppercase font-bold tracking-widest text-slate-400 mb-3">React Portal Calculation</p>
          <div className="space-y-1 text-slate-300">
            <SumLine label="Shuttle Buses"    val={fmt(results.internalShuttleEcs)} color="text-indigo-400" />
            <SumLine label="Auto Rickshaws"   val={fmt(results.internalAutoEcs)}    color="text-amber-400" />
            <SumLine label="Taxis / Cars"     val={fmt(results.internalCarEcs)}     color="text-emerald-400" />
            <SumLine label="Two-Wheelers"     val={fmt(results.internal2WEcs)}      color="text-rose-400" />
            <SumLine label="Service / Others" val={fmt(results.internalOtherEcs)}   color="text-slate-400" />
          </div>
          <div className="border-t border-slate-600 pt-3 mt-3">
            <div className="flex justify-between items-baseline">
              <span className="text-slate-400 text-xs">Raw Subtotal</span>
              <span className="text-slate-200 font-semibold">{fmt(results.reqEcsTotalInternalBaysRaw)} ECS</span>
            </div>
            <div className="flex justify-between items-baseline mt-1">
              <span className="text-orange-400 text-xs">+ 20% Safety Buffer</span>
              <span className="text-orange-300 font-semibold">+ {fmt(results.stagingBufferEcs)} ECS</span>
            </div>
            <div className="flex justify-between items-baseline border-t border-amber-500/30 mt-3 pt-3">
              <span className="text-amber-300 font-bold">
                Shuttle Staging = {fmt(results.internalShuttleEcs)} + {fmt(results.internalAutoEcs)} + {fmt(results.internalCarEcs)} + {fmt(results.internal2WEcs)} + {fmt(results.internalOtherEcs)}
              </span>
              <span className="text-amber-300 font-extrabold text-base">= {fmt(results.reqEcsTotalInternalBaysRaw)} ECS</span>
            </div>
            <div className="flex justify-between items-baseline mt-1 text-white">
              <span className="text-xs text-slate-400">After +20% buffer</span>
              <span className="text-white font-extrabold text-lg">{fmt(results.reqEcsTotalInternalBays)} ECS</span>
            </div>
          </div>
        </div>

        <Callout icon={<Calculator className="w-4 h-4 text-indigo-700 shrink-0 mt-0.5" />} color="indigo">
          Under the dynamic pre-dawn surge settings (7.33%/hr peak), staging requirements scale proportionally
          with the pilgrim inflow — driving the staging footprint to its maximum design load during the auspicious
          pre-dawn holy hours.
        </Callout>
      </ExplainerSection>

      {/* ── SECTION 5 ──────────────────────────────────────────── */}
      <ExplainerSection
        num="5"
        title="Final Outer Parking Demand Equation"
      >
        <Prose>
          To find the final size of the outer parking lots, we add the staging space to the long-stay pilgrim
          parking spaces:
        </Prose>

        {/* Formula line */}
        <div className="my-5 text-center text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl p-4 text-slate-600 leading-loose">
          <span className="font-bold text-slate-800">Outer Lot Size</span>
          {" = "}
          <span className="text-indigo-700 font-bold">Pilgrim Cars / Buses Long-Stay Space</span>
          {" + "}
          <span className="text-amber-700 font-bold">Local Shuttle Staging Space</span>
        </div>

        {/* Result cards */}
        <div className="my-5 grid grid-cols-3 gap-3">
          <ResultCard
            label="Long-Stay ECS"
            sub="Buses + Cars + 2W"
            value={fmt(results.reqEcsTotalInbound)}
            className="bg-indigo-50 border-indigo-200 text-indigo-800"
          />
          <ResultCard
            label="+ Staging ECS"
            sub="Incl. +20% safety buffer"
            value={"+ " + fmt(results.reqEcsTotalInternalBays)}
            className="bg-amber-50 border-amber-300 text-amber-800"
          />
          <ResultCard
            label="= Grand Total Required"
            sub="Baseline outer lot size"
            value={fmt(results.grandTotalEcsRequired)}
            className="bg-slate-900 border-slate-700 text-white"
            valueClassName="text-white"
            subClassName="text-slate-400"
            labelClassName="text-slate-300"
            large
          />
        </div>

        {/* Breakdown summary */}
        <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-3">
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider">Calculation Summary</p>
          <div className="space-y-2 text-xs text-slate-700 leading-relaxed">
            <p>
              <strong className="text-indigo-700">Long-Stay Pilgrim ECS:</strong>{" "}
              {fmt(results.reqEcsBuses)} (Buses) + {fmt(results.reqEcsCars)} (Cars) + {fmt(results.reqEcs2W)} (2W)
              {" = "}
              <strong>{fmt(results.reqEcsTotalInbound)} ECS</strong>
            </p>
            <p>
              <strong className="text-amber-700">Raw Staging ECS:</strong>{" "}
              {fmt(results.internalShuttleEcs)} + {fmt(results.internalAutoEcs)} + {fmt(results.internalCarEcs)} + {fmt(results.internal2WEcs)} + {fmt(results.internalOtherEcs)}
              {" = "}
              <strong>{fmt(results.reqEcsTotalInternalBaysRaw)} ECS</strong>
            </p>
            <p>
              <strong className="text-orange-600">+20% Safety Buffer:</strong>{" "}
              {fmt(results.reqEcsTotalInternalBaysRaw)} × 0.20 = <strong>{fmt(results.stagingBufferEcs)} ECS</strong>
            </p>
            <div className="border-t border-slate-300 pt-3 mt-1">
              <p className="text-sm font-extrabold text-slate-900">
                {fmt(results.reqEcsTotalInbound)} Long-Stay ECS
                {" + "}
                {fmt(results.reqEcsTotalInternalBays)} Staging ECS
                {" = "}
                <span className="text-indigo-700">{fmt(results.grandTotalEcsRequired)} ECS Required</span>
              </p>
            </div>
          </div>
        </div>

        {/* ECS definition box */}
        <div className="mt-5 bg-indigo-50 border border-indigo-100 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-3">
            <ParkingSquare className="w-4 h-4 text-indigo-600" />
            <p className="text-[10px] uppercase font-bold text-indigo-700 tracking-wider">ECS Reference — Equivalent Car Spaces</p>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              { icon: <Bus  className="w-4 h-4" />, label: "Buses / HCV", factor: "2.5 ECS", note: "Larger footprint + clearance sweeps" },
              { icon: <Car  className="w-4 h-4" />, label: "Cars / SUVs",  factor: "1.0 ECS", note: "Baseline standard space unit" },
              { icon: <Bike className="w-4 h-4" />, label: "2-Wheelers",   factor: "0.25 ECS", note: "Side-by-side grouped parking bays" },
            ].map((e, i) => (
              <div key={i} className="bg-white border border-indigo-200 rounded-lg p-3 text-center">
                <div className="flex items-center justify-center gap-1.5 text-indigo-600 mb-1">{e.icon}<span className="text-xs font-bold text-slate-700">{e.label}</span></div>
                <p className="text-lg font-heading font-extrabold text-indigo-700">{e.factor}</p>
                <p className="text-[9px] text-slate-500 mt-0.5">{e.note}</p>
              </div>
            ))}
          </div>
        </div>
      </ExplainerSection>

      {/* ── FOOTER NOTE ────────────────────────────────────────── */}
      <div className="flex items-start gap-3 bg-slate-50 border border-slate-200 rounded-xl p-5">
        <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
        <p className="text-xs text-slate-600 leading-relaxed">
          All numbers shown above are <strong>live calculations</strong> driven by the sidebar parameters.
          Adjust total footfall, modal splits, dwell times, or vehicle capacities and every figure on this
          page updates instantly.
        </p>
      </div>

    </div>
  );
}

/* ── Sub-components ─────────────────────────────────────────── */

function ExplainerSection({ num, title, children }) {
  return (
    <section className="space-y-0">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-8 h-8 rounded-full bg-indigo-600 text-white flex items-center justify-center text-sm font-extrabold shrink-0">
          {num}
        </div>
        <h2 className="font-heading text-base font-extrabold text-slate-900 leading-snug">{title}</h2>
      </div>
      <div className="pl-11 space-y-3">{children}</div>
    </section>
  );
}

function Prose({ children }) {
  return <p className="text-sm text-slate-600 leading-relaxed">{children}</p>;
}

function Callout({ icon, color = "amber", children }) {
  const colors = {
    amber:  "bg-amber-50 border-amber-200 text-amber-900",
    indigo: "bg-indigo-50 border-indigo-200 text-indigo-900",
  };
  return (
    <div className={`flex items-start gap-3 border rounded-xl p-4 ${colors[color]}`}>
      {icon}
      <p className="text-xs leading-relaxed">{children}</p>
    </div>
  );
}

function SumLine({ label, val, color }) {
  return (
    <div className="flex justify-between items-baseline">
      <span className={`${color} text-xs`}>{label}</span>
      <span className="text-white font-bold">{val} ECS</span>
    </div>
  );
}

function ResultCard({
  label, sub, value, className = "",
  valueClassName = "text-current",
  subClassName   = "text-current opacity-60",
  labelClassName = "text-current opacity-80",
  large = false,
}) {
  return (
    <div className={`border-2 rounded-xl p-4 text-center ${className}`}>
      <p className={`text-[9px] uppercase font-bold tracking-wider mb-1 ${labelClassName}`}>{label}</p>
      <p className={`font-heading font-extrabold ${large ? "text-xl" : "text-lg"} ${valueClassName}`}>{value}</p>
      <p className={`text-[9px] mt-1 ${subClassName}`}>{sub}</p>
    </div>
  );
}
