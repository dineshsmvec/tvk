import { AlertTriangle } from "lucide-react";
import clsx from "clsx";
import useTelemetryStream from "../hooks/useTelemetryStream";
import { computeFuelDerived, evaluateEvFaults, evaluateFuelFaults } from "../lib/faults";

const alertTone = {
  critical: "border-rose-300 bg-rose-50 text-rose-700",
  warning: "border-amber-300 bg-amber-50 text-amber-700"
};

const GlobalAlertPanel = () => {
  const { latest: evLatest, chartData: evHistory } = useTelemetryStream("ev", 10);
  const { latest: fuelLatest, chartData: fuelHistory } = useTelemetryStream("fuel", 10);

  const fuelDerived = computeFuelDerived(fuelLatest);
  const alerts = [
    ...evaluateEvFaults(evLatest, evHistory).map((alert) => ({ ...alert, origin: "EV" })),
    ...evaluateFuelFaults(fuelLatest, fuelHistory, fuelDerived.oilQuality, fuelDerived.brakeFluid).map((alert) => ({
      ...alert,
      origin: "Fuel"
    }))
  ].slice(0, 5);

  if (!alerts.length) {
    return (
      <div className="panel px-4 py-3 text-sm text-emerald-700">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
          No active critical alerts. Systems operating in safe range.
        </div>
      </div>
    );
  }

  return (
    <div className="panel p-3">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-[0.15em] text-slate-500">Global Fault Detection Alerts</h2>
      <div className="space-y-2">
        {alerts.map((alert) => (
          <div key={`${alert.origin}-${alert.id}`} className={clsx("rounded-xl border px-3 py-2 text-sm", alertTone[alert.severity])}>
            <div className="flex items-center gap-2 font-medium">
              <AlertTriangle size={15} />
              <span>{alert.origin}</span>
              <span className="text-xs opacity-80">{alert.message}</span>
            </div>
            <p className="mt-1 text-xs opacity-80">{alert.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GlobalAlertPanel;
