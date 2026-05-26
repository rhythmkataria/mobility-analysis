import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "../ui/HoverCard";
import { BookOpen, Milestone } from "lucide-react";

export function InternalTab({ state, results }) {
  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  const internalRows = [
    { name: "Shuttle buses", split: state.splitInternalShuttle, people: results.intShuttlePilgrims, peak: results.intShuttlePeak, cap: state.capBus, veh: results.intShuttleVeh, dwell: state.dwellInternalShuttle, conc: results.intShuttleConc, pcu: results.intShuttlePCU },
    { name: "Autos/E-rickshaws", split: state.splitInternalAuto, people: results.intAutoPilgrims, peak: results.intAutoPeak, cap: 3, veh: results.intAutoVeh, dwell: state.dwellInternalAuto, conc: results.intAutoConc, pcu: results.intAutoPCU },
    { name: "Taxis/Cars", split: state.splitInternalCar, people: results.intCarPilgrims, peak: results.intCarPeak, cap: state.capCar, veh: results.intCarVeh, dwell: state.dwellInternalCar, conc: results.intCarConc, pcu: results.intCarPCU },
    { name: "Two-Wheelers (2W)", split: state.splitInternal2W, people: results.int2WPilgrims, peak: results.int2WPeak, cap: state.cap2W, veh: results.int2WVeh, dwell: state.dwellInternal2W, conc: results.int2WConc, pcu: results.int2WPCU },
    { name: "Pedestrians", split: state.splitInternalWalk, people: results.intPedPilgrims, peak: results.intPedPeak, cap: 1, veh: 0, dwell: 0, conc: 0, pcu: 0 },
    { name: "Others/Misc.", split: state.splitInternalOther, people: results.intOtherPilgrims, peak: results.intOtherPeak, cap: state.capCar, veh: results.intOtherVeh, dwell: state.dwellInternalOther, conc: results.intOtherConc, pcu: results.intOtherPCU }
  ];

  const resRows = [
    { name: "Two-Wheelers (2W)", split: state.splitResident2W, peak: results.res2WPeople, veh: results.res2WVeh, pcu: results.res2WPCU, dwell: state.dwellResident2W, conc: results.res2WConc },
    { name: "Autos/E-rickshaws", split: state.splitResidentAuto, peak: results.resAutoPeople, veh: results.resAutoVeh, pcu: results.resAutoPCU, dwell: state.dwellResidentAuto, conc: results.resAutoConc },
    { name: "Cars/Taxis", split: state.splitResidentCar, peak: results.resCarPeople, veh: results.resCarVeh, pcu: results.resCarPCU, dwell: state.dwellResidentCar, conc: results.resCarConc },
    { name: "Walk", split: state.splitResidentWalk, peak: results.resWalkPeople, veh: 0, pcu: 0, dwell: 0, conc: 0 },
    { name: "Others", split: state.splitResidentOther, peak: results.resOtherPeople, veh: results.resOtherVeh, pcu: results.resOtherPCU, dwell: state.dwellResidentOther, conc: results.resOtherConc }
  ];

  return (
    <div className="space-y-6">
      {/* Table: Internal Transit */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Internal Transit Demand (Part II - Outer Parking to Core zones)
          </CardTitle>
          <CardDescription>
            Pilgrim transfer rates from outer ring interception hubs (Park-and-Ride) to inner NMC drop-off points. Peak hour vehicle rates are converted into standardized passenger car units (PCUs) using standard IRC multipliers: Shuttle buses: 3.7, Autos: 2.0, Cars: 1.0, 2W: 0.75.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Internal Shuttles &amp; IPT Mode</TableHead>
                <TableHead className="text-right">Split (%)</TableHead>
                <TableHead className="text-right">Daily Pilgrims</TableHead>
                <TableHead className="text-right text-amber-700">Peak Hour People</TableHead>
                <TableHead className="text-right">Vehicles per Hour</TableHead>
                <TableHead className="text-right">Dwell time (Hrs)</TableHead>
                <TableHead className="text-right text-indigo-600">Concurrent Presence</TableHead>
                <TableHead className="text-right text-amber-700">PCU/hr flow</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {internalRows.map((r, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-bold text-slate-800">{r.name}</TableCell>
                  <TableCell className="text-right font-bold text-slate-700">{(r.split * 100).toFixed(1)}%</TableCell>
                  <TableCell className="text-right font-bold text-slate-800">{formatNum(r.people)}</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{formatNum(r.peak)}</TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{r.veh > 0 ? r.veh.toFixed(1) : "-"}</TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{r.dwell > 0 ? r.dwell.toFixed(1) + "h" : "-"}</TableCell>
                  <TableCell className="text-right font-bold text-indigo-600">{r.conc > 0 ? formatNum(r.conc) : "-"}</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{r.pcu > 0 ? formatNum(r.pcu) : "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Table: Resident Demands */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Resident Tripmaking Density (Part III - Local Citizens)
          </CardTitle>
          <CardDescription>
            Localized intra-city travel generated by Nashik's resident population (23.0 Lakh) using a baseline trip rate of 1.29 (CTTP 2017). On Peak Shahi Snan days, local citizen trips are voluntarily curtailed by a 40% reduction factor to reflect municipal cordons and localized lock-downs.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resident Trip Mode</TableHead>
                <TableHead className="text-right">Modal Split (%)</TableHead>
                <TableHead className="text-right text-amber-700">Peak Hour Trips (Trips/hr)</TableHead>
                <TableHead className="text-right">Vehicles per Hour</TableHead>
                <TableHead className="text-right text-amber-700">PCU/hr flow</TableHead>
                <TableHead className="text-right">Dwell time (Hrs)</TableHead>
                <TableHead className="text-right text-indigo-600">Concurrent Active Units</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {resRows.map((r, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-bold text-slate-800">{r.name}</TableCell>
                  <TableCell className="text-right font-bold text-slate-700">{(r.split * 100).toFixed(0)}%</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{formatNum(r.peak)}</TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{r.veh > 0 ? r.veh.toFixed(1) : "-"}</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{r.pcu > 0 ? formatNum(r.pcu) : "-"}</TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{r.dwell > 0 ? r.dwell.toFixed(1) + "h" : "-"}</TableCell>
                  <TableCell className="text-right font-bold text-indigo-600">{r.conc > 0 ? formatNum(r.conc) : "-"}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Combined Transport Density Card */}
      <Card className="border-slate-200 bg-white shadow-sm glow-indigo">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <Milestone className="w-4 h-4 text-indigo-600" /> Combined Transport Density &amp; Lane Width Equivalents
          </CardTitle>
          <CardDescription>Summarizes vehicle/hour, combined PCUs, and statutory corridor width demands</CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <div className="grid grid-cols-3 gap-4">
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Total Combined Vehicles/hr</span>
              <span className="text-lg font-heading font-bold text-slate-800">{formatNum(results.combinedVehHr)}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Combined PCU/hr Peak Inflow</span>
              <span className="text-lg font-heading font-bold text-slate-800">{formatNum(results.combinedPCUHr)}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <HoverCard>
                <HoverCardTrigger className="cursor-help flex items-center gap-1 border-b border-dashed border-slate-400 text-[10px] text-slate-500 uppercase font-bold tracking-wider hover:text-amber-600">
                  Required Carrying Lanes Width
                </HoverCardTrigger>
                <HoverCardContent className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                  <h5 className="font-bold text-xs text-amber-650">Corridor Carrying Lane Equations</h5>
                  <p className="text-[10px] text-slate-500 leading-relaxed">
                    Calculates required lane numbers and meters to absorb combined flows:
                    <br/><code>Lanes = Combined Peak PCU/hr / 1800</code>.
                    <br/><code>Width Required = Lanes * 3.5 meters</code>.
                    <br/>Governed by <strong>IRC:106-1990</strong> standards.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <span className="text-lg font-heading font-bold text-amber-600 block">
                {results.laneEquivalents ? results.laneEquivalents.toFixed(1) : "-"} Lanes ({results.laneWidthRequired ? results.laneWidthRequired.toFixed(1) : "-"} m width)
              </span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Concurrent Pilgrim Vehicles</span>
              <span className="text-lg font-heading font-bold text-slate-800">{formatNum(results.pilgrimVehStock)}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Concurrent Resident Vehicles</span>
              <span className="text-lg font-heading font-bold text-slate-800">{formatNum(results.activeResidentVehicles)}</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-1">
              <span className="text-[10px] text-emerald-600 uppercase font-bold tracking-wider block">Active Vehicles in Circulation</span>
              <span className="text-lg font-heading font-bold text-emerald-600">{formatNum(results.totalVehInCirculation)}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tab 2 Detailed Engineering Methodology & Mathematical Explanations */}
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-5 space-y-4 shadow-sm">
        <h4 className="font-heading text-sm font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Engineering Methodology: Passenger Car Units (PCU) &amp; Lane Carrying Widths <span className="bg-indigo-100 border border-indigo-200 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded ml-2">IRC:106-1990 &amp; CTTP 2017</span>
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          This panel outlines how heterogeneous traffic volumes are normalized to standard engineering carrying capacities:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Passenger Car Unit (PCU) Normalization:</strong> Different vehicle categories consume varying road space and exhibit different speeds. Under Urban guidelines **(IRC:106-1990)**, raw counts are converted to PCUs using standard factors:
            <ul className="list-circle pl-5 mt-1 space-y-1">
              <li><code>Buses &amp; Heavy Shuttles: 3.7 PCUs</code> (High friction, wide turning radii)</li>
              <li><code>Auto Rickshaws / IPT: 2.0 PCUs</code> (High maneuverability, frequent stop-start friction)</li>
              <li><code>Private Passenger Cars: 1.0 PCU</code> (Standard design passenger unit baseline)</li>
              <li><code>Two-Wheelers (2W): 0.75 PCU</code> (Sub-compact lateral footprints)</li>
            </ul>
          </li>
          <li><strong>Combined Traffic Streams:</strong> The peak hour road load represents the simultaneous intersection of two major demographics:
            <code>Combined PCU/hr = Pilgrim Shuttle PCU/hr (Part II) + Resident Traffic PCU/hr (Part III)</code>.
          </li>
          <li><strong>Statutory carrying Lane Width Carrying Capacity:</strong> Under urban conditions, a single standard lane is rated for a design capacity of <strong>1,800 PCU/hour</strong> at Level of Service (LOS) D. Standard corridor width is calculated at <strong>3.5 meters per lane</strong>.
            <code>Required Width = (Combined Peak PCU/hr / 1800) * 3.5 meters</code>.
          </li>
          <li><strong>Nashik Resident Baseline:</strong> Resident tripmaking behavior is modeled from the <strong>Nashik Comprehensive Traffic &amp; Transportation Plan (CTTP 2017)</strong>, which establishes a baseline trip rate of <strong>1.29 trips per resident per day</strong>. On Peak Shahi Snan days, municipal guidelines apply a <strong>40% activity reduction factor</strong> to model local residential lockdown and voluntary travel curtailment.
          </li>
        </ul>
      </div>
    </div>
  );
}
