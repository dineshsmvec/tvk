import clsx from "clsx";

const Card = ({ children, className, title, noPadding = false }) => {
  return (
    <section className={clsx("panel overflow-hidden", className)}>
      {title && (
        <header className="border-b border-slate-200 px-5 py-3 text-sm font-semibold uppercase tracking-[0.14em] text-slate-600">
          {title}
        </header>
      )}
      <div className={clsx("h-full", !noPadding && "p-5")}>{children}</div>
    </section>
  );
};

export default Card;
