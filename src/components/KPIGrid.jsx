import React from "react";
import { Card, CardContent } from "./ui/Card";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./ui/HoverCard";
import {
  Users, ParkingSquare, Layers, TrendingDown, Edit3, CheckCircle, AlertTriangle, HelpCircle
} from "lucide-react";

export function KPIGrid({ results }) {
  const fmt = (v, d = 0) => {
    if (v === undefined || isNaN(v) || v === null) return "—";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: d }).format(v);
  };
  const fmtCr = (v) => {
    if (!v) return "—";
    return (v / 10000000).toFixed(3) + " Cr";
  };

  const gap        = results.outerParkingGap;
  const hasSupply  = gap !== null && gap !== undefined;
  const isSurplus  = hasSupply && gap >= 0;

  const cards = [
    {
      id: "footfall",
      label: "Peak Day Footfall",
      sublabel: "Campaign total × 1.10 surge × 17% peak-day share",
      value: fmtCr(results.peakDayFootfall),
      unit: "pilgrims",
      color: "text-violet-700",
      borderColor: "border-violet-200",
      bg: "bg-violet-50/60",
      icon: <Users className="w-3.5 h-3.5 text-violet-500" />,
      tooltip: {
        title: "Peak Day Footfall",
        body: `Campaign footfall × (1 + ${(results.peakLoadFactor ?? 0.10) * 100}%) × ${(results.peakDayFootfallPct ?? 0.17) * 100}% peak-day share\n= ${fmtCr(results.peakDayFootfall)} pilgrims\n\nPeak hour inflow at 7.33%/hr:\n${fmt(results.peakHourInflowRate)} pilgrims / hour`,
      },
    },
    {
      id: "outer",
      label: "Outer Parking Demand",
      sublabel: `Long-stay ${fmt(results.reqEcsTotalInbound)} + staging ${fmt(results.reqEcsTotalInternalBays)} ECS`,
      value: fmt(results.grandTotalEcsRequired),
      unit: "ECS",
      color: "text-indigo-700",
      borderColor: "border-indigo-200",
      bg: "bg-indigo-50/60",
      icon: <ParkingSquare className="w-3.5 h-3.5 text-indigo-500" />,
      tooltip: {
        title: "Grand Total Outer Parking ECS Required",
        body: `Long-Stay (Buses + Cars + 2W):\n  ${fmt(results.reqEcsBuses)} + ${fmt(results.reqEcsCars)} + ${fmt(results.reqEcs2W)} = ${fmt(results.reqEcsTotalInbound)} ECS\n\nShuttle Staging (raw): ${fmt(results.reqEcsTotalInternalBaysRaw)} ECS\n+ 20% safety buffer: +${fmt(results.stagingBufferEcs)} ECS\n= ${fmt(results.reqEcsTotalInternalBays)} ECS staging\n\nGrand Total: ${fmt(results.grandTotalEcsRequired)} ECS`,
      },
    },
    {
      id: "inner",
      label: "Inner Parking Demand",
      sublabel: "NMC drop-off turnaround bays (standard engineering)",
      value: fmt(results.reqEcsTotalInternalBaysRaw),
      unit: "ECS",
      color: "text-amber-700",
      borderColor: "border-amber-200",
      bg: "bg-amber-50/60",
      icon: <Layers className="w-3.5 h-3.5 text-amber-500" />,
      tooltip: {
        title: "Inner Parking ECS Required (from Bay Calculation)",
        body: `Sized directly from peak-hour arrival rate × dwell fraction:\n\nShuttle Buses: ${fmt(results.internalShuttleBays)} bays × 2.5 = ${fmt(results.internalShuttleEcs)} ECS\nAuto Rickshaws: ${fmt(results.internalAutoBays)} bays × 0.5 = ${fmt(results.internalAutoEcs)} ECS\nTaxis/Cars: ${fmt(results.internalCarBays)} bays × 1.0 = ${fmt(results.internalCarEcs)} ECS\n2-Wheelers: ${fmt(results.internal2WBays)} bays × 0.25 = ${fmt(results.internal2WEcs)} ECS\nOthers: ${fmt(results.internalOtherBays)} bays × 1.0 = ${fmt(results.internalOtherEcs)} ECS\n\nTotal: ${fmt(results.reqEcsTotalInternalBaysRaw)} ECS`,
      },
    },
    {
      id: "gap",
      label: hasSupply
        ? (isSurplus ? "Outer Parking Surplus" : "Outer Parking Deficit")
        : "Outer Parking Gap",
      sublabel: hasSupply
        ? `${fmt(results.effectiveOuterEcs)} planned − ${fmt(results.grandTotalEcsRequired)} required`
        : "Enter planned ECS in Parking Demand tab",
      value: hasSupply ? ((isSurplus ? "+" : "") + fmt(gap)) : "—",
      unit: hasSupply ? "ECS" : "",
      color: !hasSupply
        ? "text-slate-400"
        : isSurplus ? "text-emerald-700" : "text-rose-700",
      borderColor: !hasSupply
        ? "border-slate-200"
        : isSurplus ? "border-emerald-300" : "border-rose-300",
      bg: !hasSupply
        ? "bg-slate-50"
        : isSurplus ? "bg-emerald-50/60" : "bg-rose-50/60",
      icon: !hasSupply
        ? <Edit3 className="w-3.5 h-3.5 text-slate-400" />
        : isSurplus
          ? <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />
          : <AlertTriangle className="w-3.5 h-3.5 text-rose-600" />,
      tooltip: {
        title: hasSupply ? "Outer Parking Gap" : "No Supply Entered Yet",
        body: hasSupply
          ? `Planned Outer Supply: ${fmt(results.effectiveOuterEcs)} ECS\nRequired: ${fmt(results.grandTotalEcsRequired)} ECS\nGap: ${(isSurplus ? "+" : "") + fmt(gap)} ECS`
          : "Enter your planned Outer Parking ECS in the Parking Demand tab to calculate the deficit or surplus.",
      },
    },
  ];

  return (
    <section className="grid grid-cols-4 gap-4 mb-4">
      {cards.map((c) => (
        <Card key={c.id} className={`border shadow-sm ${c.borderColor} ${c.bg}`}>
          <CardContent className="p-4 flex flex-col justify-between h-full space-y-2">
            <div className="flex justify-between items-start">
              <HoverCard>
                <HoverCardTrigger className="cursor-help flex items-center gap-1 border-b border-dashed border-slate-300 text-[10px] uppercase font-bold tracking-widest text-slate-500 hover:text-slate-800">
                  {c.icon} {c.label}
                </HoverCardTrigger>
                <HoverCardContent className="w-72 space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                  <h5 className={`font-bold text-xs ${c.color}`}>{c.tooltip.title}</h5>
                  <p className="text-[10px] text-slate-500 leading-relaxed whitespace-pre-line">{c.tooltip.body}</p>
                </HoverCardContent>
              </HoverCard>
              <HelpCircle className="w-3.5 h-3.5 text-slate-300 shrink-0" />
            </div>
            <div>
              <div className={`text-xl font-heading font-extrabold flex items-baseline gap-1 ${c.color}`}>
                {c.value}
                {c.unit && <span className="text-[10px] font-semibold text-slate-400 uppercase">{c.unit}</span>}
              </div>
              <p className="text-[10px] text-slate-500 font-medium mt-1 leading-snug">{c.sublabel}</p>
            </div>
          </CardContent>
        </Card>
      ))}
    </section>
  );
}
