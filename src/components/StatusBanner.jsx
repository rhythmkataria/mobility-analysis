import React from "react";
import { Alert, AlertTitle, AlertDescription } from "./ui/Alert";
import { AlertTriangle, ShieldCheck, ShieldAlert } from "lucide-react";

export function StatusBanner({ statusInfo }) {
  const { status, message, totalAcres } = statusInfo;

  const formatNum = (val, decimals = 0) => {
    if (val === undefined || isNaN(val) || val === null) return "-";
    return new Intl.NumberFormat("en-IN", { maximumFractionDigits: decimals }).format(val);
  };

  if (status === "OPTIMAL_OPERATIONS") {
    return (
      <Alert variant="success" className="mb-4 shadow-sm">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <AlertTitle className="text-emerald-800">Systemic Security Status: OPTIMAL OPERATIONS</AlertTitle>
            <AlertDescription className="text-slate-700">
              {message} Required dynamic land footprint is <strong>{formatNum(totalAcres, 1)} Acres</strong>. 
              Spatial carrying capacities and structural safety buffers are fully respected.
            </AlertDescription>
          </div>
        </div>
      </Alert>
    );
  }

  if (status === "HIGH_DENSITY_WARNING") {
    return (
      <Alert variant="warning" className="mb-4 shadow-sm">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <AlertTitle className="text-amber-800">Systemic Security Status: HIGH DENSITY WARNING</AlertTitle>
            <AlertDescription className="text-slate-700">
              {message} Required dynamic land footprint is <strong>{formatNum(totalAcres, 1)} Acres</strong> (exceeds 2,500 Acres safety threshold). 
              Corridor traffic density constraints and shuttle lane cordons are recommended.
            </AlertDescription>
          </div>
        </div>
      </Alert>
    );
  }

  // CRITICAL_GRIDLOCK
  return (
    <Alert variant="danger" className="mb-4 shadow-sm">
      <div className="flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-rose-600 shrink-0 mt-0.5 animate-pulse" />
        <div>
          <AlertTitle className="text-rose-800">Systemic Security Status: CRITICAL GRIDLOCK ALERT</AlertTitle>
          <AlertDescription className="text-slate-700">
            {message} Required dynamic land footprint has reached <strong>{formatNum(totalAcres, 1)} Acres</strong> (exceeds 3,500 Acres maximum safety limit). 
            Systemic capacity breach. Radical decentralized Park-and-Ride reallocation is legally mandatory.
          </AlertDescription>
        </div>
      </div>
    </Alert>
  );
}
