import math

def run_calc(use_surge=True):
    # Inputs
    totalFootfall = 80000000
    peakLoadFactor = 0.10
    peakDayFootfallPct = 0.17
    
    footfallWithPL = (1 + peakLoadFactor) * totalFootfall
    peakDayFootfall = footfallWithPL * peakDayFootfallPct # 14,960,000
    
    # Peak hour share
    if use_surge:
        peak_share = 0.07333 # pre-dawn holy surge max share
    else:
        peak_share = 0.0625 # flat average (1/16)
        
    peakHourTotalPilgrims = peakDayFootfall * peak_share # 1,097,016.8 or 935,000
    
    # Inbound Splits
    splitInboundBus = 0.365
    splitInboundCar = 0.444
    splitInbound2W = 0.05
    splitInboundWalk = 0.04
    
    capBus = 50
    capCar = 6
    cap2W = 2
    
    D = 8
    
    hourlyBusVeh = (peakHourTotalPilgrims * splitInboundBus) / capBus
    hourlyCarVeh = (peakHourTotalPilgrims * splitInboundCar) / capCar
    hourly2WVeh = (peakHourTotalPilgrims * splitInbound2W) / cap2W
    
    concBuses = hourlyBusVeh * D
    concCars = hourlyCarVeh * D
    conc2W = hourly2WVeh * D
    
    reqEcsBuses = concBuses * 2.5
    reqEcsCars = concCars * 1.0
    reqEcs2W = conc2W * 0.25
    reqEcsTotalInbound = reqEcsBuses + reqEcsCars + reqEcs2W
    
    # Internal Splits
    splitInternalShuttle = 0.50
    splitInternalAuto = 0.15
    splitInternalCar = 0.10
    splitInternal2W = 0.11
    splitInternalOther = 0.02
    
    capLocalShuttle = 3
    
    intShuttlePeak = peakHourTotalPilgrims * splitInternalShuttle
    intAutoPeak = peakHourTotalPilgrims * splitInternalAuto
    intCarPeak = peakHourTotalPilgrims * splitInternalCar
    int2WPeak = peakHourTotalPilgrims * splitInternal2W
    intOtherPeak = peakHourTotalPilgrims * splitInternalOther
    
    intShuttleVeh = intShuttlePeak / capBus
    intAutoVeh = intAutoPeak / capLocalShuttle
    intCarVeh = intCarPeak / capCar
    int2WVeh = int2WPeak / cap2W
    intOtherVeh = intOtherPeak / 1
    
    internalShuttleBays = intShuttleVeh * 0.25
    internalAutoBays = intAutoVeh * (5 / 60)
    internalCarBays = intCarVeh * (5 / 60)
    internal2WBays = int2WVeh * (10 / 60)
    internalOtherBays = intOtherVeh * (5 / 60)
    
    internalShuttleEcs = internalShuttleBays * 2.5
    internalAutoEcs = internalAutoBays * 0.5
    internalCarEcs = internalCarBays * 1.0
    internal2WEcs = internal2WBays * 0.25
    internalOtherEcs = internalOtherBays * 1.0
    reqEcsTotalInternalBays = internalShuttleEcs + internalAutoEcs + internalCarEcs + internal2WEcs + internalOtherEcs
    
    grandTotalEcsRequired = reqEcsTotalInbound + reqEcsTotalInternalBays
    
    print(f"--- MODE: {'Surged (7.33%)' if use_surge else 'Flat (6.25%)'} ---")
    print(f"Peak Hour Pilgrims: {peakHourTotalPilgrims:,.2f}")
    print(f"Long-Stay Buses: {concBuses:,.2f} ({reqEcsBuses:,.2f} ECS)")
    print(f"Long-Stay Cars: {concCars:,.2f} ({reqEcsCars:,.2f} ECS)")
    print(f"Long-Stay 2Ws: {conc2W:,.2f} ({reqEcs2W:,.2f} ECS)")
    print(f"Long-Stay Pilgrim ECS Required: {reqEcsTotalInbound:,.2f}")
    print(f"Staging Shuttle bays ECS: {internalShuttleEcs:,.2f}")
    print(f"Staging Auto bays ECS: {internalAutoEcs:,.2f}")
    print(f"Staging Car/Taxi bays ECS: {internalCarEcs:,.2f}")
    print(f"Staging 2W bays ECS: {internal2WEcs:,.2f}")
    print(f"Staging Other bays ECS: {internalOtherEcs:,.2f}")
    print(f"Total Shuttle Staging ECS Required: {reqEcsTotalInternalBays:,.2f}")
    print(f"GRAND TOTAL ECS REQUIRED: {grandTotalEcsRequired:,.2f}")
    print()

run_calc(use_surge=False)
run_calc(use_surge=True)
