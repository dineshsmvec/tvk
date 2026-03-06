import clsx from "clsx";

const Card = ({ children, className, title, noPadding = false }) => {
  return (
    <div className={clsx("glass rounded-xl overflow-hidden flex flex-col", className)}>
      {title && (
        <div className="px-5 py-3 border-b border-slate-200 font-medium text-slate-700">
          {title}
        </div>
      )}
      <div className={clsx("flex-1", !noPadding && "p-5")}>
        {children}
      </div>
    </div>
  );
};
export default Card;
