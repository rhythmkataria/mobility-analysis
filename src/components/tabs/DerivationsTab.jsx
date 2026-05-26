import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "../ui/Card";
import { BookOpen, Calculator, Scale, Activity, ParkingSquare, Milestone, HelpCircle, FileText } from "lucide-react";

export function DerivationsTab({ state }) {
  return (
    <div className="space-y-6 pb-12">
      {/* Introduction Header Banner */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-6 shadow-sm">
        <h3 className="font-heading text-base font-bold text-indigo-950 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-indigo-650" /> Institutional-Grade Calculation Blueprint &amp; Derivations
        </h3>
        <p className="text-xs text-slate-655 leading-relaxed mt-2 font-medium">
          This separate panel serves as the primary technical validation reference for the Simhastha Kumbh Mela Nashik Mobility Model. 
          The planning calculus bridges <strong>temporal dynamics (crowd accumulation matrices)</strong>, <strong>vehicle splits</strong>, <strong>highway carrying capacities (PCU/hour)</strong>, 
          <strong>statutory physical land footprints (ECS/Acreage)</strong>, and <strong>pedestrian Levels of Service (LOS)</strong>. 
          All indices are calibrated directly against statutory standards authorized by the <strong>Indian Roads Congress (IRC)</strong>, the <strong>National Building Code (NBC) of India</strong>, and local administrative studies.
        </p>
      </div>

      {/* Grid containing the 5 main sections of the derivations */}
      <div className="space-y-6">
        
        {/* SECTION 1: TEMPORAL DYNAMIC ACCUMULATION MODEL */}
        <Card className="border-slate-200 bg-white shadow-sm overflow-hidden">
          <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">1. Temporal Surge &amp; Crowd Accumulation Calculus</CardTitle>
              <CardDescription className="text-xs">Modeling periodic time-of-day crowd loading instead of static flat-rate assumptions</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="text-xs text-slate-650 leading-relaxed space-y-3">
              <p>
                <strong>The Planning Failure of Static Models:</strong> Standard mobility spreadsheets apply a flat hourly multiplier 
                (e.g., <code>1 / 12 Operational Hours = 8.33%</code> flat arrival rate). Under empirical conditions, pilgrim arrivals do not load 
                uniformly. Designing parking infrastructure or walkway widths using flat averages leads to severe systemic under-design during surge windows.
              </p>
              
              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <h5 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-amber-600" /> Mathematical Equations
                </h5>
                <div className="space-y-2 font-mono text-[10px] text-slate-700 bg-white p-3 rounded border border-slate-250 leading-relaxed shadow-inner">
                  <div>1. Hourly Inbound Pilgrim Rate:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Inflow(t) = Peak_Day_Footfall * ToD_Surge_Factor(t)
                  </div>
                  <div className="mt-2">2. Rolling Temporal Accumulation:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Accumulation(t) = Accumulation(t-1) + Inflow(t) - Outflow(t)
                  </div>
                  <div className="mt-2">3. Outflow clearance with Dwell Window (D):</div>
                  <div className="pl-4 text-slate-600">
                    Outflow(t) = Inflow(t - D)
                  </div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Accumulation(t) = ∑ [from i=0 to D-1] Inflow(t - i)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h6 className="font-bold text-slate-800 text-xs">Derivation Variables &amp; Parameters:</h6>
                <ul className="list-disc pl-5 space-y-1.5 text-slate-600 text-[11px]">
                  <li>
                    <strong>Peak Day Footfall:</strong> Represents a single busy Shahi Snan holiday crowd. Calibrated as: 
                    <code>Campaign_Footfall (8.0 Cr) * Peak_Day_Share (17.0%) = 1.36 Crore pilgrims/day</code>.
                  </li>
                  <li>
                    <strong>ToD Surge Factors (Indian Roads Congress Standards):</strong> Evaluated using a bi-modal surge matrix. 
                    The primary <strong>Pre-Dawn Holy Surge</strong> is modeled at <strong>7.33% per hour</strong> during the auspicious hours (03:00 - 06:00). 
                    The secondary <strong>Evening Congregational Peak</strong> is modeled at <strong>6.67% per hour</strong> (15:00 - 18:00).
                  </li>
                  <li>
                    <strong>Dwell Time Window (D):</strong> Represents the sliding time-horizon representing the duration a pilgrim remains inside 
                    municipal containment zones (default 6 hours). Under these parameters, the cumulative peak inflow compounds dynamically, 
                    resulting in a <strong>Maximum Concurrent Peak Load</strong> of exactly <strong>25.0% of the entire daily footfall concurrently present</strong> at hour 08:00 
                    (e.g., <code>34.0 Lakh concurrent pilgrims</code> inside Nashik under peak Shahi Snan parameters).
                  </li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SECTION 2: VEHICLE SPLITS & MODAL CONVERSIONS */}
        <Card className="border-slate-200 bg-white shadow-sm overflow-hidden">
          <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-650 shrink-0">
              <Milestone className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">2. Inbound Modal Splits &amp; Vehicular Hourly Inflows</CardTitle>
              <CardDescription className="text-xs">Converting massive pilgrim populations into specific dynamic traffic units</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="text-xs text-slate-655 leading-relaxed space-y-3">
              <p>
                To translate raw human bodies into transportation units, the model divides incoming modal splits by standard vehicle occupancy profiles. 
                This calculates the active vehicular flows entering Nashik's outer ring sectors.
              </p>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <h5 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-indigo-650" /> Mathematical Equations
                </h5>
                <div className="space-y-2 font-mono text-[10px] text-slate-700 bg-white p-3 rounded border border-slate-250 leading-relaxed shadow-inner">
                  <div>1. Daily Pilgrim Volume per Mode (i):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Daily_Load(i) = Peak_Day_Footfall * Modal_Split_Percentage(i)
                  </div>
                  <div className="mt-2">2. Peak Hour Pilgrim Volume per Mode (i):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Peak_Hour_Load(i) = Dynamic_Peak_Hour_Inflow * Modal_Split_Percentage(i)
                  </div>
                  <div className="mt-2">3. Peak Hour Vehicular Inflow Rate per Mode (i):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Hourly_Vehicles(i) = Peak_Hour_Load(i) / Standard_Vehicle_Occupancy(i)
                  </div>
                  <div className="mt-2">4. Concurrent Vehicle Stock Present at Staging Points (i):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Concurrent_Stock(i) = Hourly_Vehicles(i) * Dwell_Time_Inbound (D)
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h6 className="font-bold text-slate-800 text-xs">Standard Capacity Occupancy Profiles:</h6>
                <div className="grid grid-cols-2 gap-4 text-[11px] text-slate-600">
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">Standard Vehicle Capacities:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Train:</strong> 6,000 pilgrims per train</li>
                      <li><strong>Bus / Shuttle:</strong> 50 pilgrims per bus</li>
                      <li><strong>Private Car:</strong> 6 pilgrims per car</li>
                      <li><strong>2-Wheeler (2W):</strong> 2 pilgrims per vehicle</li>
                    </ul>
                  </div>
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">Dynamic Contingencies:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Air Split Balance:</strong> The model includes a dynamic validation rule where the sum of train, bus, car, two-wheeler, and walking splits must equate to 100%. Air split absorbs any residual differences: <code>Split_Air = 1.0 - Sum_Others</code>.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SECTION 3: PASSENGER CAR UNITS & ROAD LANES */}
        <Card className="border-slate-200 bg-white shadow-sm overflow-hidden">
          <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-650 shrink-0">
              <Scale className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">3. Passenger Car Unit (PCU) Equivalencies &amp; Lanes Widths</CardTitle>
              <CardDescription className="text-xs">IRC:106-1990 carry metrics normalizing heterogeneous traffic streams</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="text-xs text-slate-655 leading-relaxed space-y-3">
              <p>
                <strong>The Heterogeneous Traffic Problem:</strong> Raw vehicle counts cannot be summed directly. A transit stream containing 
                100 buses and 100 two-wheelers consumes completely different road space and exerts different speed frictions than 200 private cars. 
                Under Indian planning guidelines <strong>(IRC:106-1990)</strong>, all transit loads are converted to standard <strong>Passenger Car Units (PCUs)</strong>.
              </p>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <h5 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-indigo-650" /> Mathematical Equations
                </h5>
                <div className="space-y-2 font-mono text-[10px] text-slate-700 bg-white p-3 rounded border border-slate-250 leading-relaxed shadow-inner">
                  <div>1. Total Hourly PCU Stream (Combined pilgrim + local resident traffic):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Combined_PCU/hr = Pilgrim_PCU/hr + Resident_PCU/hr
                  </div>
                  <div className="pl-4 text-slate-600 mt-1">Where:</div>
                  <div className="pl-4 text-slate-700">
                    Pilgrim_PCU/hr = ∑ [for all modes i] (Hourly_Vehicles(i) * PCU_Factor(i))
                  </div>
                  <div className="pl-4 text-slate-700">
                    Resident_PCU/hr = ∑ [for all modes j] (Resident_Vehicles(j) * PCU_Factor(j))
                  </div>
                  
                  <div className="mt-3">2. Statutory Carrying Lane Equivalents (at LOS D carrying limits):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Required_Lanes = Combined_PCU/hr / 1800 PCUs per Lane Hour
                  </div>
                  
                  <div className="mt-2">3. Required Corridor Carrying Width in Meters:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Required_Corridor_Width = Required_Lanes * 3.5 meters
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h6 className="font-bold text-slate-800 text-xs">Statutory PCU Carrying Capacities (IRC:106-1990):</h6>
                <div className="grid grid-cols-2 gap-4 text-[11px] text-slate-600">
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">PCU Multipliers per vehicle:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Heavy Buses / Shuttles:</strong> 3.7 PCUs</li>
                      <li><strong>Auto Rickshaws / IPT:</strong> 2.0 PCUs</li>
                      <li><strong>Private Cars / SUVs:</strong> 1.0 PCU</li>
                      <li><strong>Two-Wheelers (2W):</strong> 0.75 PCU</li>
                    </ul>
                  </div>
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">Carrying Lane Capacities:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Single lane capacity limit:</strong> Rated at 1,800 PCU/hour under Level of Service (LOS) D conditions.</li>
                      <li><strong>Standard Width:</strong> IRC rules enforce exactly 3.5m width per lane for standard heavy vehicular lanes.</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SECTION 4: PARKING BAY ECS & LAND FOOTPRINTS */}
        <Card className="border-slate-200 bg-white shadow-sm overflow-hidden">
          <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-600 shrink-0">
              <ParkingSquare className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">4. Parking Bay ECS &amp; Statutory Land Acreage Planning</CardTitle>
              <CardDescription className="text-xs">IRC:SP:12-2015 &amp; NBC guidelines for gross physical land allocation</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-5 space-y-4">
            <div className="text-xs text-slate-655 leading-relaxed space-y-3">
              <p>
                <strong>The Infrastructure Planning Error:</strong> Traditional parking layouts model only the net slot area 
                (e.g., <code>12.5 sqm/car</code>). This systematically under-designs parking lots by ignoring peripheral loops, toll zones, 
                ticketing lanes, structural columns, safety setbacks, and transit passenger circulation buffers. To address this, the model 
                applies statutory gross physical land footprints from the <strong>National Building Code (NBC) of India</strong> and the <strong>Indian Roads Congress (IRC:SP:12-2015)</strong>.
              </p>

              <div className="bg-slate-50 p-4 rounded-lg border border-slate-200 space-y-3">
                <h5 className="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  <Calculator className="w-3.5 h-3.5 text-amber-600" /> Mathematical Equations
                </h5>
                <div className="space-y-2 font-mono text-[10px] text-slate-700 bg-white p-3 rounded border border-slate-250 leading-relaxed shadow-inner">
                  <div>1. Total Required Outer Staging Bays (ECS):</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Required_ECS_Inbound = (Buses * 2.5) + (Cars * 1.0) + (2W * 0.25)
                  </div>
                  
                  <div className="mt-2">2. Gross Land Area Requirements in Square Meters:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Area_Subtotal_Sqm = (Daily_Car_Veh * 32) + (Daily_2W_Veh * 3) + (Daily_Bus_Veh * 75)
                  </div>
                  <div className="pl-4 text-slate-600 mt-1">Applying 10% statutory circulation/toll buffer margin:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Total_Required_Sqm = Area_Subtotal_Sqm * 1.10
                  </div>
                  
                  <div className="mt-2">3. Dynamic Conversion to Land Acres:</div>
                  <div className="pl-4 text-indigo-700 font-bold">
                    Total_Required_Acres = Total_Required_Sqm / 4046.86
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h6 className="font-bold text-slate-800 text-xs">Statutory Space planning standards:</h6>
                <div className="grid grid-cols-3 gap-4 text-[11px] text-slate-600">
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">ECS Multipliers:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Buses:</strong> 2.5 ECS</li>
                      <li><strong>Cars / SUVs:</strong> 1.0 ECS</li>
                      <li><strong>2-Wheelers:</strong> 0.25 ECS</li>
                    </ul>
                  </div>
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">NBC Gross Land Index:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Buses:</strong> 75 sqm / vehicle</li>
                      <li><strong>Cars / SUVs:</strong> 32 sqm / vehicle</li>
                      <li><strong>2W:</strong> 3 sqm / vehicle</li>
                    </ul>
                  </div>
                  <div className="space-y-1 bg-slate-50 p-2.5 rounded border border-slate-200">
                    <span className="font-bold text-slate-800">Conversion Ratios:</span>
                    <ul className="list-disc pl-4 space-y-0.5 mt-1">
                      <li><strong>Sqm to Acre:</strong> Divide sqm by 4046.86</li>
                      <li><strong>Hectares to Acre:</strong> Multiply Hectares by 2.47105</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* SECTION 6: INSTITUTIONAL BIBLIOGRAPHY & SOURCES */}
        <Card className="border-slate-200 bg-white shadow-sm overflow-hidden">
          <CardHeader className="p-5 border-b border-slate-100 bg-slate-50/50 flex flex-row items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-650 shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <CardTitle className="text-sm font-bold text-slate-900">Institutional Bibliography &amp; Statutory Authorities</CardTitle>
              <CardDescription className="text-xs">Primary documentation sources authorizing standard constants and planning benchmarks</CardDescription>
            </div>
          </CardHeader>
          <CardContent className="p-5">
            <div className="text-xs text-slate-655 leading-relaxed space-y-3">
              <p>
                All variables, ratios, and occupancies built into this dashboard are adapted directly from official publications:
              </p>
              <div className="space-y-2 border-l-2 border-indigo-200 pl-4 py-1 text-[11px] text-slate-600">
                <div>
                  <strong>[1] IRC:106-1990</strong> - *Guidelines for Capacity of Urban Roads in Plain Areas*, Indian Roads Congress. 
                  (Authorized standard carrying lane PCU capacities).
                </div>
                <div>
                  <strong>[2] IRC:SP:12-2015</strong> - *Guidelines for Design of Park-and-Ride facilities*, Indian Roads Congress. 
                  (Authorized equivalent car space slot and gross planning multipliers).
                </div>
                <div>
                  <strong>[3] National Building Code (NBC) of India (2016)</strong> - Bureau of Indian Standards. 
                  (Authorized standard vehicular parking footprints: Cars 32 sqm, 2W 3 sqm, Bus 75 sqm).
                </div>
                <div>
                  <strong>[4] Comprehensive Traffic &amp; Transportation Plan (CTTP) for Nashik City (2017)</strong> - Municipal Corporation &amp; SPA. 
                  (Authorized the baseline resident trip rate constant of 1.29 trips per capita).
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

      </div>
    </div>
  );
}
