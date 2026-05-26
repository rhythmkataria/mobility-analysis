import React from "react";
import {
  ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
} from "recharts";
import { Card, CardHeader, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { Bus, Car, Bike, Truck, CheckCircle, AlertTriangle, MapPin, PenLine } from "lucide-react";

export function ParkingDemandTab({ results, state, setState }) {
  const fmt = (v, d = 0) => {
    if (v === undefined || isNaN(v) || v === null) return "—";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: d }).format(v);
  };
  const fmtShort = (v) => {
    if (!v || isNaN(v)) return "—";
    if (v >= 10000000) return (v / 10000000).toFixed(2) + " Cr";
    if (v >= 100000)   return (v / 100000).toFixed(2) + " Lakh";
    return v.toFixed(0);
  };

  const accumulationData = (results.concurrentPilgrimsAtHour || []).map((val, idx) => ({
    time: `${String(idx).padStart(2, "0")}:00`,
    crowd: Math.round(val),
  }));

  const stagingModes = [
    { letter: "A", icon: <Bus  className="w-4 h-4 text-indigo-600"  />, label: "Shuttle Buses",    bays: results.internalShuttleBays, dwellMin: 15, ecsFactor: 2.5,  rawEcs: results.internalShuttleEcs, accentClass: "border-indigo-200 bg-indigo-50/50", labelClass: "text-indigo-700", badgeClass: "bg-indigo-100 text-indigo-800 border-indigo-200" },
    { letter: "B", icon: <Truck className="w-4 h-4 text-amber-600"  />, label: "Auto Rickshaws",  bays: results.internalAutoBays,    dwellMin:  5, ecsFactor: 0.5,  rawEcs: results.internalAutoEcs,    accentClass: "border-amber-200 bg-amber-50/50",   labelClass: "text-amber-700",  badgeClass: "bg-amber-100 text-amber-800 border-amber-200"   },
    { letter: "C", icon: <Car  className="w-4 h-4 text-emerald-600" />, label: "Taxis / Cars",    bays: results.internalCarBays,     dwellMin:  5, ecsFactor: 1.0,  rawEcs: results.internalCarEcs,     accentClass: "border-emerald-200 bg-emerald-50/50", labelClass: "text-emerald-700", badgeClass: "bg-emerald-100 text-emerald-800 border-emerald-200" },
    { letter: "D", icon: <Bike className="w-4 h-4 text-rose-600"    />, label: "Two-Wheelers (2W)", bays: results.internal2WBays,   dwellMin: 10, ecsFactor: 0.25, rawEcs: results.internal2WEcs,      accentClass: "border-rose-200 bg-rose-50/50",     labelClass: "text-rose-700",   badgeClass: "bg-rose-100 text-rose-800 border-rose-200"       },
    { letter: "E", icon: <Truck className="w-4 h-4 text-slate-500"  />, label: "Service / Others", bays: results.internalOtherBays, dwellMin:  5, ecsFactor: 1.0,  rawEcs: results.internalOtherEcs,   accentClass: "border-slate-200 bg-slate-50",      labelClass: "text-slate-600",  badgeClass: "bg-slate-100 text-slate-700 border-slate-200"    },
  ];

  const gap        = results.outerParkingGap;
  const hasSupply  = gap !== null && gap !== undefined;
  const isSurplus  = hasSupply && gap >= 0;
  const totalProvided = results.totalParkingProvidedEcs || 0;

  // Per-layer inputs config
  const supplyInputs = [
    {
      key: "plannedOuterEcs",
      label: "Outer Parking ECS",
      sub: "PWD long-stay lots",
      value: state.plannedOuterEcs,
      placeholder: "e.g. 59454",
      accentClass: "border-indigo-300 focus:ring-indigo-400",
      labelClass: "text-indigo-700",
    },
    {
      key: "plannedMiddleEcs",
      label: "Middle Parking ECS",
      sub: "NMC park-and-ride",
      value: state.plannedMiddleEcs,
      placeholder: "e.g. 20793",
      accentClass: "border-slate-300 focus:ring-slate-400",
      labelClass: "text-slate-700",
    },
    {
      key: "plannedInnerEcs",
      label: "Inner Parking ECS",
      sub: "NMC inner drop-off bays",
      value: state.plannedInnerEcs,
      placeholder: "e.g. 15265",
      accentClass: "border-emerald-300 focus:ring-emerald-400",
      labelClass: "text-emerald-700",
    },
  ];

  return (
    <div className="space-y-8 pb-16">

      {/* ── § 1 CORE CONCEPT ──────────────────────────────────── */}
      <section>
        <SectionHeader num="1" title="The 'Transfer Station' — Why Staging Space is Needed" />
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardContent className="p-6 space-y-5">
            <p className="text-xs text-slate-600 leading-relaxed">
              When pilgrims arrive at the outer city borders, they don't just park and walk to the riverfront ghats
              (several kilometres away). The journey has three steps:
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[
                { n: "1", icon: <Car   className="w-5 h-5 text-indigo-600" />, c: "border-indigo-200 bg-indigo-50",  text: "Park private car, bus, or motorcycle in the long-stay spaces at outer PWD lots." },
                { n: "2", icon: <MapPin className="w-5 h-5 text-amber-600"  />, c: "border-amber-200 bg-amber-50",   text: "Walk to a Transit Terminal built inside the outer parking lot." },
                { n: "3", icon: <Bus   className="w-5 h-5 text-emerald-600"/>, c: "border-emerald-200 bg-emerald-50",text: "Board local Shuttle Buses, Autos, and Taxis that drive them into the inner city." },
              ].map(s => (
                <div key={s.n} className={`border rounded-xl p-4 flex flex-col gap-3 ${s.c}`}>
                  <div className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white border border-current flex items-center justify-center text-[10px] font-bold text-slate-600">{s.n}</span>
                    {s.icon}
                  </div>
                  <p className="text-[11px] text-slate-700 leading-relaxed">{s.text}</p>
                </div>
              ))}
            </div>
            <div className="bg-amber-50 border border-amber-200 rounded-lg p-4">
              <p className="text-xs text-amber-900 leading-relaxed">
                <strong>Key Insight:</strong> Because local shuttles must wait, turn around, and board pilgrims —
                physical space (boarding bays) must be designed <em>inside</em> the outer lot to hold them.
                This is <strong>Local Shuttle Staging</strong>.
              </p>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ── § 2 CONSERVATION OF FLOW ──────────────────────────── */}
      <section>
        <SectionHeader num="2" title="The Planning Assumption — Conservation of Flow" />
        <Card className="border-amber-200 bg-amber-50/40 shadow-sm">
          <CardContent className="p-6 space-y-4">
            <blockquote className="border-l-4 border-amber-500 pl-4 text-sm italic text-amber-900 font-medium leading-relaxed">
              "The rate at which pilgrims board shuttles at the outer parking lot equals the rate at which they
              alight at the inner drop-off zone."
            </blockquote>
            <div className="flex items-center gap-4">
              <div className="flex-1 text-center bg-white border border-amber-200 rounded-lg p-3">
                <p className="text-[9px] uppercase font-bold text-amber-600 tracking-wider mb-1">Loading Rate</p>
                <p className="text-xs font-bold text-slate-800">Outer Parking Lot</p>
              </div>
              <div className="text-xl font-bold text-amber-600">=</div>
              <div className="flex-1 text-center bg-white border border-amber-200 rounded-lg p-3">
                <p className="text-[9px] uppercase font-bold text-amber-600 tracking-wider mb-1">Unloading Rate</p>
                <p className="text-xs font-bold text-slate-800">Inner City Drop-off Zone</p>
              </div>
            </div>
            <p className="text-xs text-slate-600 leading-relaxed bg-white border border-amber-100 rounded-lg p-3">
              <strong>Therefore:</strong> The model duplicates the <strong>Inner Parking ECS</strong> turnaround bay
              requirements for each transit mode as <strong>"Additional Staging ECS"</strong> inside the outer lots.
            </p>
          </CardContent>
        </Card>
      </section>

      {/* ── § 3 STAGING MATH BY MODE ──────────────────────────── */}
      <section>
        <SectionHeader num="3" title="Step-by-Step Staging Math & Results" />
        <div className="space-y-3">
          {stagingModes.map((m) => (
            <Card key={m.letter} className={`border shadow-sm ${m.accentClass} overflow-hidden`}>
              <CardContent className="p-0">
                <div className="flex items-stretch">
                  <div className={`w-12 flex items-center justify-center shrink-0 border-r font-bold text-sm ${m.accentClass} ${m.labelClass}`}>
                    {m.letter}
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-center justify-between flex-wrap gap-2">
                      <div className="flex items-center gap-2">
                        {m.icon}
                        <span className={`font-bold text-sm ${m.labelClass}`}>{m.label} Staging</span>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs text-slate-600">
                        <span className={`px-2 py-0.5 rounded border text-xs font-bold ${m.badgeClass}`}>
                          {fmt(m.bays, 0)} bays
                        </span>
                        <span className="text-slate-400 font-bold">× {m.ecsFactor}</span>
                        <span className="text-slate-400">=</span>
                        <span className={`font-extrabold text-base ${m.labelClass}`}>{fmt(m.rawEcs)} ECS</span>
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 mt-2 font-mono">
                      Peak-hr veh × ({m.dwellMin} min / 60) × {m.ecsFactor} factor = {fmt(m.bays, 1)} bays × {m.ecsFactor} = {fmt(m.rawEcs)} ECS
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* ── § 4 SUMMATION ─────────────────────────────────────── */}
      <section>
        <SectionHeader num="4" title="Summing the Staging Space — The Outcome" />
        <Card className="border-amber-300 bg-white shadow-sm">
          <CardContent className="p-6 space-y-5">
            {/* Staging summation */}
            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 font-mono text-xs text-slate-700 space-y-1.5">
              <Row label="A. Shuttle Buses"  val={`${fmt(results.internalShuttleEcs)} ECS`} cls="text-indigo-700" />
              <Row label="B. Auto Rickshaws" val={`${fmt(results.internalAutoEcs)} ECS`}    cls="text-amber-700"  />
              <Row label="C. Taxis / Cars"   val={`${fmt(results.internalCarEcs)} ECS`}     cls="text-emerald-700"/>
              <Row label="D. Two-Wheelers"   val={`${fmt(results.internal2WEcs)} ECS`}      cls="text-rose-700"   />
              <Row label="E. Others"         val={`${fmt(results.internalOtherEcs)} ECS`}   cls="text-slate-600"  />
              <div className="border-t border-slate-300 pt-2 flex justify-between font-extrabold text-slate-800">
                <span>Raw Staging Subtotal</span><span>{fmt(results.reqEcsTotalInternalBaysRaw)} ECS</span>
              </div>
              <div className="flex justify-between text-orange-600 font-semibold">
                <span>+ 20% Safety Buffer</span><span>+ {fmt(results.stagingBufferEcs)} ECS</span>
              </div>
              <div className="border-t-2 border-amber-400 pt-2 flex justify-between font-extrabold text-amber-800 text-sm">
                <span>Total Local Shuttle Staging</span><span>{fmt(results.reqEcsTotalInternalBays)} ECS</span>
              </div>
            </div>

            {/* Long-stay table */}
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-500 tracking-wider mb-3">Long-Stay Pilgrim Parking Breakdown</p>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Vehicle Type</TableHead>
                    <TableHead className="text-right">Peak-hr Vehicles</TableHead>
                    <TableHead className="text-right">Dwell ({state.dwellTimeInbound}h)</TableHead>
                    <TableHead className="text-right">Concurrent Stock</TableHead>
                    <TableHead className="text-right">ECS Factor</TableHead>
                    <TableHead className="text-right text-indigo-700 font-bold">ECS Required</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  <TableRow>
                    <TableCell className="font-bold text-slate-800"><span className="flex items-center gap-1.5"><Bus  className="w-3.5 h-3.5 text-indigo-500"  /> Buses</span></TableCell>
                    <TableCell className="text-right text-slate-600">{results.hourlyBusVeh?.toFixed(1) ?? "—"}</TableCell>
                    <TableCell className="text-right text-slate-500">{state.dwellTimeInbound} hrs</TableCell>
                    <TableCell className="text-right font-semibold text-slate-700">{fmt(results.concBuses)}</TableCell>
                    <TableCell className="text-right text-slate-500 font-mono">× 2.5</TableCell>
                    <TableCell className="text-right font-bold text-indigo-700">{fmt(results.reqEcsBuses)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold text-slate-800"><span className="flex items-center gap-1.5"><Car  className="w-3.5 h-3.5 text-emerald-500" /> Cars / SUVs</span></TableCell>
                    <TableCell className="text-right text-slate-600">{results.hourlyCarVeh?.toFixed(1) ?? "—"}</TableCell>
                    <TableCell className="text-right text-slate-500">{state.dwellTimeInbound} hrs</TableCell>
                    <TableCell className="text-right font-semibold text-slate-700">{fmt(results.concCars)}</TableCell>
                    <TableCell className="text-right text-slate-500 font-mono">× 1.0</TableCell>
                    <TableCell className="text-right font-bold text-indigo-700">{fmt(results.reqEcsCars)}</TableCell>
                  </TableRow>
                  <TableRow>
                    <TableCell className="font-bold text-slate-800"><span className="flex items-center gap-1.5"><Bike className="w-3.5 h-3.5 text-rose-500"    /> 2-Wheelers</span></TableCell>
                    <TableCell className="text-right text-slate-600">{results.hourly2WVeh?.toFixed(1) ?? "—"}</TableCell>
                    <TableCell className="text-right text-slate-500">{state.dwellTimeInbound} hrs</TableCell>
                    <TableCell className="text-right font-semibold text-slate-700">{fmt(results.conc2W)}</TableCell>
                    <TableCell className="text-right text-slate-500 font-mono">× 0.25</TableCell>
                    <TableCell className="text-right font-bold text-indigo-700">{fmt(results.reqEcs2W)}</TableCell>
                  </TableRow>
                  <TableRow className="bg-indigo-50 border-t-2 border-indigo-200">
                    <TableCell className="font-extrabold text-indigo-800" colSpan={5}>Total Long-Stay Pilgrim ECS</TableCell>
                    <TableCell className="text-right font-extrabold text-indigo-800 text-base">{fmt(results.reqEcsTotalInbound)} ECS</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* ── § 5 FINAL EQUATION + USER SUPPLY INPUT ────────────── */}
      <section>
        <SectionHeader num="5" title="Final Outer Parking Demand Equation" />
        <Card className="border-slate-300 bg-white shadow-sm">
          <CardContent className="p-6 space-y-6">

            {/* Equation visual */}
            <div className="flex items-stretch gap-3 flex-wrap">
              <EqBlock label="Long-Stay ECS"    value={fmt(results.reqEcsTotalInbound)}      sub="Buses + Cars + 2W"           className="bg-indigo-50 border-indigo-200 text-indigo-800" />
              <EqOp>+</EqOp>
              <EqBlock label="Staging ECS"      value={fmt(results.reqEcsTotalInternalBays)} sub="Incl. +20% safety buffer"    className="bg-amber-50 border-amber-300 text-amber-800" />
              <EqOp>=</EqOp>
              <EqBlock label="Grand Total Required" value={fmt(results.grandTotalEcsRequired)} sub="Baseline outer lot size"  className="bg-slate-900 border-slate-700 text-white" valueClass="text-white" subClass="text-slate-400" labelClass="text-slate-300" />
            </div>

            {/* ── PLANNED SUPPLY TABLE (user-editable) ── */}
            <div className="border-t border-slate-200 pt-5">
              <div className="flex items-center gap-2 mb-4">
                <PenLine className="w-4 h-4 text-indigo-600" />
                <p className="text-sm font-bold text-slate-800">
                  Planned Parking Supply
                  <span className="ml-2 text-[10px] font-normal text-slate-400">Enter your planned ECS for each layer to calculate the deficit / surplus</span>
                </p>
              </div>

              {/* Editable supply table */}
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Parking Layer</TableHead>
                    <TableHead className="text-right w-52">Planned ECS Provided</TableHead>
                    <TableHead className="text-right">vs. Demand</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {supplyInputs.map((inp) => {
                    const val = Number(inp.value) || 0;
                    const isSet = inp.value !== "" && val > 0;
                    // Only outer is compared against full demand
                    const diff = inp.key === "plannedOuterEcs" && isSet
                      ? val - results.grandTotalEcsRequired
                      : null;
                    const diffPos = diff !== null && diff >= 0;
                    return (
                      <TableRow key={inp.key}>
                        <TableCell className="font-bold text-slate-800">
                          <div>
                            <span className={`font-bold text-xs ${inp.labelClass}`}>{inp.label}</span>
                            <span className="block text-[10px] text-slate-400 font-normal">{inp.sub}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-right">
                          <input
                            type="number"
                            min="0"
                            placeholder={inp.placeholder}
                            value={inp.value}
                            onChange={e => setState(prev => ({ ...prev, [inp.key]: e.target.value }))}
                            className={`w-44 border rounded-lg px-3 py-1.5 text-sm font-semibold text-slate-800 text-right focus:outline-none focus:ring-2 placeholder:text-slate-300 ${inp.accentClass}`}
                          />
                        </TableCell>
                        <TableCell className="text-right">
                          {diff !== null ? (
                            <span className={`font-extrabold text-sm ${diffPos ? "text-emerald-600" : "text-rose-600"}`}>
                              {diffPos ? "+" : ""}{fmt(diff)} ECS
                            </span>
                          ) : (
                            <span className="text-slate-300 text-xs">—</span>
                          )}
                        </TableCell>
                      </TableRow>
                    );
                  })}
                  {/* Total row */}
                  <TableRow className="bg-slate-50 border-t-2 border-slate-300">
                    <TableCell className="font-extrabold text-slate-800">Total Parking Provided</TableCell>
                    <TableCell className="text-right font-extrabold text-slate-800">
                      {totalProvided > 0 ? fmt(totalProvided) + " ECS" : <span className="text-slate-300">—</span>}
                    </TableCell>
                    <TableCell className="text-right text-slate-400 text-xs">—</TableCell>
                  </TableRow>
                </TableBody>
              </Table>
            </div>

            {/* ── DEFICIT / SURPLUS RESULT ── */}
            {hasSupply ? (
              <div className={`rounded-xl border-2 p-5 ${isSurplus ? "border-emerald-400 bg-emerald-50" : "border-rose-400 bg-rose-50"}`}>
                <div className="flex items-start justify-between gap-4 flex-wrap">
                  <div>
                    <div className="flex items-center gap-2 mb-2">
                      {isSurplus
                        ? <CheckCircle className="w-5 h-5 text-emerald-600" />
                        : <AlertTriangle className="w-5 h-5 text-rose-600" />}
                      <p className={`font-bold text-sm ${isSurplus ? "text-emerald-800" : "text-rose-800"}`}>
                        Outer Parking {isSurplus ? "Surplus" : "Deficit"}
                      </p>
                    </div>
                    <p className="text-[10px] text-slate-600 leading-relaxed max-w-md">
                      Planned Outer Supply: <strong>{fmt(results.effectiveOuterEcs)} ECS</strong>
                      {" "} − Grand Total Required: <strong>{fmt(results.grandTotalEcsRequired)} ECS</strong>
                      {" "} = {" "}
                      <strong className={isSurplus ? "text-emerald-700" : "text-rose-700"}>
                        {isSurplus ? "+" : ""}{fmt(gap)} ECS
                      </strong>
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <p className={`text-3xl font-heading font-extrabold ${isSurplus ? "text-emerald-700" : "text-rose-700"}`}>
                      {isSurplus ? "+" : ""}{fmt(gap)}
                    </p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">ECS {isSurplus ? "surplus" : "deficit"}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 p-5 text-center">
                <p className="text-xs text-slate-400 font-medium">
                  Enter your <strong>Planned Outer Parking ECS</strong> above to calculate the deficit or surplus.
                </p>
              </div>
            )}

          </CardContent>
        </Card>
      </section>

      {/* ── CROWD ACCUMULATION CURVE ──────────────────────────── */}
      <section>
        <SectionHeader num="+" title="24-Hour Pilgrim Accumulation Curve — Surge Context" />
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
            <CardDescription>
              Rolling crowd load. Pre-dawn holy hour (03:00–06:00) at 7.33%/hr drives peak demand.
              Dwell window = {state.dwellTimeInbound} hrs. This surge directly scales all ECS figures above.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-4 h-[220px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={accumulationData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={9} />
                <YAxis stroke="#64748b" fontSize={9} tickFormatter={fmtShort} />
                <Tooltip
                  contentStyle={{ backgroundColor: "#fff", border: "1px solid #cbd5e1", borderRadius: "6px" }}
                  labelStyle={{ color: "#475569", fontSize: "10px", fontWeight: "bold" }}
                  itemStyle={{ color: "#4f46e5", fontSize: "10px" }}
                  formatter={(v) => [fmtShort(v), "Concurrent pilgrims"]}
                />
                <Line type="monotone" dataKey="crowd" stroke="#4f46e5" strokeWidth={2.5} activeDot={{ r: 6 }} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </section>

    </div>
  );
}

/* ─── Small helpers ────────────────────────────────────────── */
function SectionHeader({ num, title }) {
  return (
    <div className="flex items-center gap-2.5 mb-3">
      <div className="w-7 h-7 rounded-full bg-slate-800 text-white flex items-center justify-center text-xs font-bold shrink-0">{num}</div>
      <h3 className="font-heading text-sm font-bold text-slate-900">{title}</h3>
    </div>
  );
}

function EqBlock({ label, value, sub, className = "", valueClass = "text-current", subClass = "text-current opacity-70", labelClass = "text-current opacity-80" }) {
  return (
    <div className={`flex-1 min-w-[140px] border-2 rounded-xl p-4 text-center ${className}`}>
      <p className={`text-[9px] uppercase font-bold tracking-wider mb-1 ${labelClass}`}>{label}</p>
      <p className={`text-2xl font-heading font-extrabold ${valueClass}`}>{value}</p>
      <p className={`text-[9px] mt-1 ${subClass}`}>{sub}</p>
    </div>
  );
}

function EqOp({ children }) {
  return <div className="flex items-center justify-center text-2xl font-bold text-slate-400 shrink-0 px-1">{children}</div>;
}

function Row({ label, val, cls = "text-slate-700" }) {
  return (
    <div className="flex justify-between">
      <span className={cls}>{label}</span>
      <span className="font-bold">{val}</span>
    </div>
  );
}
