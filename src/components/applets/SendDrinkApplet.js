"use client";

export function SendDrinkApplet({ onSelectTable, onSelectDrink }) {
  return (
    <div className="space-y-3 animate-fade-in">
      <label className="text-gray-300">Digite o número da mesa:</label>
      <input
        type="number"
        className="w-full bg-slate-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-500"
        placeholder="Ex: 5"
      />
      <button 
        onClick={() => onSelectDrink?.()}
        className="w-full bg-cyan-600 text-white px-4 py-2 rounded-lg font-medium transition-colors hover:bg-cyan-500"
      >
        Escolher Drink
      </button>
    </div>
  );
}

