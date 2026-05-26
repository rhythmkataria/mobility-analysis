import React from "react";
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, BarChart, Bar, Legend, PieChart, Pie, Cell } from "recharts";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from "../ui/Table";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "../ui/HoverCard";
import { BookOpen, BarChart3, PieChartIcon, Activity } from "lucide-react";

export function OverviewTab({ state, results, parkingLots }) {
  const formatShort = (val) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    if (val >= 10000000) return (val / 10000000).toFixed(2) + " Cr";
    if (val >= 100000) return (val / 100000).toFixed(2) + " Lakh";
    return val.toFixed(0);
  };

  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  // 1. Chart Data: Accumulation Curve
  const accumulationData = (results.concurrentPilgrimsAtHour || []).map((val, idx) => ({
    time: `${String(idx).padStart(2, "0")}:00`,
    crowd: Math.round(val)
  }));

  // 2. Chart Data: Sector Parking Capacity
  const roads = ["पेठ रोड", "दिंडोरी रोड", "धुळे रोड", "छ. संभाजीनगर रोड", "पुणे रोड 1 रस्तेमार्गे", "मुंबई रोड", "त्र्यंबकेश्वर रोड", "गंगापूर रोड"];
  const parkingData = roads.map(r => {
    let pwd = 0;
    let nmc = 0;
    parkingLots.forEach(p => {
      if (p.road === r) {
        if (p.type === "PWD") pwd += p.ecs;
        else nmc += p.ecs;
      }
    });
    return {
      name: r.split(" ")[0],
      "PWD (Outer)": pwd,
      "NMC (Middle/Inner)": nmc
    };
  });

  // 3. Chart Data: Modal Splits
  const modalData = [
    { name: "Train", value: parseFloat((state.splitInboundTrain * 100).toFixed(1)), color: "#4f46e5" },
    { name: "Air", value: parseFloat((state.splitInboundAir * 100).toFixed(1)), color: "#0891b2" },
    { name: "Buses", value: parseFloat((state.splitInboundBus * 100).toFixed(1)), color: "#d97706" },
    { name: "Cars", value: parseFloat((state.splitInboundCar * 100).toFixed(1)), color: "#059669" },
    { name: "2W", value: parseFloat((state.splitInbound2W * 100).toFixed(1)), color: "#e11d48" },
    { name: "Walk", value: parseFloat((state.splitInboundWalk * 100).toFixed(1)), color: "#64748b" }
  ];

  // Inbound table rows
  const inboundRows = [
    { mode: "Train", split: state.splitInboundTrain, people: results.dailyTrain, peakPeople: results.hourlyTrain, vehicles: results.hourlyTrainVeh, cap: state.capTrain },
    { mode: "Air", split: state.splitInboundAir, people: results.dailyAir, peakPeople: results.hourlyAir, vehicles: results.hourlyAirVeh, cap: state.capAir },
    { mode: "Buses", split: state.splitInboundBus, people: results.dailyBus, peakPeople: results.hourlyBus, vehicles: results.hourlyBusVeh, cap: state.capBus },
    { mode: "Cars", split: state.splitInboundCar, people: results.dailyCar, peakPeople: results.hourlyCar, vehicles: results.hourlyCarVeh, cap: state.capCar },
    { mode: "2W", split: state.splitInbound2W, people: results.daily2W, peakPeople: results.hourly2W, vehicles: results.hourly2WVeh, cap: state.cap2W },
    { mode: "Walk (to Shuttle)", split: state.splitInboundWalk, people: results.dailyWalk, peakPeople: results.hourlyWalk, vehicles: results.hourlyWalkVeh, cap: 7 }
  ];

  return (
    <div className="space-y-6">
      {/* 24-Hour line chart panel */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
          <div>
            <HoverCard>
              <HoverCardTrigger className="cursor-help font-heading text-sm font-bold text-slate-800 hover:text-amber-600 border-b border-dashed border-slate-400 flex items-center gap-2">
                <Activity className="w-4 h-4 text-amber-600" /> 24-Hour Periodic Crowd Accumulation Curve
              </HoverCardTrigger>
              <HoverCardContent className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                <h5 className="font-bold text-xs text-amber-600">Crowd Accumulation Calculations</h5>
                <p className="text-[10px] text-slate-500 leading-relaxed">
                  Solves for cumulative pilgrim volume present inside boundaries:
                  <br/><code>A(t) = A(t-1) + Inflow(t) - Outflow(t)</code>.
                  <br/>Inflows are derived from a 24-hour surge matrix, while outflows represents a 6-hour sliding dwell window clearance.
                </p>
              </HoverCardContent>
            </HoverCard>
            <CardDescription className="mt-1">
              Temporal Inflow Accumulation over Dwell Window (D = {state.arrivalWindow} Hrs)
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="p-4 h-[280px]">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={accumulationData} margin={{ top: 10, right: 10, left: 10, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="time" stroke="#64748b" fontSize={9} />
              <YAxis stroke="#64748b" fontSize={9} tickFormatter={(val) => formatShort(val)} />
              <Tooltip
                contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "6px" }}
                labelStyle={{ color: "#475569", fontSize: "10px", fontWeight: "bold" }}
                itemStyle={{ color: "#d97706", fontSize: "10px" }}
              />
              <Line type="monotone" dataKey="crowd" name="Concurrent Load" stroke="#d97706" strokeWidth={2.5} activeDot={{ r: 6 }} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Grid: Bar chart + Doughnut chart */}
      <div className="grid grid-cols-2 gap-4">
        {/* Parking Capacities */}
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-4 h-4 text-indigo-600" /> Parking ECS Capacities by Sector approach
            </CardTitle>
            <CardDescription>PWD (Outer) vs NMC (Middle/Inner)</CardDescription>
          </CardHeader>
          <CardContent className="p-4 h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={parkingData} margin={{ top: 10, right: 5, left: -10, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis dataKey="name" stroke="#64748b" fontSize={8} />
                <YAxis stroke="#64748b" fontSize={8} />
                <Tooltip contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "10px" }} />
                <Legend wrapperStyle={{ fontSize: 9 }} />
                <Bar dataKey="PWD (Outer)" fill="#4f46e5" radius={[4, 4, 0, 0]} />
                <Bar dataKey="NMC (Middle/Inner)" fill="#d97706" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Modal Splits */}
        <Card className="border-slate-200 bg-white shadow-sm">
          <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <PieChartIcon className="w-4 h-4 text-indigo-600" /> Inbound Pilgrim Modal Split
            </CardTitle>
            <CardDescription>Share of Incoming Travel Modes</CardDescription>
          </CardHeader>
          <CardContent className="p-4 h-[240px] flex items-center justify-between">
            <div className="w-[50%] h-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={modalData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {modalData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip contentStyle={{ backgroundColor: "#ffffff", border: "1px solid #cbd5e1", borderRadius: "6px", fontSize: "10px" }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
            {/* Custom Legend */}
            <div className="w-[45%] space-y-1.5 pr-2">
              {modalData.map((m, idx) => (
                <div key={idx} className="flex items-center justify-between text-[10px] font-semibold text-slate-700 font-medium">
                  <div className="flex items-center gap-2">
                    <div className="w-2.5 h-2.5 rounded" style={{ backgroundColor: m.color }} />
                    <span>{m.name}</span>
                  </div>
                  <span className="text-slate-500 font-bold">{m.value}%</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Table: Inbound splits */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Inbound Splits &amp; Flow Breakdown (Part I - Pilgrim Inflow)
          </CardTitle>
          <CardDescription>
            Daily and peak hour pilgrim flows calculated by applying the Time-of-Day bi-modal surge peak (7.33% per hour) to the single-day footfall share (17%). Inflow volumes are divided by standard vehicle occupancies to obtain required dynamic vehicular counts per hour.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incoming Mode</TableHead>
                <TableHead className="text-right">Modal Split (%)</TableHead>
                <TableHead className="w-28"></TableHead>
                <TableHead className="text-right">Daily Load (Pilgrims)</TableHead>
                <TableHead className="text-right">Vehicle Occupancy</TableHead>
                <TableHead className="text-right text-amber-700">Peak Hour People</TableHead>
                <TableHead className="text-right text-indigo-600">Vehicles/hr (Peak)</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {inboundRows.map((r, idx) => (
                <TableRow key={idx}>
                  <TableCell className="font-bold text-slate-800">{r.mode}</TableCell>
                  <TableCell className="text-right font-bold text-slate-700">{(r.split * 100).toFixed(1)}%</TableCell>
                  <TableCell>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 border border-slate-200 overflow-hidden">
                      <div className="bg-amber-600 h-full rounded-full" style={{ width: `${r.split * 100}%` }}></div>
                    </div>
                  </TableCell>
                  <TableCell className="text-right font-bold text-slate-800">{formatNum(r.people)}</TableCell>
                  <TableCell className="text-right text-slate-500 font-medium">{formatNum(r.cap)}</TableCell>
                  <TableCell className="text-right font-bold text-amber-600">{formatNum(r.peakPeople)}</TableCell>
                  <TableCell className="text-right font-bold text-indigo-600">{r.vehicles.toFixed(1)}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Table: Staging Demands */}
      <Card className="border-slate-200 bg-white shadow-sm">
        <CardHeader className="p-4 border-b border-slate-100 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-800">
            Outer Parking Transit Demands &amp; Instant Occupancy Stock (Arrival window overlap)
          </CardTitle>
          <CardDescription>
            Dynamic stock representing the concurrent volume of vehicles and pedestrians accumulating inside municipal boundaries at any given instant. Computed numerically as: <code>Concurrent Stock = Hourly Inflow * Dwell Window (D = {state.arrivalWindow} Hrs)</code>.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-4">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Parameters / Travel Component</TableHead>
                <TableHead className="text-right text-amber-700">Concurrent Units Present (T = {state.arrivalWindow} Hrs)</TableHead>
                <TableHead>Calculated Context</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Concurrent Cars / SUVs</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.concCars)}</TableCell>
                <TableCell className="text-slate-500">All private cars holding long-stay park at PWD lots</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Concurrent 2-Wheelers (2W)</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.conc2W)}</TableCell>
                <TableCell className="text-slate-500">Standard passenger two-wheelers parked in sectors</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Concurrent Buses (Buses &amp; Inter-city Shuttles)</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.concBuses)}</TableCell>
                <TableCell className="text-slate-500">Carrier buses arriving from outskirts of town</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Concurrent Trains</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{results.concTrains ? results.concTrains.toFixed(1) : "-"}</TableCell>
                <TableCell className="text-slate-500">Trains operating in central single-track Nashik Road routes</TableCell>
              </TableRow>
              <TableRow>
                <TableCell className="font-bold text-slate-800">Concurrent Walking Pilgrims (Pad yatra/Palki)</TableCell>
                <TableCell className="text-right font-bold text-slate-700">{formatNum(results.concPed)}</TableCell>
                <TableCell className="text-slate-500">Pilgrims entering town walking on pedestrian highways</TableCell>
              </TableRow>
              <TableRow className="bg-amber-500/[0.03] font-semibold border-t border-amber-500/10">
                <TableCell className="font-bold text-amber-700">Total Concurrent Footfall (at a time in city)</TableCell>
                <TableCell className="text-right font-extrabold text-amber-700 text-sm">{formatShort(results.concFootfall)}</TableCell>
                <TableCell className="text-amber-700/80">Total pilgrim dynamic occupancy at core zones</TableCell>
              </TableRow>
              <TableRow className="bg-indigo-500/[0.03] font-semibold border-t border-indigo-500/10">
                <TableCell className="font-bold text-indigo-600">Total Concurrent Vehicles Stock</TableCell>
                <TableCell className="text-right font-extrabold text-indigo-600 text-sm">{formatNum(results.concVehicles)}</TableCell>
                <TableCell className="text-indigo-600/80">Instant stock of vehicles parked inside boundaries</TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Tab 1 Detailed Engineering Methodology & Mathematical Explanations */}
      <div className="bg-indigo-50/60 border border-indigo-100 rounded-lg p-5 space-y-4 shadow-sm">
        <h4 className="font-heading text-sm font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-4 h-4 text-indigo-600" /> Engineering Methodology: Inbound Demographics &amp; Temporal Accumulation <span className="bg-indigo-100 border border-indigo-200 text-indigo-700 text-[9px] font-bold px-2 py-0.5 rounded ml-2">SPA New Delhi Study</span>
        </h4>
        <p className="text-xs text-slate-600 leading-relaxed font-medium">
          This section outlines the core calculations governing pilgrim footfalls, bi-modal arrival distributions, and rolling temporal accumulation hubs:
        </p>
        <ul className="list-disc pl-5 text-xs text-slate-700 space-y-2 leading-relaxed">
          <li><strong>Dynamic Rolling Accumulation Equation:</strong> Standard static models apply a flat-rate average inflow (such as a uniform 8.33% per hour), which systematically under-designs terminals. This system utilizes a rolling numerical accumulation engine: 
            <code className="bg-slate-100 border border-slate-200 py-0.5 px-1.5 rounded ml-1 text-amber-700 font-semibold">A(t) = A(t-1) + Inflow(t) - Outflow(t)</code>,
            where the inflow rate <code>Inflow(t)</code> is determined dynamically from the 24-hour Time-of-Day surge profile, and outflow is tracked over a sliding <strong>Dwell Window (D)</strong> (defaulting to 6 hours).
          </li>
          <li><strong>Pre-Dawn Holy Surge Peak:</strong> Derived from empirical studies of Mass Gatherings (e.g., Allahabad &amp; Nashik Kumbh Melas), arrival rates scale to a bi-modal peak. The primary surge occurs during the pre-dawn holy hours (03:00 - 06:00) at <strong>7.33% of the daily crowd per hour</strong>, while the secondary peak occurs in the evening (15:00 - 18:00) at <strong>6.67% per hour</strong>.
          </li>
          <li><strong>Maximum Concurrent Crowd Load:</strong> The 6-hour dwell buffer causes inflows to compound, loading exactly <strong>25.0% of the entire daily footfall concurrently</strong> inside inner municipal boundaries. For a Peak Shahi Snan crowd of 1.36 Crore, this results in an instantaneous presence of <strong>34.0 Lakh concurrent pilgrims</strong> requiring simultaneous services.
          </li>
          <li><strong>Vehicular Hourly Inflow Conversion:</strong> Hourly passenger arrivals per mode are divided by standard vehicle occupancies to establish design flows:
            <code>Vehicles per Hour = Inbound Hourly Pilgrims / Standard Occupancy</code>. Standard capacities are modeled as: <strong>Train: 6,000 pilgrims</strong>, <strong>Bus: 50</strong>, <strong>Private Car: 6</strong>, and <strong>Two-Wheeler: 2</strong>.
          </li>
        </ul>
      </div>
    </div>
  );
}
