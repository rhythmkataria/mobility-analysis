import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { BookOpen } from "lucide-react";

export function RoadsTab({ roadSegments }) {
  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Table: Road Database */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Detailed Road Networks carrying capacity (PART-I: Primary Arterials)
          </CardTitle>
          <CardDescription>
            Complete physical database of the 18 main incoming road approaches in Nashik. Measures proposed corridor widths, existing widths, lengths, and design carrying capacities in PCU/hour under standard Indian Roads Congress urban road guidelines.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-12 text-center">No.</TableHead>
                <TableHead>Road Route Description</TableHead>
                <TableHead className="text-right">Route Length</TableHead>
                <TableHead>NMC Administrative Division</TableHead>
                <TableHead className="text-right">Existing Width</TableHead>
                <TableHead className="text-right text-amber-700 font-bold">Proposed Width</TableHead>
                <TableHead className="text-right text-indigo-650 font-bold">Design Capacity (PCU/hr)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {roadSegments.map((r, idx) => (
                <TableRow key={idx}>
                  <TableCell className="text-center font-bold text-slate-400">{r.id}</TableCell>
                  <TableCell className="font-bold text-slate-800">{r.name}</TableCell>
                  <TableCell className="text-right font-semibold text-slate-700">{formatNum(r.length)} m</TableCell>
                  <TableCell><span className="bg-slate-100 border border-slate-200 text-slate-700 font-bold py-0.5 px-2 rounded text-[10px]">{r.division}</span></TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{r.widthExisting} m</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{r.widthProposed} m</TableCell>
                  <TableCell className="text-right font-bold text-indigo-600">{formatNum(r.capPCU)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tab 5 Detailed Engineering Notes */}
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-5 space-y-4 shadow-sm">
        <h4 className="font-heading text-sm font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Engineering Methodology: Primary Arterial carrying capacities &amp; Bottleneck Mitigation <span className="bg-indigo-100 border border-indigo-200 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded ml-2">IRC Guidelines</span>
        </h4>
        <p className="text-xs text-slate-655 leading-relaxed font-medium">
          This panel outlines the carrying capacity thresholds and radial corridor planning standards modeled across Nashik's highway infrastructure:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Physical Route Database:</strong> The model maps 18 major primary arterial segments across Nashik's administrative divisions (Nashik Road, Panchavati, Satpur, Nashik East, New Nashik, Nashik West) to check route constraints during high-density campaigns.
          </li>
          <li><strong>Bottleneck Identification:</strong> Comparison between existing road width and proposed corridor width determines physical constraints. For instance, sections like <strong>Peth Road (Canal to Meher Dham)</strong> require a width expansion from 13m to 23m to absorb peak-hour Shuttle bus loops and private vehicle flows safely.
          </li>
          <li><strong>Design Carrying Capacities:</strong> Maximum capacities are expressed in PCU/hour and are governed by standard Indian Roads Congress carrying capacity benchmarks. Highly optimized multi-lane arterial segments like <strong>Trimbak Road</strong> (Khadkali to Trimbak Naka) are rated for up to <strong>22,400 PCU/hour</strong>, while smaller municipal feeders like <strong>Lam Road</strong> are constrained to <strong>6,400 PCU/hour</strong>.
          </li>
          <li><strong>Evacuation &amp; Emergency Access Planning:</strong> To prevent total gridlock under high-density loads, these segments must maintain dedicated lane cordons. Evacuation planning dictates that arterial roads must serve as unidirectional radial loops, allowing shuttle buses to circulate continuously between the PWD Outer parking rings and the NMC inner drop-off sectors without conflicting traffic streams.
          </li>
        </ul>
      </div>
    </div>
  );
}
