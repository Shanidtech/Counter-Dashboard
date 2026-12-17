import { Minus, Plus, RotateCcw } from "lucide-react";

function CounterCard({ count, increment, decrement, reset }) {
  return (
    <div
      className="rounded-3xl border border-white/10 bg-gradient-to-br
      from-purple-600/20 via-blue-600/10 to-transparent p-8"
    >
      <p className="text-sm text-gray-400">CURRENT COUNTER VALUE</p>
      <h2 className="mt-5 text-7xl font-bold">{count}</h2>

      <div className="mt-8 flex flex-wrap gap-4">
        <button
          onClick={increment}
          className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-6 py-3 font-medium transition hover:bg-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-300"
        >
          <Plus size={18} aria-hidden="true" />
          Increase
        </button>
        <button
          onClick={decrement}
          className="inline-flex items-center gap-2 rounded-xl bg-white/10 px-6 py-3 font-medium transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
        >
          <Minus size={18} aria-hidden="true" />
          Decrease
        </button>
        <button
          onClick={reset}
          className="inline-flex items-center gap-2 rounded-xl bg-red-500/10 px-6 py-3 font-medium text-red-200 transition hover:bg-red-500/20 focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          <RotateCcw size={18} aria-hidden="true" />
          Reset
        </button>
      </div>
    </div>
  );
}

export default CounterCard;
