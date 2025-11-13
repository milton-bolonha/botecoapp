"use client";

export function KitchenTimersApplet({ timers = [] }) {
  return (
    <div
      className="space-y-3 animate-fade-in max-h-64 overflow-y-auto"
      style={{ scrollbarWidth: "thin" }}
    >
      {timers.map((item) => (
        <div
          key={item.orderId}
          className="flex justify-between items-center bg-slate-700 p-3 rounded-lg"
        >
          <span className="text-sm text-white">{item.item}</span>
          <span className="text-lg font-bold text-amber-400">{item.time}</span>
        </div>
      ))}
    </div>
  );
}

