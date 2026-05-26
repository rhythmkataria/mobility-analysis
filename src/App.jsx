import React, { useState, useMemo } from "react";
import { Sidebar } from "./components/Sidebar";
import { KPIGrid } from "./components/KPIGrid";
import { StatusBanner } from "./components/StatusBanner";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./components/ui/Tabs";
import { ParkingDemandTab } from "./components/tabs/ParkingDemandTab";
import { ModelExplainedTab } from "./components/tabs/ModelExplainedTab";
import { ParkingSquare, FileText } from "lucide-react";



// Time of Day Hourly Surge Multipliers (Indian Roads Congress)
const todSurgeFactors = [
  0.010, 0.010, 0.010, // 00:00 - 03:00 (Early Night)
  0.07333, 0.07333, 0.07333, // 03:00 - 06:00 (Pre-Dawn Holy Surge - Peak 1)
  0.060, 0.060, 0.060, // 06:00 - 09:00 (Morning Peak)
  0.040, 0.040, 0.040, // 09:00 - 12:00 (Mid-Day)
  0.02333, 0.02333, 0.02333, // 12:00 - 15:00 (Afternoon Slack)
  0.06667, 0.06667, 0.06667, // 15:00 - 18:00 (Evening Congregational Peak - Peak 2)
  0.040, 0.040, 0.040, // 18:00 - 21:00 (Late Evening Clear-out)
  0.020, 0.020, 0.020 // 21:00 - 24:00 (Nocturnal Tail)
];

