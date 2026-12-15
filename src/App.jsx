import {
  Activity,
  TrendingUp,
  RotateCcw,
  Plus,
  Minus,
  History,
  Settings,
  Zap,
  X,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { useState } from "react";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

function App() {
  const [count, setCount] = useState(0);
  const [initialValue, setInitialValue] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };
  const decrement = () => {
    setCount((prev) => prev - 1);
  };
  const reset = () => {
    setCount(initialValue);
  };
  return (
    <>
      <div className="min-h-screen bg-[#09090f] text-white p-5 md:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <header className="flex justify-between items-center mb-10">
            <div>
              <h1 className="text-2xl font-bold">Counter Dashboard</h1>
              <p className="text-gray-400 text-sm mt-1">
                Manage and monitor your counter
              </p>
            </div>

            <div className="rounded-xl bg-white/5 p-3 border border-white/10">
              <Activity className="text-purple-400" />
            </div>
          </header>

          {/* Dashboard content */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div
              className="md:col-span-2 rounded-3xl p-8
            bg-gradient-to-br from-purple-600/20
            via-blue-600/10 to-transparent
            border border-white/10"
            >
              <p className="text-gray-400 text-sm">CURRENT COUNTER VALUE</p>

              <h2 className="text-7xl font-bold mt-5">{count}</h2>

              <div className="flex gap-4 mt-8">
                <button
                  onClick={increment}
                  className="bg-purple-600 px-6 py-3 rounded-xl"
                >
                  Increase
                </button>

                <button
                  onClick={decrement}
                  className="bg-white/10 px-6 py-3 rounded-xl"
                >
                  Decrease
                </button>
                <button
                  onClick={reset}
                  className="bg-red/10 px-6 py-3 rounded-xl"
                >
                  Reset
                </button>
              </div>
            </div>

            <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
              <Settings className="text-purple-400 mb-4" />
              <h3 className="font-semibold">Counter Settings</h3>
              <p className="text-gray-400 text-sm mt-2">
                Customize your counter settings.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
