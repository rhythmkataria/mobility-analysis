import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "../ui/HoverCard";
import { BookOpen, ParkingSquare, Landmark } from "lucide-react";

export function ParkingTab({ results, parkingLots }) {
  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  const isGapSurplus = (results.landAcresGap || 0) >= 0;

  return (
    <div className="space-y-6">
      {/* Table: Required Outer ECS */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Required Outer Parking Bays Breakdown (ECS Required)
          </CardTitle>
          <CardDescription>
            Outer Ring parking bay requirements measured in Equivalent Car Spaces (ECS). Sums the concurrent inbound vehicles present (buses * 2.5, cars * 1.0, 2W * 0.25) and the staging bays required for internal transit shuttles during their respective dwell and boarding periods.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle Mode</TableHead>
                <TableHead className="text-right">Inbound Units Stock</TableHead>
                <TableHead className="text-right">Inbound ECS Req</TableHead>
                <TableHead className="text-right">Internal Transit Dwell ECS</TableHead>
                <TableHead className="text-right text-amber-700">Total Required Parking (ECS)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Buses</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.concBuses)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.reqEcsBuses)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.internalShuttleEcs)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.reqEcsBuses + results.internalShuttleEcs)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Cars / SUVs</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.concCars)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.reqEcsCars)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.internalCarEcs)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.reqEcsCars + results.internalCarEcs)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">2-Wheelers (2W)</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.conc2W)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.reqEcs2W)}</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.internal2WEcs)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.reqEcs2W + results.internal2WEcs)}</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Autos / IPT Shuttles</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">-</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">-</TableCell>
                <TableCell className="text-right text-slate-600 font-medium">{formatNum(results.internalAutoEcs)}</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{formatNum(results.internalAutoEcs)}</TableCell>
              </TableRow>
              <TableRow className="bg-amber-500/[0.03] border-t border-amber-200/60">
                <TableCell className="font-bold text-amber-800">Staging Subtotal (raw)</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.concBuses + results.concCars + results.conc2W)}</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.reqEcsTotalInbound)}</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.reqEcsTotalInternalBaysRaw)}</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.reqEcsTotalInbound + results.reqEcsTotalInternalBaysRaw)}</TableCell>
              </TableRow>
              <TableRow className="bg-orange-50 border-t border-orange-200">
                <TableCell className="font-semibold text-orange-700 italic text-xs">+ 20% Staging Safety Buffer</TableCell>
                <TableCell className="text-right text-orange-600 font-semibold">—</TableCell>
                <TableCell className="text-right text-orange-600 font-semibold">—</TableCell>
                <TableCell className="text-right text-orange-600 font-semibold">+{formatNum(results.stagingBufferEcs)}</TableCell>
                <TableCell className="text-right text-orange-600 font-semibold">+{formatNum(results.stagingBufferEcs)}</TableCell>
              </TableRow>
              <TableRow className="bg-amber-500/[0.08] font-bold border-t-2 border-amber-500/30">
                <TableCell className="font-bold text-amber-700">Grand Total ECS Required</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.concBuses + results.concCars + results.conc2W)}</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.reqEcsTotalInbound)}</TableCell>
                <TableCell className="text-right text-amber-700 font-extrabold">{formatNum(results.reqEcsTotalInternalBays)}</TableCell>
                <TableCell className="text-right text-amber-700 text-sm font-extrabold">{formatNum(results.grandTotalEcsRequired)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* KPI Grid parking info */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="border-slate-200 bg-slate-50 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-center space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Grand Total ECS Required</span>
            <span className="text-xl font-heading font-bold text-amber-600">{formatNum(results.grandTotalEcsRequired)} ECS</span>
          </CardContent>
        </Card>
        <Card className="border-slate-200 bg-slate-50 shadow-sm">
          <CardContent className="p-4 flex flex-col justify-center space-y-1">
            <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Actual Outer Parking ECS Provided</span>
            <span className="text-xl font-heading font-bold text-indigo-650">{formatNum(results.providedOuterEcs)} ECS</span>
          </CardContent>
        </Card>
      </div>

      {/* Table: Upgraded Statutory Land Requirements */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <Landmark className="w-4 h-4 text-indigo-600" /> Statutory Physical Land Allocation (Acreage) Requirements
          </CardTitle>
          <CardDescription>
            Gross land acreage requirements utilizing geometric space planning indices authorized by the Indian Roads Congress (IRC:SP:12-2015) and National Building Code (NBC) of India. Translates vehicle numbers to exact land sizes.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Vehicle Classification Category</TableHead>
                <TableHead className="text-right">Baseline Vehicle Volume (Daily)</TableHead>
                <TableHead className="text-right">Statutory Gross Footprint per LMV/HMV</TableHead>
                <TableHead className="text-right">Total Required Footprint (sqm)</TableHead>
                <TableHead className="text-right text-amber-700">Dynamic Land Required</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Cars / Private SUVs (4W)</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.dailyCarVeh)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">32 sqm / car</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.landAreaCarSqm)} m²</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.landCarAcres ? results.landCarAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Two-Wheelers (2W)</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.daily2WVeh)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">3 sqm / vehicle</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.landArea2WSqm)} m²</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.land2WAcres ? results.land2WAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Buses / Inter-city Shuttles (Holding Pool)</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.dailyBusVeh)}</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">75 sqm / bus</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.landAreaBusSqm)} m²</TableCell>
                <TableCell className="text-right font-bold text-amber-600">{results.landBusAcres ? results.landBusAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow className="bg-slate-50">
                <TableCell className="font-bold text-slate-800">Subtotal Dynamic Vehicle Footprint</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right text-slate-700 font-semibold">{formatNum(results.landAreaSubtotalSqm)} m²</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{results.landSubtotalAcres ? results.landSubtotalAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Contingency / Toll / Circulation Margins</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">10% Margin</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right text-slate-500 font-medium">{formatNum(results.landAreaContingencySqm)} m²</TableCell>
                <TableCell className="text-right font-bold text-slate-600">{results.landContingencyAcres ? results.landContingencyAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow className="bg-amber-500/[0.03] font-bold border-t border-amber-500/10">
                <TableCell className="font-bold text-amber-700">TOTAL STATIC MASTER FOOTPRINT</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right text-amber-700">{formatNum(results.landAreaTotalSqm)} m²</TableCell>
                <TableCell className="text-right text-amber-700 text-sm font-extrabold">{results.landTotalAcres ? results.landTotalAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow className="bg-indigo-500/[0.03] font-bold border-t border-indigo-500/10">
                <TableCell className="font-bold text-indigo-650">ACTUAL LAND AREA PROVIDED (Outer PWD/NMC)</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right text-indigo-655 text-sm font-extrabold">{results.providedOuterAcres ? results.providedOuterAcres.toFixed(2) : "-"} Acres</TableCell>
              </TableRow>
              <TableRow className="bg-slate-100 font-bold border-t border-slate-200">
                <TableCell className="font-bold text-slate-800">NET LAND ACQUISITION SURPLUS / DEFICIT GAP</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className="text-right">—</TableCell>
                <TableCell className={`text-right text-sm font-extrabold ${isGapSurplus ? "text-emerald-600" : "text-rose-600"}`}>
                  {results.landAcresGap ? results.landAcresGap.toFixed(2) : "-"} Acres
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Table: Detailed Database of 25 Lots */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
            <ParkingSquare className="w-4 h-4 text-indigo-600" /> Detailed Database: 25 Designated Kumbh Parking Lots
          </CardTitle>
          <CardDescription>Complete physical allocation of outer, middle, and inner parking locations across Nashik approach sectors</CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Sectors / Approach Route</TableHead>
                <TableHead>Classification Layer</TableHead>
                <TableHead>Designated Site Name</TableHead>
                <TableHead className="text-right">Area (Hectares)</TableHead>
                <TableHead className="text-right text-amber-700">ECS Carrying Capacity</TableHead>
                <TableHead>Agency</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {parkingLots.map((p, idx) => (
                <TableRow key={idx}>
                  <TableCell><span className="bg-slate-100 border border-slate-200 text-slate-700 font-bold py-0.5 px-2 rounded text-[10px]">{p.road}</span></TableCell>
                  <TableCell className="font-bold text-slate-500 text-[10px]">{p.layer}</TableCell>
                  <TableCell className="font-bold text-slate-900">{p.name}</TableCell>
                  <TableCell className="text-right font-semibold text-slate-700">{p.area.toFixed(2)}</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{formatNum(p.ecs)}</TableCell>
                  <TableCell>
                    <span className={`inline-block text-[9px] font-bold px-1.5 py-0.5 rounded border ${
                      p.type === "PWD" 
                        ? "bg-indigo-100 text-indigo-700 border-indigo-200" 
                        : "bg-amber-100 text-amber-700 border-amber-200"
                    }`}>
                      {p.type}
                    </span>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tab 3 Detailed Engineering Notes */}
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-5 space-y-4 shadow-sm">
        <h4 className="font-heading text-sm font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Engineering Methodology: Equivalent Car Spaces (ECS) &amp; Statutory Land Acreage <span className="bg-indigo-100 border border-indigo-200 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded ml-2">IRC:SP:12-2015 &amp; NBC 2016</span>
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          This panel outlines the dynamic land calculations and standardized parking metrics used to model the Outer Ring Park-and-Ride hubs:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Equivalent Car Space (ECS) Metrics:</strong> Parking dimensions are normalized into standard Equivalent Car Spaces (ECS) to simplify spatial allocations:
            <ul className="list-circle pl-5 mt-1 space-y-1">
              <li><code>Cars / SUVs: 1.0 ECS</code> (Standard baseline space unit)</li>
              <li><code>Heavy Commercial Buses: 2.5 ECS</code> (Reflects larger footprints and clearance sweeps)</li>
              <li><code>Two-Wheelers (2W): 0.25 ECS</code> (Models side-by-side grouped parking bays)</li>
            </ul>
          </li>
          <li><strong>Upgraded Statutory Land Footprints:</strong> Simple net slot allocations (e.g., 12.5 sqm/car) fail to account for circulation loops, toll plazas, ticketing booths, structural columns, and emergency access. This system applies statutory gross spatial standards derived from the <strong>Indian Roads Congress (IRC:SP:12-2015)</strong> and the <strong>National Building Code (NBC) of India (2016)</strong>:
            <code>Cars: 32 sqm/vehicle</code>, <code>Two-Wheelers: 3 sqm/vehicle</code>, and <code>Buses: 75 sqm/vehicle</code>.
          </li>
          <li><strong>Dynamic Acreage Equation &amp; Contingency:</strong> Land footprint calculations accumulate daily volumes and apply a <strong>10.0% statutory contingency margin</strong>:
            <code>Total land area (sqm) = Subtotal vehicle sqm * 1.10</code>. This is dynamically converted to Acres (division by <code>4046.86</code>).
          </li>
          <li><strong>Systemic Security Status Alerts:</strong> Land capacity constraints trigger real-time, legally sound alerts:
            <ul className="list-circle pl-5 mt-1 space-y-1">
              <li><code>OPTIMAL_OPERATIONS</code> (Total Acreage &lt; 2,500 Acres): The existing 2,900 Acres of outer parking space comfortably absorbs the crowd.</li>
              <li><code>HIGH_DENSITY_WARNING</code> (2,500 - 3,500 Acres): Parking lots are reaching extreme density thresholds. Activates corridor traffic restrictions.</li>
              <li><code>CRITICAL_GRIDLOCK</code> (Total Acreage &gt; 3,500 Acres): Dynamic land footprint exceeds critical safety margins. Triggers a mandatory systemic alert requiring radical decentralized park-and-ride reallocation.</li>
            </ul>
          </li>
        </ul>
      </div>
    </div>
  );
}
