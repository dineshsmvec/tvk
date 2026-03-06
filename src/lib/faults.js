function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function getRange(values = []) {
  if (!values.length) return 0;
  const max = Math.max(...values);
  const min = Math.min(...values);
  return max - min;
}

export function evaluateEvFaults(latest, history = []) {
  const alerts = [];
  const batteryTemp = latest?.temperature ?? 0;
  const voltage = latest?.voltage ?? 0;
  const health = latest?.health ?? 0;
  const voltageRange = getRange(history.slice(-8).map((item) => item?.voltage ?? 0));

  if (batteryTemp > 45) {
    alerts.push({
      id: "ev-temp",
      severity: batteryTemp > 50 ? "critical" : "warning",
      message: "Battery temperature above safe limit.",
      detail: `Battery at ${batteryTemp.toFixed(1)} deg C.`
    });
  }

  if (voltageRange > 18) {
    alerts.push({
      id: "ev-voltage",
      severity: "warning",
      message: "Voltage fluctuation detected.",
      detail: `Recent spread ${voltageRange.toFixed(1)} V around ${voltage.toFixed(1)} V.`
    });
  }

  if (health < 60) {
    alerts.push({
      id: "ev-health",
      severity: health < 45 ? "critical" : "warning",
      message: "Battery health degraded - service recommended",
      detail: `Health score is ${health.toFixed(0)}/100.`
    });
  }

  return alerts;
}

export function computeEvDerived(latest, history = []) {
  const batteryTemp = latest?.temperature ?? 0;
  const current = latest?.current ?? 0;
  const voltage = latest?.voltage ?? 0;
  const power = latest?.power ?? 0;

  const motorTemp = clamp(batteryTemp + current / 14, 30, 95);
  const chargingRate = clamp((power / 80) * 100, 0, 100);

  const tempImpact = clamp((batteryTemp / 70) * 45, 0, 45);
  const currentSpikes = clamp((getRange(history.slice(-8).map((item) => item?.current ?? current)) / 80) * 20, 0, 30);
  const chargeRateImpact = clamp((Math.abs(current) / 200) * 25, 0, 25);
  const stressScore = Math.round(clamp(currentSpikes + tempImpact + chargeRateImpact, 0, 100));

  const efficiency = clamp(98 - (batteryTemp - 25) * 0.7 - (Math.abs(current) / 220) * 12, 60, 99);

  return {
    motorTemp,
    chargingRate,
    stressScore,
    stressFactors: {
      spikes: Number(currentSpikes.toFixed(0)),
      temperature: Number(tempImpact.toFixed(0)),
      rate: Number(chargeRateImpact.toFixed(0))
    },
    efficiency: Number(efficiency.toFixed(1)),
    estimatedOutput: Number((power * (efficiency / 100)).toFixed(1)),
    voltage
  };
}

export function evaluateFuelFaults(latest, history = [], oilQuality = 100, brakeFluid = 100) {
  const alerts = [];
  const temp = latest?.engineTemp ?? 0;
  const health = latest?.health ?? 0;
  const consumption = latest?.fuelConsumption ?? 0;

  const avgConsumption = history.length
    ? history.reduce((sum, item) => sum + (item?.fuelConsumption ?? 0), 0) / history.length
    : consumption;

  if (temp > 102) {
    alerts.push({
      id: "fuel-temp",
      severity: temp > 108 ? "critical" : "warning",
      message: "Engine overheating risk detected.",
      detail: `Engine temperature at ${temp.toFixed(1)} deg C.`
    });
  }

  if (consumption > avgConsumption * 1.22) {
    alerts.push({
      id: "fuel-cons",
      severity: "warning",
      message: "Fuel consumption anomaly detected.",
      detail: `Current ${consumption.toFixed(1)} L/100km, avg ${avgConsumption.toFixed(1)}.`
    });
  }

  if (health < 60) {
    alerts.push({
      id: "fuel-health",
      severity: health < 45 ? "critical" : "warning",
      message: "Vehicle health is below safe operating threshold.",
      detail: `Health score is ${health.toFixed(0)}/100.`
    });
  }

  if (oilQuality < 35) {
    alerts.push({
      id: "fuel-oil",
      severity: "warning",
      message: "Engine oil maintenance required.",
      detail: `Oil quality at ${oilQuality.toFixed(0)}%.`
    });
  }

  if (brakeFluid < 30) {
    alerts.push({
      id: "fuel-brake",
      severity: "critical",
      message: "Brake fluid replacement required.",
      detail: `Brake fluid level at ${brakeFluid.toFixed(0)}%.`
    });
  }

  return alerts;
}

export function computeFuelDerived(latest) {
  const engineTemp = latest?.engineTemp ?? 0;
  const fuelLevel = latest?.fuelLevel ?? 0;
  const speed = latest?.speed ?? 0;
  const health = latest?.health ?? 0;

  const oilDensity = clamp(0.9 - (engineTemp - 80) * 0.0015, 0.72, 0.92);
  const oilQuality = clamp(health + fuelLevel * 0.2 - (engineTemp - 80) * 1.1, 12, 99);
  const brakeFluid = clamp(45 + health * 0.4 - speed * 0.18, 10, 98);
  const brakeHealth = clamp(health - (speed / 160) * 18, 25, 98);

  return {
    oilDensity: Number(oilDensity.toFixed(2)),
    oilQuality: Number(oilQuality.toFixed(0)),
    brakeFluid: Number(brakeFluid.toFixed(0)),
    brakeHealth: Number(brakeHealth.toFixed(0))
  };
}

export function statusFromScore(score) {
  if (score >= 70) return "Safe";
  if (score >= 40) return "Moderate stress";
  return "Critical";
}
