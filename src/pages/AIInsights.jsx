import { BrainCircuit, TrendingUp, AlertCircle, ThermometerSun } from "lucide-react";
import Card from "../components/Card";
import clsx from "clsx";

const AIInsights = () => {
  const insights = [
    {
      type: "optimization",
      title: "Efficiency Opportunity",
      message: "Battery usage today is 20% higher than average. Consider enabling Eco-mode during city driving to extend range by estimated 15km.",
      icon: TrendingUp,
      color: "text-neonBlue",
      bgClass: "bg-blue-500/10 border-blue-500/20"
    },
    {
      type: "warning",
      title: "Driving Pattern Alert",
      message: "Possible aggressive acceleration detected in the last 45 minutes affecting energy drain. Smoothing acceleration could improve battery lifespan.",
      icon: AlertCircle,
      color: "text-orange-500",
      bgClass: "bg-orange-500/10 border-orange-500/20"
    },
    {
      type: "critical",
      title: "Thermal Anomaly",
      message: "Motor temperature increasing abnormally during incline climbs. Adaptive cooling has been preemptively engaged by the BMS.",
      icon: ThermometerSun,
      color: "text-red-500",
      bgClass: "bg-red-500/10 border-red-500/20 shadow-[0_0_15px_rgba(239,68,68,0.1)]"
    }
  ];

  return (
    <div className="flex flex-col gap-6 animate-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto w-full">
      <div className="flex items-center gap-3 mb-2">
        <div className="p-3 bg-neonPurple/20 rounded-xl">
          <BrainCircuit className="text-neonPurple" size={28} />
        </div>
        <div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-neonBlue to-neonPurple bg-clip-text text-transparent">AI Telemetry Insights</h1>
          <p className="text-slate-600 text-sm">Real-time predictive analysis based on vehicle behavior models.</p>
        </div>
      </div>

      <div className="flex flex-col gap-4 w-full">
        {insights.map((insight, idx) => (
          <Card key={idx} className={clsx("border border-l-4 transition-transform hover:-translate-y-1", insight.bgClass)} noPadding>
            <div className="p-6 flex items-start gap-4">
              <div className={clsx("p-3 rounded-full bg-white/80 shrink-0", insight.color)}>
                <insight.icon size={24} />
              </div>
              <div>
                <h3 className={clsx("text-lg font-bold mb-1", insight.color)}>{insight.title}</h3>
                <p className="text-slate-700 leading-relaxed">{insight.message}</p>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};
export default AIInsights;
