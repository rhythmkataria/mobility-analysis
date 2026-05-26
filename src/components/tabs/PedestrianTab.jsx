import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "../ui/HoverCard";
import { BookOpen, Footprints, Droplet } from "lucide-react";

export function PedestrianTab({ state, results }) {
  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  const isDOverflow = results.overflowD > 0;
  const isEOverflow = results.overflowE > 0;

  return (
    <div className="space-y-6">
      {/* Table: Pedestrian Continuous Walkway Widths */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <Footprints className="w-4 h-4 text-indigo-600" /> Pedestrian Continuous Walkway Widths (Level of Service - LOS)
          </CardTitle>
          <CardDescription>
            Required width and lane calculations derived from the slow-moving crowd guidelines in IRC:106-1990. Assumes a bi-modal surge factor of 1.25 on peak flow rates to absorb compression waves, evaluated at Level of Service (LOS) D (43 PPM/m) and LOS E (56 PPM/m).
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Circulation Walkway Layer</TableHead>
                <TableHead className="text-right">Peak Hour People (PPH)</TableHead>
                <TableHead className="text-right">Adjusted PPM (with Surge)</TableHead>
                <TableHead className="text-right">Dwell time (mins)</TableHead>
                <TableHead className="text-right text-indigo-600">Concurrent Walkers</TableHead>
                <TableHead className="text-right text-amber-700">LOS D width (m)</TableHead>
                <TableHead className="text-right">Equivalent Lanes (D)</TableHead>
                <TableHead className="text-right text-amber-700">LOS E width (m)</TableHead>
                <TableHead className="text-right">Equivalent Lanes (E)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Middle Layer (Outer Parking to drop-off)</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.middlePPH)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.middlePPM)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.middleWalkDwellTime ? results.middleWalkDwellTime.toFixed(0) : "-"} mins</TableCell>
                <TableCell className="text-right font-bold text-indigo-600">{formatNum(results.middleConcOccupancy)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.middleWidthReqD ? results.middleWidthReqD.toFixed(1) + " m" : "-"}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.middleLanesD ? results.middleLanesD.toFixed(1) + " lanes" : "-"}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.middleWidthReqE ? results.middleWidthReqE.toFixed(1) + " m" : "-"}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.middleLanesE ? results.middleLanesE.toFixed(1) + " lanes" : "-"}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Inner Layer (Core pedestrian holy zone)</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.innerPPH)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.innerPPM)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.innerWalkDwellTime ? results.innerWalkDwellTime.toFixed(0) : "-"} mins</TableCell>
                <TableCell className="text-right font-bold text-indigo-600">{formatNum(results.innerConcOccupancy)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.innerWidthReqD ? results.innerWidthReqD.toFixed(1) + " m" : "-"}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.innerLanesD ? results.innerLanesD.toFixed(1) + " lanes" : "-"}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.innerWidthReqE ? results.innerWidthReqE.toFixed(1) + " m" : "-"}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{results.innerLanesE ? results.innerLanesE.toFixed(1) + " lanes" : "-"}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Table: Godavari Riverfront Ghat details */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <Droplet className="w-4 h-4 text-indigo-600" /> Riverfront Ghat Capacity &amp; Overflow Analysis (Goda River Waterfront)
          </CardTitle>
          <CardDescription>
            Safety audit for the Godavari waterfront steps. Checks whether the dry steps area (1.60 Lakh sqm after submerged reductions) is sufficient to hold the concurrent inner zone walking crowd based on a standard 30-minute bathing dwell period.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Ghat Parameter</TableHead>
                <TableHead className="text-right">Physical Value</TableHead>
                <TableHead>Engineering Context &amp; Assumptions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Total River Ghat Area (Nashik Godavari)</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(state.totalGhatArea)} m²</TableCell>
                <TableCell className="text-slate-500">Total mapped concrete river steps surface area</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Adjusted Safe Ghat Area (Dry steps area)</TableCell>
                <TableCell className="text-right font-bold text-indigo-600">{formatNum(results.adjustedGhatArea)} m²</TableCell>
                <TableCell className="text-slate-500">Deducting 10% for submergence hazard and facilities safety margin</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Assumed Pilgrim Dwell Time on Steps</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{state.ghatDwellTime} Mins</TableCell>
                <TableCell className="text-slate-500">Bathing/Snan timeline before exiting core steps area</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Designated Pedestrian Routes Width/Length</TableCell>
                <TableCell className="text-right text-slate-750 font-medium">{state.pedRoutesCount} Routes</TableCell>
                <TableCell className="text-slate-500">15 distinct routes holding walkways ({state.pedRouteWidth}m wide x {state.pedRouteLength}m length)</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Table: Level of Service Ghat Safety Allocations */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Level of Service (LOS) Crowd Densities &amp; Space Allocations
          </CardTitle>
          <CardDescription>
            Comparison of safety parameters and additional dynamic acreage requirements at LOS D vs LOS E crowd levels.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Crowd Level of Service (LOS)</TableHead>
                <TableHead className="text-right">Ghat Holding Cap</TableHead>
                <TableHead className="text-right">Walkways Holding Cap</TableHead>
                <TableHead className="text-right">Existing Holding Cap</TableHead>
                <TableHead className="text-right">Total Holding Supply</TableHead>
                <TableHead className="text-right text-indigo-600">Concurrent Peak Load</TableHead>
                <TableHead className="text-right text-rose-600">Crowd Overflow</TableHead>
                <TableHead className="text-right text-amber-700">Additional Holding Area Req.</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {/* LOS D Row */}
              <TableRow className="bg-rose-500/[0.01]">
                <TableCell className="font-bold text-indigo-600">LOS D (0.93 m²/person)</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.ghatHoldingCapD)}</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.roadHoldingCapD)}</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.existingHoldCapD)}</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.totalHoldingCapacityD)}</TableCell>
                <TableCell className="text-right font-bold text-indigo-600">{formatNum(results.innerConcOccupancy)}</TableCell>
                <TableCell className={`text-right font-bold ${isDOverflow ? "text-rose-600" : "text-emerald-600"}`}>
                  {formatNum(results.overflowD)}
                </TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.holdingAreaRequiredD)} m²</TableCell>
              </TableRow>
              {/* LOS E Row */}
              <TableRow className="bg-emerald-50/[0.01]">
                <TableCell className="font-bold text-indigo-600">LOS E (0.55 m²/person)</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.ghatHoldingCapE)}</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.roadHoldingCapE)}</TableCell>
                <TableCell className="text-right text-slate-500 font-semibold">{formatNum(results.existingHoldCapE)}</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.totalHoldingCapacityE)}</TableCell>
                <TableCell className="text-right font-bold text-indigo-600">{formatNum(results.innerConcOccupancy)}</TableCell>
                <TableCell className={`text-right font-bold ${isEOverflow ? "text-rose-600" : "text-emerald-600"}`}>
                  {formatNum(results.overflowE)}
                </TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.holdingAreaRequiredE)} m²</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tab 4 Detailed Engineering Notes */}
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-5 space-y-4 shadow-sm">
        <h4 className="font-heading text-sm font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Engineering Methodology: Pedestrian Walkways (LOS) &amp; Godavari Ghat Capacities <span className="bg-indigo-100 border border-indigo-200 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded ml-2">IRC:106-1990</span>
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          This panel outlines how pedestrian walkways and holy riverfront bathing ghats are modeled to ensure crowd safety:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Continuous Walkway Levels of Service (LOS):</strong> Pedestrian capacity is governed by <strong>IRC:106-1990</strong>, which defines crowd flow characteristics based on velocity and density:
            <ul className="list-circle pl-5 mt-1 space-y-1">
              <li><code>Level of Service (LOS) D</code>: Highly dense but moving flow. Rated at <strong>43 people/meter/minute (PPM)</strong>. Requires a minimum space of <strong>0.93 sqm per person</strong>. Ensures comfortable walking speed with minor crowding friction.</li>
              <li><code>Level of Service (LOS) E</code>: Critical limit capacity near systemic breakdown. Rated at <strong>56 people/meter/minute (PPM)</strong>. Requires a minimum space of <strong>0.55 sqm per person</strong>. Designates slow, shuffling crowds with significant contact.</li>
            </ul>
          </li>
          <li><strong>Continuous Walkway Width Equations:</strong> Required widths are solved by dividing peak minute pedestrian volumes by standard PPM capacities:
            <code>Required Width = Peak Minute Flow (PPM) / LOS Capacity (43 for D / 56 for E)</code>. Equivalent lanes are calculated at <strong>3.5 meters per lane</strong>.
          </li>
          <li><strong>Godavari Riverfront Ghat Holding Capacities:</strong> Bathe ghat steps are modeled with a <strong>10.0% submergence and amenity reduction factor</strong>:
            <code>Adjusted Ghat Area = Total Ghat Area * 0.90</code>. Holding capacity is calculated as:
            <code>Ghat Holding Capacity = Adjusted Area / Space Standard (0.93 sqm for D / 0.55 sqm for E)</code>.
          </li>
          <li><strong>Ghat Safety &amp; Space Deficits:</strong> The inner core zone crowd occupancy is evaluated against total spatial holdings:
            <code>Overflow = Inner Concurrent Pedestrians - Total Holding Capacity</code>.
            If <code>Overflow &gt; 0</code>, the safety deficit is computed as: 
            <code>Additional Safe Holding Area Required = Overflow * Space Standard</code>.
          </li>
        </ul>
      </div>
    </div>
  );
}
