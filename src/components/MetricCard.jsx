import clsx from "clsx";
import Card from "./Card";

const MetricCard = ({ title, value, unit, icon: Icon, tone = "cyan", alert = false }) => {
  const toneClass =
    tone === "green"
      ? "text-emerald-600"
      : tone === "yellow"
        ? "text-amber-600"
        : tone === "red"
          ? "text-rose-600"
          : "text-cyan-600";

  return (
    <Card
      className={clsx(
        "relative transition-transform duration-300 hover:-translate-y-1",
        alert ? "border-rose-400/40 shadow-[0_0_24px_rgba(251,113,133,0.22)]" : "border-cyan-300/10"
      )}
    >
      <div className="mb-4 flex items-start justify-between">
        <p className="text-xs uppercase tracking-[0.15em] text-slate-400">{title}</p>
        {Icon ? <Icon size={18} className={toneClass} /> : null}
      </div>
      <div className="flex items-baseline gap-2">
        <span className={clsx("text-3xl font-bold", toneClass)}>{value}</span>
        {unit ? <span className="text-sm text-slate-400">{unit}</span> : null}
      </div>
    </Card>
  );
};

export default MetricCard;