export default function App() {
  const [state, setState] = useState({
    // PART-I: Inbound Traffic
    totalFootfall: 80000000,
    peakLoadFactor: 0.10,
    peakDayFootfallPct: 0.17,
    
    // Inbound Splits
    splitInboundTrain: 0.10,
    splitInboundAir: 0.001,
    splitInboundBus: 0.365,
    splitInboundCar: 0.444,
    splitInbound2W: 0.05,
    splitInboundWalk: 0.04,
    
    // Capacities
    capTrain: 6000,
    capAir: 150,
    capBus: 50,
    capCar: 6,
    cap2W: 2,
    capWalk: 1,
    capLocalShuttle: 3,
    
    // Timing
    operationalHours: 16,
    arrivalWindow: 8,
    dwellTimeInbound: 8,
    
    // PART-II: Internal Traffic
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
    
    // PART-III: Resident's Traffic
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
    
    // PART-IV: Ghat & Pedestrian Configurations
    totalGhatArea: 178040,
    ghatReducingFactor: 0.10,
    ghatDwellTime: 35,
    pedRoutesCount: 15,
    pedRouteWidth: 9.0,
    pedRouteLength: 2800,
    existingHoldingArea: 884764,
    holdingAdjustmentFactor: 0.15,

    // PART-V: User-defined Planned Supply
    plannedOuterEcs: "",
    plannedMiddleEcs: "",
    plannedInnerEcs: "",
  });

  const handlePresetChange = (preset) => {
    if (preset === "peak") {
      setState(prev => ({
        ...prev,
        totalFootfall: 80000000,
        peakLoadFactor: 0.10,
        peakDayFootfallPct: 0.17
      }));
    } else {
      setState(prev => ({
        ...prev,
        totalFootfall: 30000000,
        peakLoadFactor: 0.05,
        peakDayFootfallPct: 0.10
      }));
    }
  };

  // REACTIVE CALCULATIONS ENGINE
  const results = useMemo(() => {
    const footfallWithPL = (1 + state.peakLoadFactor) * state.totalFootfall;
    const peakDayFootfall = footfallWithPL * state.peakDayFootfallPct;
    
    // Temporal Dynamic Inflow rate (rolling accumulation)
    const hourlyInboundPilgrims = new Array(24).fill(0);
    const concurrentPilgrimsAtHour = new Array(24).fill(0);
    
    for (let h = 0; h < 24; h++) {
      hourlyInboundPilgrims[h] = peakDayFootfall * todSurgeFactors[h];
    }
    
    const D = state.dwellTimeInbound;
    for (let h = 0; h < 24; h++) {
      let rollingSum = 0;
      for (let i = 0; i < D; i++) {
        let idx = (h - i + 24) % 24;
        rollingSum += hourlyInboundPilgrims[idx];
      }
      concurrentPilgrimsAtHour[h] = rollingSum;
    }
    
    const maxConcurrentPilgrims = Math.max(...concurrentPilgrimsAtHour);
    const peakHourInflowRate = Math.max(...todSurgeFactors) * peakDayFootfall;
    const peakHourTotalPilgrims = peakHourInflowRate;
    
    // Daily Volumes
    const dailyTrain = peakDayFootfall * state.splitInboundTrain;
    const dailyAir = peakDayFootfall * state.splitInboundAir;
    const dailyBus = peakDayFootfall * state.splitInboundBus;
    const dailyCar = peakDayFootfall * state.splitInboundCar;
    const daily2W = peakDayFootfall * state.splitInbound2W;
    const dailyWalk = peakDayFootfall * state.splitInboundWalk;
    
    const dailyTrainVeh = dailyTrain / state.capTrain;
    const dailyAirVeh = dailyAir / state.capAir;
    const dailyBusVeh = dailyBus / state.capBus;
    const dailyCarVeh = dailyCar / state.capCar;
    const daily2WVeh = daily2W / state.cap2W;
    const dailyWalkVeh = dailyWalk / 7;
    
    const dailyVehTotal = dailyTrainVeh + dailyAirVeh + dailyBusVeh + dailyCarVeh + daily2WVeh;
    
    // Peak hour volumes
    const hourlyTrain = peakHourTotalPilgrims * state.splitInboundTrain;
    const hourlyAir = peakHourTotalPilgrims * state.splitInboundAir;
    const hourlyBus = peakHourTotalPilgrims * state.splitInboundBus;
    const hourlyCar = peakHourTotalPilgrims * state.splitInboundCar;
    const hourly2W = peakHourTotalPilgrims * state.splitInbound2W;
    const hourlyWalk = peakHourTotalPilgrims * state.splitInboundWalk;
    
    const hourlyTrainVeh = hourlyTrain / state.capTrain;
    const hourlyAirVeh = hourlyAir / state.capAir;
    const hourlyBusVeh = hourlyBus / state.capBus;
    const hourlyCarVeh = hourlyCar / state.capCar;
    const hourly2WVeh = hourly2W / state.cap2W;
    const hourlyWalkVeh = hourlyWalk / 7;
    
    // Staging stocks inside Outer Lot boundary
    const concCars = hourlyCarVeh * D;
    const conc2W = hourly2WVeh * D;
    const concBuses = hourlyBusVeh * D;
    const concTrains = hourlyTrainVeh * D;
    const concAir = hourlyAirVeh * D;
    const concPed = hourlyWalk * D;
    const concLocalVeh = hourlyWalkVeh * D;
    
    const concFootfall = maxConcurrentPilgrims;
    const concVehicles = concCars + conc2W + concBuses + concTrains + concAir + concLocalVeh;
    
    // PART-II: Internal splits
    const intShuttlePilgrims = peakDayFootfall * state.splitInternalShuttle;
    const intAutoPilgrims = peakDayFootfall * state.splitInternalAuto;
    const intCarPilgrims = peakDayFootfall * state.splitInternalCar;
    const int2WPilgrims = peakDayFootfall * state.splitInternal2W;
    const intPedPilgrims = peakDayFootfall * state.splitInternalWalk;
    const intOtherPilgrims = peakDayFootfall * state.splitInternalOther;
    
    const intShuttlePeak = intShuttlePilgrims * (peakHourInflowRate / peakDayFootfall);
    const intAutoPeak = intAutoPilgrims * (peakHourInflowRate / peakDayFootfall);
    const intCarPeak = intCarPilgrims * (peakHourInflowRate / peakDayFootfall);
    const int2WPeak = int2WPilgrims * (peakHourInflowRate / peakDayFootfall);
    const intPedPeak = intPedPilgrims * (peakHourInflowRate / peakDayFootfall);
    const intOtherPeak = intOtherPilgrims * (peakHourInflowRate / peakDayFootfall);
    
    const intShuttleVeh = intShuttlePeak / state.capBus;
    const intAutoVeh = intAutoPeak / state.capLocalShuttle;
    const intCarVeh = intCarPeak / state.capCar;
    const int2WVeh = int2WPeak / state.cap2W;
    const intOtherVeh = intOtherPeak / 1;
    
    const intShuttleConc = intShuttleVeh * state.dwellInternalShuttle;
    const intAutoConc = intAutoVeh * state.dwellInternalAuto;
    const intCarConc = intCarVeh * state.dwellInternalCar;
    const int2WConc = int2WVeh * state.dwellInternal2W;
    const intOtherConc = intOtherVeh * state.dwellInternalOther;
    
    const intVehTotal = intShuttleVeh + intAutoVeh + intCarVeh + int2WVeh + intOtherVeh;
    const intConcVehTotal = intShuttleConc + intAutoConc + intCarConc + int2WConc + intOtherConc;
    
    const intShuttlePCU = intShuttleVeh * 3.7;
    const intAutoPCU = intAutoVeh * 2.0;
    const intCarPCU = intCarVeh * 1.0;
    const int2WPCU = int2WVeh * 0.75;
    const intOtherPCU = intOtherVeh * 1.0;
    const intPCUTotal = intShuttlePCU + intAutoPCU + intCarPCU + int2WPCU + intOtherPCU;
    
    // PART-III: Resident demography
    const residentTotalTrips = (state.residentPopulation * state.residentTripRate) * state.residentReductionFactor;
    const residentPeakHourPct = 1 / state.residentOpsHours;
    const residentPeakHourPeople = residentTotalTrips * residentPeakHourPct;
    
    const res2WPeople = residentPeakHourPeople * state.splitResident2W;
    const resAutoPeople = residentPeakHourPeople * state.splitResidentAuto;
    const resCarPeople = residentPeakHourPeople * state.splitResidentCar;
    const resWalkPeople = residentPeakHourPeople * state.splitResidentWalk;
    const resOtherPeople = residentPeakHourPeople * state.splitResidentOther;
    
    const res2WVeh = res2WPeople / state.cap2W;
    const resAutoVeh = resAutoPeople / state.capLocalShuttle;
    const resCarVeh = resCarPeople / state.capCar;
    const resOtherVeh = resOtherPeople / 1;
    const resVehTotal = res2WVeh + resAutoVeh + resCarVeh + resOtherVeh;
    
    const res2WPCU = res2WVeh * 0.75;
    const resAutoPCU = resAutoVeh * 2.0;
    const resCarPCU = resCarVeh * 1.0;
    const resOtherPCU = resOtherVeh * 1.0;
    const resPCUTotal = res2WPCU + resAutoPCU + resCarPCU + resOtherPCU;
    
    const resAutoConc = resAutoVeh * state.dwellResidentAuto;
    const resCarConc = resCarVeh * state.dwellResidentCar;
    const res2WConc = res2WVeh * state.dwellResident2W;
    const resOtherConc = resOtherVeh * state.dwellResidentOther;
    const resConcVehTotal = resAutoConc + resCarConc + res2WConc + resOtherConc;
    
    // Combined densities
    const combinedVehHr = resVehTotal + intVehTotal;
    const combinedPCUHr = resPCUTotal + intPCUTotal;
    
    const laneEquivalents = combinedPCUHr / 1800;
    const laneWidthRequired = laneEquivalents * 3.5;
    
    const pilgrimVehStock = intConcVehTotal;
    const activeResidentVehicles = (resAutoPCU * state.dwellResidentAuto) + (resCarPCU * state.dwellResidentCar) + (res2WPCU * state.dwellResident2W) + (resOtherPCU * state.dwellResidentOther);
    
    const effResidentCirculating = activeResidentVehicles * (1 - state.parkedFractionResident);
    const effPilgrimCirculating = pilgrimVehStock * (1 - state.parkedFractionPilgrim);
    const totalVehInCirculation = effResidentCirculating + effPilgrimCirculating;
    
    // Parking Bay ECS Requirements
    const reqEcsBuses = concBuses * 2.5;
    const reqEcsCars = concCars * 1.0;
    const reqEcs2W = conc2W * 0.25;
    const reqEcsAutos = 0.0;
    const reqEcsTotalInbound = reqEcsBuses + reqEcsCars + reqEcs2W + reqEcsAutos;
    
    const internalShuttleBays = intShuttleVeh * (15 / 60);
    const internalAutoBays = intAutoVeh * (5 / 60);
    const internalCarBays = intCarVeh * (5 / 60);
    const internal2WBays = int2WVeh * (10 / 60);
    const internalOtherBays = intOtherVeh * (5 / 60);
    
    const internalShuttleEcs = internalShuttleBays * 2.5;
    const internalAutoEcs = internalAutoBays * 0.5;
    const internalCarEcs = internalCarBays * 1.0;
    const internal2WEcs = internal2WBays * 0.25;
    const internalOtherEcs = internalOtherBays * 1.0;
    const reqEcsTotalInternalBaysRaw = internalShuttleEcs + internalAutoEcs + internalCarEcs + internal2WEcs + internalOtherEcs;
    const stagingBufferEcs = reqEcsTotalInternalBaysRaw * 0.20;
    const reqEcsTotalInternalBays = reqEcsTotalInternalBaysRaw + stagingBufferEcs; // +20% safety buffer
    
    const grandTotalEcsRequired = reqEcsTotalInbound + reqEcsTotalInternalBays;
    
    // Upgraded Dynamic Land Footprint Calculations
    const landAreaCarSqm = dailyCarVeh * 32;
    const landArea2WSqm = daily2WVeh * 3;
    const landAreaBusSqm = dailyBusVeh * 75;
    const landAreaSubtotalSqm = landAreaCarSqm + landArea2WSqm + landAreaBusSqm;
    const landAreaContingencySqm = landAreaSubtotalSqm * 0.10;
    const landAreaTotalSqm = landAreaSubtotalSqm + landAreaContingencySqm;
    
    const landCarAcres = landAreaCarSqm / 4046.86;
    const land2WAcres = landArea2WSqm / 4046.86;
    const landBusAcres = landAreaBusSqm / 4046.86;
    const landSubtotalAcres = landAreaSubtotalSqm / 4046.86;
    const landContingencyAcres = landAreaContingencySqm / 4046.86;
    const landTotalAcres = landAreaTotalSqm / 4046.86;
    
    // Parking Supply — purely user-driven
    const effectiveOuterEcs  = Number(state.plannedOuterEcs)  || 0;
    const effectiveMiddleEcs = Number(state.plannedMiddleEcs) || 0;
    const effectiveInnerEcs  = Number(state.plannedInnerEcs)  || 0;
    const totalParkingProvidedEcs = effectiveOuterEcs + effectiveMiddleEcs + effectiveInnerEcs;

    const outerParkingGap = effectiveOuterEcs > 0 ? effectiveOuterEcs - grandTotalEcsRequired : null;
    const outerSupplyIsUserDefined = effectiveOuterEcs > 0;
    const innerSupplyIsUserDefined = effectiveInnerEcs > 0;

    
    return {
      footfallWithPL, peakDayFootfall, maxConcurrentPilgrims, peakHourInflowRate,
      hourlyInboundPilgrims, concurrentPilgrimsAtHour,
      dailyTrain, dailyAir, dailyBus, dailyCar, daily2W, dailyWalk,
      dailyTrainVeh, dailyAirVeh, dailyBusVeh, dailyCarVeh, daily2WVeh, dailyWalkVeh, dailyVehTotal,
      hourlyTrain, hourlyAir, hourlyBus, hourlyCar, hourly2W, hourlyWalk,
      hourlyTrainVeh, hourlyAirVeh, hourlyBusVeh, hourlyCarVeh, hourly2WVeh, hourlyWalkVeh,
      concCars, conc2W, concBuses, concTrains, concAir, concPed, concLocalVeh, concFootfall, concVehicles,
      
      intShuttlePilgrims, intAutoPilgrims, intCarPilgrims, int2WPilgrims, intPedPilgrims, intOtherPilgrims,
      intShuttlePeak, intAutoPeak, intCarPeak, int2WPeak, intPedPeak, intOtherPeak,
      intShuttleVeh, intAutoVeh, intCarVeh, int2WVeh, intOtherVeh,
      intShuttleConc, intAutoConc, intCarConc, int2WConc, intOtherConc, intVehTotal, intConcVehTotal,
      intShuttlePCU, intAutoPCU, intCarPCU, int2WPCU, intOtherPCU, intPCUTotal,
      
      residentTotalTrips, residentPeakHourPeople,
      res2WPeople, resAutoPeople, resCarPeople, resWalkPeople, resOtherPeople,
      res2WVeh, resAutoVeh, resCarVeh, resOtherVeh, resVehTotal,
      res2WPCU, resAutoPCU, resCarPCU, resOtherPCU, resPCUTotal,
      resAutoConc, resCarConc, res2WConc, resOtherConc, resConcVehTotal,
      
      combinedVehHr, combinedPCUHr, laneEquivalents, laneWidthRequired,
      pilgrimVehStock, activeResidentVehicles, totalVehInCirculation,
      
      reqEcsBuses, reqEcsCars, reqEcs2W, reqEcsAutos, reqEcsTotalInbound,
      internalShuttleEcs, internalAutoEcs, internalCarEcs, internal2WEcs, internalOtherEcs,
      reqEcsTotalInternalBaysRaw, stagingBufferEcs, reqEcsTotalInternalBays,
      grandTotalEcsRequired,
      effectiveOuterEcs, effectiveMiddleEcs, effectiveInnerEcs,
      totalParkingProvidedEcs, outerParkingGap,
      outerSupplyIsUserDefined, innerSupplyIsUserDefined,
      
      landAreaCarSqm, landArea2WSqm, landAreaBusSqm, landAreaSubtotalSqm, landAreaContingencySqm, landAreaTotalSqm,
      landCarAcres, land2WAcres, landBusAcres, landSubtotalAcres, landContingencyAcres, landTotalAcres,
    };
  }, [state]);

  // Operational Status calculations
  const statusInfo = useMemo(() => {
    const totalAcres = results.landTotalAcres || 0;
    let status = "OPTIMAL_OPERATIONS";
    let message = "Spatial footprint within optimal regional land limits.";
    if (totalAcres > 3500) {
      status = "CRITICAL_GRIDLOCK";
      message = "Systemic capacity breach. Radical decentralized Park-and-Ride reallocation mandatory.";
    } else if (totalAcres > 2500) {
      status = "HIGH_DENSITY_WARNING";
      message = "Approaching spatial safety limit threshold. Activate corridor traffic restrictions.";
    }
    return { status, message, totalAcres };
  }, [results]);

  return (
    <div className="flex w-screen h-screen overflow-hidden bg-white text-slate-900 font-body">
      {/* Dynamic Assumptions Sidebar */}
      <Sidebar state={state} setState={setState} onPresetChange={handlePresetChange} />

      {/* Main Panel Content */}
      <main className="flex-1 h-full overflow-hidden flex flex-col bg-white">
        {/* Navigation Header */}
        <header className="px-6 py-5 bg-white border-b border-slate-200 flex justify-between items-center shrink-0">
          <div>
            <h2 className="font-heading text-lg font-bold text-slate-900 tracking-wide">Simhastha Kumbh Mela Nashik</h2>
            <p className="text-xs text-slate-500 font-semibold">Interactive Mobility Planning &amp; Road Carrying Capacity Dashboard</p>
          </div>
        </header>

        {/* Dynamic Sheets & Analytics */}
        <Tabs defaultValue="parking" className="flex-1 overflow-hidden flex flex-col p-6">
          {/* Tabs header navigations */}
          <div className="shrink-0 flex justify-between items-center border-b border-slate-200 pb-4 mb-4">
            <TabsList className="bg-slate-100 p-1 border border-slate-200 rounded-lg">
              <TabsTrigger value="parking" className="flex items-center gap-1.5"><ParkingSquare className="w-3.5 h-3.5" /> Parking Demand</TabsTrigger>
              <TabsTrigger value="model"   className="flex items-center gap-1.5"><FileText      className="w-3.5 h-3.5" /> Model Explained</TabsTrigger>
            </TabsList>
          </div>

          {/* Tab contents scroll section */}
          <div className="flex-1 overflow-y-auto pr-1">
            {/* System operations alerts */}
            <StatusBanner statusInfo={statusInfo} />

            {/* KPI grid deck */}
            <KPIGrid results={results} />

            {/* Sub-sheets */}
            <TabsContent value="parking" className="mt-0 outline-none">
              <ParkingDemandTab state={state} setState={setState} results={results} />
            </TabsContent>

            <TabsContent value="model" className="mt-0 outline-none">
              <ModelExplainedTab results={results} state={state} />
            </TabsContent>
          </div>
        </Tabs>
      </main>
    </div>
  );
}
