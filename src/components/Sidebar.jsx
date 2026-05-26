import React from "react";
import { Slider } from "./ui/Slider";
import { Card, CardHeader, CardTitle, CardContent } from "./ui/Card";
import { HoverCard, HoverCardTrigger, HoverCardContent } from "./ui/HoverCard";
import { Alert, AlertDescription } from "./ui/Alert";
import { Users, Train, Clock, Home, Info, AlertTriangle } from "lucide-react";

export function Sidebar({ state, setState, onPresetChange }) {
  const formatShort = (val) => {
    if (val >= 10000000) return (val / 10000000).toFixed(2) + " Cr";
    if (val >= 100000) return (val / 100000).toFixed(2) + " Lakh";
    return new Intl.NumberFormat("en-IN").format(val);
  };

  const handleSplitChange = (key, val) => {
    const nextState = { ...state, [key]: val / 100 };
    
    // Calculate air split dynamically to balance the sum to 100%
    const sum = 
      nextState.splitInboundTrain + 
      nextState.splitInboundBus + 
      nextState.splitInboundCar + 
      nextState.splitInbound2W + 
      nextState.splitInboundWalk;
      
    nextState.splitInboundAir = Math.max(0, 1.0 - sum);
    setState(nextState);
  };

  const sumOfSplits = 
    state.splitInboundTrain + 
    state.splitInboundBus + 
    state.splitInboundCar + 
    state.splitInbound2W + 
    state.splitInboundWalk;

  return (
    <aside className="w-[380px] min-w-[380px] h-full bg-white border-r border-slate-200 flex flex-col z-10 shadow-lg">
      {/* Sidebar Header */}
      <div className="p-5 border-b border-slate-200 flex items-center gap-3 bg-white">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-500 to-indigo-500 flex items-center justify-center text-lg font-bold text-slate-950 shadow-md">
          ॐ
        </div>
        <div>
          <h1 className="font-heading text-sm font-bold text-slate-900 tracking-wider uppercase">Simhastha Mobility</h1>
          <p className="text-[10px] text-slate-500 font-semibold tracking-wider">Assumptions &amp; Calculations</p>
        </div>
      </div>

      {/* Sidebar Scrollable Panel */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Preset Card */}
        <div className="space-y-2">
          <label className="text-[11px] font-bold text-slate-500 uppercase tracking-widest block">Scenario Presets</label>
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onPresetChange("peak")}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all border ${
                state.totalFootfall === 80000000
                  ? "bg-amber-500/10 text-amber-700 border-amber-500/40 glow-amber"
                  : "bg-white text-slate-600 border-slate-200 hover:text-slate-900"
              }`}
            >
              Peak Day (8 Cr)
            </button>
            <button
              onClick={() => onPresetChange("normal")}
              className={`py-2 px-3 rounded-lg text-xs font-bold transition-all border ${
                state.totalFootfall === 30000000
                  ? "bg-amber-500/10 text-amber-700 border-amber-500/40 glow-amber"
                  : "bg-white text-slate-600 border-slate-200 hover:text-slate-900"
              }`}
            >
              Normal Day (3 Cr)
            </button>
          </div>
          <p className="text-[10px] text-slate-500 leading-relaxed bg-slate-50 p-2 rounded border border-slate-200">
            Toggles between peak Shahi Snan holidays (8 Crore campaign scale) and standard pilgrimage schedules (3 Crore campaign scale).
          </p>
        </div>

        {/* Part I: Footfalls */}
        <Card className="border-slate-200 bg-white">
          <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-amber-700 tracking-wider flex items-center gap-2">
              <Users className="w-3.5 h-3.5 text-amber-600" /> Part I - Demographics
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {/* Total Campaign Footfall */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Campaign Footfall
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Campaign Footfall</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Cumulative pilgrim target volume visiting Nashik-Trimbakeshwar across the multi-week campaign. Sets the baseline demographic scale.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {formatShort(state.totalFootfall)}
                </span>
              </div>
              <Slider
                min={10000000}
                max={150000000}
                step={5000000}
                value={[state.totalFootfall]}
                onValueChange={([val]) => setState({ ...state, totalFootfall: val })}
              />
            </div>

            {/* Peak Load Factor */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Peak Load Surge Buffer
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Peak Load Surge Buffer</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Urban planning safety margin added as a contingency multiplier to absorb unexpected spatial clustering:
                      <br/><code>Inflow with Surge = Inflow * (1 + Surge Buffer)</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.peakLoadFactor * 100).toFixed(0)}%
                </span>
              </div>
              <Slider
                min={0}
                max={40}
                step={5}
                value={[state.peakLoadFactor * 100]}
                onValueChange={([val]) => setState({ ...state, peakLoadFactor: val / 100 })}
              />
            </div>

            {/* Peak Day Footfall Share */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Peak Day Footfall Share
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Peak Day Footfall Share</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Proportion of total campaign visitors arriving on peak Shahi Snan days (default 17.0%, derived from historical Prayagraj 2019 Kumbh empirical data).
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.peakDayFootfallPct * 100).toFixed(1)}%
                </span>
              </div>
              <Slider
                min={5}
                max={30}
                step={1}
                value={[state.peakDayFootfallPct * 100]}
                onValueChange={([val]) => setState({ ...state, peakDayFootfallPct: val / 100 })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Part I: Inbound Splits */}
        <Card className="border-slate-200 bg-white">
          <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-amber-700 tracking-wider flex items-center gap-2">
              <Train className="w-3.5 h-3.5 text-amber-600" /> Inbound Modal Split
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {/* Validation Alert */}
            {Math.abs(sumOfSplits - 1.0) > 0.05 && (
              <Alert variant="danger" className="py-2 px-3 border-rose-200">
                <AlertDescription className="text-[10px] text-rose-800 flex items-center gap-1.5 font-semibold">
                  <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                  Splits sum to {(sumOfSplits * 100).toFixed(0)}% (should be 100%).
                </AlertDescription>
              </Alert>
            )}

            {/* Train Split */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Train split
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Train Split</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Regional rail transit carrying long-distance pilgrims. Standard train passenger capacity: <code>6,000 pilgrims/train</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.splitInboundTrain * 100).toFixed(0)}%
                </span>
              </div>
              <Slider
                min={0}
                max={40}
                step={1}
                value={[state.splitInboundTrain * 100]}
                onValueChange={([val]) => handleSplitChange("splitInboundTrain", val)}
              />
            </div>

            {/* Bus Split */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Buses Split
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Buses Split</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Carrier buses arriving from outskirts of town. Standard highway bus passenger capacity: <code>50 pilgrims/bus</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.splitInboundBus * 100).toFixed(1)}%
                </span>
              </div>
              <Slider
                min={10}
                max={60}
                step={0.5}
                value={[state.splitInboundBus * 100]}
                onValueChange={([val]) => handleSplitChange("splitInboundBus", val)}
              />
            </div>

            {/* Car Split */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Cars / SUVs Split
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Cars / SUVs Split</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Private light motor vehicles requiring dedicated parking spaces. Standard car passenger capacity: <code>6 pilgrims/car</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.splitInboundCar * 100).toFixed(1)}%
                </span>
              </div>
              <Slider
                min={10}
                max={70}
                step={0.5}
                value={[state.splitInboundCar * 100]}
                onValueChange={([val]) => handleSplitChange("splitInboundCar", val)}
              />
            </div>

            {/* 2W Split */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    2-Wheeler (2W) Split
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> 2-Wheeler Split</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Personal two-wheelers (2W). Standard vehicle passenger capacity: <code>2 pilgrims/2W</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.splitInbound2W * 100).toFixed(0)}%
                </span>
              </div>
              <Slider
                min={0}
                max={25}
                step={1}
                value={[state.splitInbound2W * 100]}
                onValueChange={([val]) => handleSplitChange("splitInbound2W", val)}
              />
            </div>

            {/* Walk Split */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Walk Split
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Walk Split</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Pilgrim pad-yatras and local foot travel entering from regional outskirts. Converted to internal shuttles inside city boundary limits.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {(state.splitInboundWalk * 100).toFixed(0)}%
                </span>
              </div>
              <Slider
                min={0}
                max={20}
                step={1}
                value={[state.splitInboundWalk * 100]}
                onValueChange={([val]) => handleSplitChange("splitInboundWalk", val)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Part I: Timeline & Windows */}
        <Card className="border-slate-200 bg-white">
          <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-amber-700 tracking-wider flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-amber-600" /> Staging &amp; Dwell Times
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {/* Operational Hours */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Daily Transit Operational Cycle
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Daily Transit Cycle</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      The active daily cycle during which transportation resources operate at high capacity to clear inbound traffic stocks.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {state.operationalHours} Hrs
                </span>
              </div>
              <Slider
                min={8}
                max={24}
                step={1}
                value={[state.operationalHours]}
                onValueChange={([val]) => setState({ ...state, operationalHours: val })}
              />
            </div>

            {/* Arrival Window */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Staging Dwell Window (D)
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Staging Dwell Window</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Critical temporal overlap buffer (rolling window length in hours) representing how long pilgrims accumulate inside parking staging hubs.
                      Directly affects dynamic vehicle accumulation stocks:
                      <br/><code>Concurrent Units = Hourly Inflow * Dwell Window</code>.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {state.arrivalWindow} Hrs
                </span>
              </div>
              <Slider
                min={2}
                max={18}
                step={1}
                value={[state.arrivalWindow]}
                onValueChange={([val]) => setState({ ...state, arrivalWindow: val, dwellTimeInbound: val })}
              />
            </div>
          </CardContent>
        </Card>

        {/* Part III: Residents */}
        <Card className="border-slate-200 bg-white">
          <CardHeader className="p-4 border-b border-slate-100 flex flex-row items-center justify-between bg-slate-50/50">
            <CardTitle className="text-xs font-bold text-amber-700 tracking-wider flex items-center gap-2">
              <Home className="w-3.5 h-3.5 text-amber-600" /> Part III - Nashik Residents
            </CardTitle>
          </CardHeader>
          <CardContent className="p-4 space-y-4">
            {/* Population */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Resident Population Base
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Resident Population Base</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Demographic resident base generating daily internal trips within municipal borders. On peak days, standard municipal safety directives apply a 40% voluntary curtailment.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {formatShort(state.residentPopulation)}
                </span>
              </div>
              <Slider
                min={500000}
                max={5000000}
                step={100000}
                value={[state.residentPopulation]}
                onValueChange={([val]) => setState({ ...state, residentPopulation: val })}
              />
            </div>

            {/* Trip Rate */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <HoverCard>
                  <HoverCardTrigger className="cursor-help border-b border-dashed border-slate-400 text-[11px] font-semibold text-slate-700 hover:text-amber-600">
                    Daily Trip Rate per Capita
                  </HoverCardTrigger>
                  <HoverCardContent side="right" className="space-y-2 bg-white text-slate-800 border-slate-200 shadow-xl">
                    <h5 className="font-bold text-xs text-amber-600 flex items-center gap-1"><Info className="w-3 h-3"/> Trip Rate per Capita</h5>
                    <p className="text-[10px] text-slate-500 leading-relaxed">
                      Estimated daily trips per resident. Default is calibrated at <code>1.29</code>, derived directly from the <strong>Comprehensive Traffic &amp; Transportation Plan (CTTP 2017)</strong> for Nashik City.
                    </p>
                  </HoverCardContent>
                </HoverCard>
                <span className="text-[10px] font-bold text-amber-700 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded">
                  {state.residentTripRate.toFixed(2)}
                </span>
              </div>
              <Slider
                min={50}
                max={250}
                step={5}
                value={[state.residentTripRate * 100]}
                onValueChange={([val]) => setState({ ...state, residentTripRate: val / 100 })}
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
}
