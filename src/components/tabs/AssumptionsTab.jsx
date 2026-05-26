import React, { useState, useEffect } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { Slider } from "../ui/Slider";
import { Alert, AlertDescription } from "../ui/Alert";
import { BookOpen, Calculator, Scale, Save, RotateCcw, AlertTriangle, CheckCircle, HelpCircle, ArrowRight, Bookmark, Activity, Footprints } from "lucide-react";

export function AssumptionsTab({ state, setState, results, onPresetChange }) {
  const [scenarioName, setScenarioName] = useState("");
  const [savedScenarios, setSavedScenarios] = useState([]);
  const [activeScenarioName, setActiveScenarioName] = useState("Default Excel Baseline");

  // Load saved scenarios from localStorage
  useEffect(() => {
    const saved = localStorage.getItem("kumbh_mobility_scenarios");
    if (saved) {
      setSavedScenarios(JSON.parse(saved));
    } else {
      // Seed with initial presets
      const defaultPresets = [
        {
          name: "Default Excel Baseline",
          description: "Default Shahi Snan peak day settings (14.96 Lakh peak hourly influx, 16 hrs operations).",
          state: { ...state }
        },
        {
          name: "Normal Day Campaign",
          description: "Standard crowd days with voluntary resident restrictions relaxed.",
          state: {
            ...state,
            totalFootfall: 30000000,
            peakLoadFactor: 0.05,
            peakDayFootfallPct: 0.10
          }
        }
      ];
      localStorage.setItem("kumbh_mobility_scenarios", JSON.stringify(defaultPresets));
      setSavedScenarios(defaultPresets);
    }
  }, []);

  const handleSaveScenario = () => {
    if (!scenarioName.trim()) return;
    
    const newScenario = {
      name: scenarioName,
      description: `Custom Scenario saved at ${new Date().toLocaleTimeString()}`,
      state: { ...state }
    };
    
    const nextScenarios = [...savedScenarios.filter(s => s.name !== scenarioName), newScenario];
    setSavedScenarios(nextScenarios);
    localStorage.setItem("kumbh_mobility_scenarios", JSON.stringify(nextScenarios));
    setActiveScenarioName(scenarioName);
    setScenarioName("");
    alert(`Scenario "${scenarioName}" saved successfully!`);
  };

  const handleLoadScenario = (name) => {
    const found = savedScenarios.find(s => s.name === name);
    if (found) {
      setState(found.state);
      setActiveScenarioName(name);
    }
  };

  const handleResetToDefault = () => {
    const defaultState = {
      totalFootfall: 80000000,
      peakLoadFactor: 0.10,
      peakDayFootfallPct: 0.17,
      splitInboundTrain: 0.10,
      splitInboundAir: 0.001,
      splitInboundBus: 0.365,
      splitInboundCar: 0.444,
      splitInbound2W: 0.05,
      splitInboundWalk: 0.04,
      capTrain: 6000,
      capAir: 150,
      capBus: 50,
      capCar: 6,
      cap2W: 2,
      capWalk: 1,
      capLocalShuttle: 3,
      operationalHours: 16,
      arrivalWindow: 8,
      dwellTimeInbound: 8,
      splitInternalShuttle: 0.50,
      splitInternalAuto: 0.15,
      splitInternalCar: 0.10,
      splitInternal2W: 0.11,
      splitInternalWalk: 0.12,
      splitInternalOther: 0.02,
      dwellInternalShuttle: 2.0,
      dwellInternalAuto: 1.5,
      dwellInternalCar: 1.5,
      dwellInternal2W: 1.5,
      dwellInternalOther: 1.0,
      residentPopulation: 2300000,
      residentTripRate: 1.29,
      residentReductionFactor: 0.40,
      residentOpsHours: 14,
      splitResident2W: 0.54,
      splitResidentAuto: 0.27,
      splitResidentCar: 0.06,
      splitResidentWalk: 0.11,
      splitResidentOther: 0.02,
      dwellResidentAuto: 2.0,
      dwellResidentCar: 2.0,
      dwellResident2W: 2.0,
      dwellResidentOther: 1.0,
      parkedFractionResident: 0.30,
      parkedFractionPilgrim: 0.10,
      totalGhatArea: 178040,
      ghatReducingFactor: 0.10,
      ghatDwellTime: 35,
      pedRoutesCount: 15,
      pedRouteWidth: 9.0,
      pedRouteLength: 2800,
      existingHoldingArea: 884764,
      holdingAdjustmentFactor: 0.15
    };
    setState(defaultState);
    setActiveScenarioName("Default Excel Baseline");
    alert("Reset to Excel default planning constants successful!");
  };

  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  const isOuterSurplus = results.outerParkingGap >= 0;

  return (
    <div className="space-y-6 pb-12">
      {/* Scenario Planning Control Deck */}
      <Card className="border-slate-350 bg-white shadow-md overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-200 bg-slate-50/50 flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Bookmark className="w-5 h-5 text-indigo-600" /> Assumptions &amp; Scenario Planning Manager
            </CardTitle>
            <CardDescription className="text-xs">Save custom parameters, compare options, and recall standard blueprints</CardDescription>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleResetToDefault}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 bg-white text-xs font-bold hover:bg-slate-50 hover:text-slate-900 transition-all shadow-sm"
            >
              <RotateCcw className="w-3.5 h-3.5" /> Reset to Excel Default
            </button>
          </div>
        </CardHeader>
        <CardContent className="p-5">
          <div className="grid grid-cols-2 gap-6">
            {/* Load Scenarios */}
            <div className="space-y-2 border-r border-slate-200 pr-6">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Active Scenario Profile</label>
              <select
                value={activeScenarioName}
                onChange={(e) => handleLoadScenario(e.target.value)}
                className="w-full text-xs p-2 rounded-lg border border-slate-300 bg-white font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
              >
                {savedScenarios.map((s, idx) => (
                  <option key={idx} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </select>
              <p className="text-[10px] text-slate-500 leading-relaxed italic bg-slate-50 p-2 rounded border border-slate-200">
                Active Scenario: <strong>{activeScenarioName}</strong>. Slide any of the parameters below to customize this scenario.
              </p>
            </div>

            {/* Save New Scenario */}
            <div className="space-y-2 flex flex-col justify-end">
              <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest block">Save Current Configuration</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="Enter scenario name (e.g. Rainy Day Plan)..."
                  value={scenarioName}
                  onChange={(e) => setScenarioName(e.target.value)}
                  className="flex-1 text-xs p-2 rounded-lg border border-slate-300 bg-white font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                />
                <button
                  onClick={handleSaveScenario}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-all shadow-sm"
                >
                  <Save className="w-3.5 h-3.5" /> Save Layout
                </button>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* CORE PARKING ECS RESULTS PANEL - HIGHLIGHTED AS PRIMARY CALCULATIONS */}
      <div className="grid grid-cols-2 gap-4">
        {/* OUTER PARKINGS SCORECARD */}
        <Card className={`border border-slate-350 bg-white shadow-sm overflow-hidden ${isOuterSurplus ? "border-emerald-350" : "border-rose-350"}`}>
          <CardHeader className="p-4 border-b border-slate-200 bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-slate-800 flex items-center justify-between">
              <span>OUTER PARK-AND-RIDE CALCULATIONS</span>
              <span className={`inline-flex items-center text-[9px] font-bold px-2 py-0.5 rounded border ${isOuterSurplus ? "bg-emerald-100 text-emerald-700 border-emerald-250" : "bg-rose-100 text-rose-700 border-rose-250 animate-pulse"}`}>
                {isOuterSurplus ? "Surplus Cap" : "Systemic Deficit"}
              </span>
            </CardTitle>
            <CardDescription className="text-[10px]">Interception hubs at city borders (PWD lots)</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-3 gap-2">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Demand ECS</span>
                <span className="text-base font-heading font-extrabold text-amber-600">{formatNum(results.grandTotalEcsRequired)}</span>
              </div>
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Supply Provided</span>
                <span className="text-base font-heading font-extrabold text-indigo-650">{formatNum(results.providedOuterEcs)}</span>
              </div>
              <div className={`p-2.5 rounded-lg border text-center font-bold ${isOuterSurplus ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-rose-50 border-rose-200 text-rose-700"}`}>
                <span className="text-[9px] uppercase font-bold tracking-wider block">Gap Capacity</span>
                <span className="text-base font-heading font-extrabold">{isOuterSurplus ? "+" : ""}{formatNum(results.outerParkingGap)}</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded border border-slate-200">
              <strong>Calculation Logic:</strong> Accumulates peak hour inbound units over the stay window ($T = {state.dwellTimeInbound}$ Hrs) and converts to Equivalent Car Spaces (ECS): 
              <code>ECS = (Buses × 2.5) + (Cars × 1.0) + (2W × 0.25)</code>.
            </p>
          </CardContent>
        </Card>

        {/* INNER SHUTTLES/IPT PARKINGS SCORECARD */}
        <Card className="border border-slate-350 bg-white shadow-sm overflow-hidden border-indigo-350">
          <CardHeader className="p-4 border-b border-slate-200 bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-slate-800">
              INNER TRANSIT TERMINALS CALCULATIONS
            </CardTitle>
            <CardDescription className="text-[10px]">Boarding bays &amp; turnaround spaces at drop-off zones</CardDescription>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-slate-50 p-2.5 rounded-lg border border-slate-200 text-center">
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Inner Bays Required</span>
                <span className="text-base font-heading font-extrabold text-indigo-650">{formatNum(results.internalShuttleBays + results.internalAutoBays + results.internalCarBays + results.internal2WBays + results.internalOtherBays, 1)} Bays</span>
              </div>
              <div className="bg-amber-50 p-2.5 rounded-lg border border-amber-200 text-center">
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">ECS Equivalents (incl. 20% buffer)</span>
                <span className="text-base font-heading font-extrabold text-amber-600">{formatNum(results.reqEcsTotalInternalBays)} ECS</span>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="bg-slate-50 p-2 rounded border border-slate-200">
                <span className="text-[9px] text-slate-500 uppercase font-bold tracking-wider block">Raw Staging ECS</span>
                <span className="text-sm font-bold text-slate-700">{formatNum(results.reqEcsTotalInternalBaysRaw)} ECS</span>
              </div>
              <div className="bg-orange-50 p-2 rounded border border-orange-200">
                <span className="text-[9px] text-orange-600 uppercase font-bold tracking-wider block">+20% Safety Buffer</span>
                <span className="text-sm font-bold text-orange-600">+{formatNum(results.stagingBufferEcs)} ECS</span>
              </div>
            </div>
            <p className="text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2.5 rounded border border-slate-200">
              <strong>Calculation Logic:</strong> Sizes passenger boarding bays at inner drop-offs: 
              <code>Required Bays = Peak Hour Vehicles × Boarding Dwell Time (e.g. 15 mins for Shuttle Bus, 5 mins for Autos)</code>. 
              Bays are converted to ECS using standard space multipliers, then a <strong>20% safety buffer</strong> is added to account for queue overflow, operational variance, and peak surge contingency.
            </p>
          </CardContent>
        </Card>
      </div>

      {/* DYNAMIC MASTER ASSUMPTIONS INTERACTIVE CALCULATOR SHEETS */}
      <Card className="border border-slate-350 bg-white shadow-sm overflow-hidden">
        <CardHeader className="p-5 border-b border-slate-200 bg-slate-50/50">
          <CardTitle className="text-xs font-bold text-slate-900 flex items-center gap-2">
            <Calculator className="w-5 h-5 text-indigo-650" /> Interactive Parameter Sizing &amp; Educational Guide
          </CardTitle>
          <CardDescription className="text-xs">Adjust parameters below to see the instant live impact on the carrying capacities and ECS parking stocks</CardDescription>
        </CardHeader>
        <CardContent className="p-5 space-y-6">

          {/* PARAMETER SECTION 1: INBOUND CAMPAIGN TIMINGS & SURGES */}
          <div className="space-y-4">
            <h4 className="font-heading text-xs font-bold text-amber-700 uppercase tracking-widest border-b border-slate-250 pb-1 flex items-center gap-1.5">
              <Activity className="w-4 h-4" /> Part A: Inbound Campaign Timings &amp; Containment Windows
            </h4>

            {/* Parameter: Operational Hours */}
            <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-slate-200 hover:shadow-md transition-all">
              <div className="col-span-4 space-y-1 pr-2">
                <span className="text-xs font-bold text-slate-800">Operational Transit Cycle</span>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 block w-max font-semibold">Default: 16 Hrs</span>
              </div>
              <div className="col-span-3 space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded">
                  <span>Current:</span>
                  <span>{state.operationalHours} Hrs</span>
                </div>
                <Slider
                  min={8}
                  max={24}
                  step={1}
                  value={[state.operationalHours]}
                  onValueChange={([val]) => setState({ ...state, operationalHours: val })}
                />
              </div>
              <div className="col-span-5 text-[10px] text-slate-550 leading-relaxed pl-2 border-l border-slate-200 space-y-1">
                <div><strong>Why it is needed:</strong> Sets the daily cycle during which transportation resources operate at high capacity to clear inbound traffic stocks.</div>
                <div><strong>Model Impact:</strong> Increasing operational hours spreads the crowd load, lowering the peak hourly inflow rate and PCU capacity stresses.</div>
                <div className="text-indigo-700 font-semibold">Guideline: Calibrated based on Nashik Police cordoning and Shahi Snan holiday directives.</div>
              </div>
            </div>

            {/* Parameter: Arrival / Dwell Window */}
            <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-slate-200 hover:shadow-md transition-all">
              <div className="col-span-4 space-y-1 pr-2">
                <span className="text-xs font-bold text-slate-800">Inbound Stay Dwell Window (D)</span>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 block w-max font-semibold">Default: 8 Hrs</span>
              </div>
              <div className="col-span-3 space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded">
                  <span>Current:</span>
                  <span>{state.arrivalWindow} Hrs</span>
                </div>
                <Slider
                  min={2}
                  max={18}
                  step={1}
                  value={[state.arrivalWindow]}
                  onValueChange={([val]) => setState({ ...state, arrivalWindow: val, dwellTimeInbound: val })}
                />
              </div>
              <div className="col-span-5 text-[10px] text-slate-550 leading-relaxed pl-2 border-l border-slate-200 space-y-1">
                <div><strong>Why it is needed:</strong> Establishes the sliding temporal containment window that represents the duration a pilgrim vehicle stays inside the outer parkings.</div>
                <div><strong>Model Impact:</strong> Higher dwell times create a compounding accumulation buffer inside outer parking yards, dramatically increasing the required ECS slots.</div>
                <div className="text-indigo-700 font-semibold">Guideline: Conforms to static stay models from the School of Planning and Architecture (SPA) New Delhi.</div>
              </div>
            </div>
          </div>

          {/* PARAMETER SECTION 2: INTERNAL TRANSIT SPLITS & AUTO CAPACITIES */}
          <div className="space-y-4 pt-4">
            <h4 className="font-heading text-xs font-bold text-indigo-700 uppercase tracking-widest border-b border-slate-250 pb-1 flex items-center gap-1.5">
              <Scale className="w-4 h-4" /> Part B: Internal Transfer Shuttles &amp; Auto Capacities
            </h4>

            {/* Parameter: Auto Rickshaws Capacity */}
            <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-slate-200 hover:shadow-md transition-all">
              <div className="col-span-4 space-y-1 pr-2">
                <span className="text-xs font-bold text-slate-800">Auto / E-Rickshaw Capacity</span>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 block w-max font-semibold">Default: 3 pax</span>
              </div>
              <div className="col-span-3 space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded">
                  <span>Current:</span>
                  <span>{state.capLocalShuttle} pax/vehicle</span>
                </div>
                <Slider
                  min={2}
                  max={8}
                  step={1}
                  value={[state.capLocalShuttle]}
                  onValueChange={([val]) => setState({ ...state, capLocalShuttle: val })}
                />
              </div>
              <div className="col-span-5 text-[10px] text-slate-550 leading-relaxed pl-2 border-l border-slate-200 space-y-1">
                <div><strong>Why it is needed:</strong> Sets the passenger occupancy constant of local IPT (Intermediate Public Transport) shuttles.</div>
                <div><strong>Model Impact:</strong> A lower capacity (e.g. dividing by 3 instead of 7) increases the required vehicles per hour to move internal pilgrim volumes, driving up congestion and inner ECS bays.</div>
                <div className="text-indigo-700 font-semibold">Guideline: Conforms to municipal safety parameters for standard E-rickshaws and Autos.</div>
              </div>
            </div>
          </div>

          {/* PARAMETER SECTION 3: RIVERFRONT GHATS & SAFETY DWELL TIMELINES */}
          <div className="space-y-4 pt-4">
            <h4 className="font-heading text-xs font-bold text-indigo-700 uppercase tracking-widest border-b border-slate-250 pb-1 flex items-center gap-1.5">
              <Footprints className="w-4 h-4" /> Part C: Riverfront Ghats &amp; Safety Dwell Timelines
            </h4>

            {/* Parameter: Ghat Dwell Time */}
            <div className="grid grid-cols-12 gap-4 items-center p-3 rounded-lg border border-slate-200 hover:shadow-md transition-all">
              <div className="col-span-4 space-y-1 pr-2">
                <span className="text-xs font-bold text-slate-800">Ghat Bathing Dwell Time</span>
                <span className="text-[10px] text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded border border-slate-200 block w-max font-semibold">Default: 35 mins</span>
              </div>
              <div className="col-span-3 space-y-1">
                <div className="flex justify-between items-center text-[10px] font-bold text-indigo-650 bg-indigo-50 border border-indigo-100 px-1.5 py-0.5 rounded">
                  <span>Current:</span>
                  <span>{state.ghatDwellTime} mins</span>
                </div>
                <Slider
                  min={15}
                  max={60}
                  step={5}
                  value={[state.ghatDwellTime]}
                  onValueChange={([val]) => setState({ ...state, ghatDwellTime: val })}
                />
              </div>
              <div className="col-span-5 text-[10px] text-slate-550 leading-relaxed pl-2 border-l border-slate-200 space-y-1">
                <div><strong>Why it is needed:</strong> Models the average duration a pilgrim occupies concrete step surfaces for holy rituals before evacuating.</div>
                <div><strong>Model Impact:</strong> Increasing the dwell time increases the core pedestrian occupancy stock, triggering high-density level warnings on concrete river banks.</div>
                <div className="text-indigo-700 font-semibold">Guideline: Adapted from empirical mass gathering surveys conducted by IIM Ahmedabad.</div>
              </div>
            </div>
          </div>

        </CardContent>
      </Card>
      
      {/* Dynamic educational notice */}
      <div className="bg-indigo-50 border border-indigo-150 rounded-xl p-5 shadow-sm space-y-2">
        <h5 className="font-heading text-xs font-bold text-indigo-950 flex items-center gap-1.5">
          <BookOpen className="w-4 h-4 text-indigo-650" /> First-Time Planner Guide: Sizing ECS Capacities
        </h5>
        <p className="text-[11px] text-slate-655 leading-relaxed">
          Welcome to the Simhastha Kumbh Mobility Master Blueprint! Under engineering standards, an <strong>Equivalent Car Space (ECS)</strong> 
          normalizes different vehicle categories into private passenger car equivalents (a heavy bus occupies exactly <code>2.5 ECS</code>, while a 2-wheeler consumes <code>0.25 ECS</code>). 
          By adjusting the sliders in the sidebar or in this planner sheet, you directly impact:
        </p>
        <ul className="list-disc pl-5 text-[10px] text-slate-700 space-y-1">
          <li><strong>Outer Parking (PWD Interception Yards)</strong>: Directs LMV/HMV parking slots before pilgrims transfer. Sized at <code>32 sqm/car</code>, <code>3 sqm/2W</code>, and <code>75 sqm/bus</code> gross statutory dimensions under **NBC 2016** rules.</li>
          <li><strong>Inner TermTerminals (NMC Drop-off Terminals)</strong>: Sized as dynamic turnaround shuttle berths based on boarding dwell limits (e.g. 15 mins for shuttle buses), under **IRC:SP:12-2015** guidelines.</li>
        </ul>
      </div>
    </div>
  );
}
