import Card from "./Card";
import clsx from "clsx";

const MetricCard = ({ title, value, unit, icon: Icon, colorClass = "text-neonBlue", shadowColor = "rgba(0,187,255,0.2)", alert = false }) => {
  return (
    <Card className={clsx("relative overflow-hidden group", alert && "border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]")}>
      <div className="flex justify-between items-start mb-4 relative z-10">
        <h3 className="text-slate-600 font-medium text-sm">{title}</h3>
        {Icon && (
          <div className={clsx("p-2 rounded-lg bg-slate-100 transition-transform group-hover:scale-110", colorClass)}>
            <Icon size={18} />
          </div>
        )}
      </div>
      <div className="flex items-baseline gap-1 relative z-10">
        <span className={clsx("text-3xl font-bold tracking-tight", colorClass)}>{value}</span>
        {unit && <span className="text-slate-600 font-medium">{unit}</span>}
      </div>
      
      {/* Background glow effect */}
      <div 
        className="absolute -right-6 -bottom-6 w-24 h-24 rounded-full blur-2xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40"
        style={{ backgroundColor: shadowColor.replace(/[^\d,]/g, "").split(",").slice(0,3).join(",") ? `rgb(${shadowColor.match(/\d+/g).slice(0,3).join(",")})` : "inherit" }}
      />
    </Card>
  );
};
export default MetricCard;
