import {
  Activity,
  RotateCcw,
  Plus,
  Minus,
  Settings,
  Zap,
} from "lucide-react";
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [initialValue, setInitialValue] = useState(0);
  const [step, setStep] = useState(1);
  const [initialInput, setInitialInput] = useState("0");
  const [stepInput, setStepInput] = useState("1");
  const [initialError, setInitialError] = useState("");
  const [stepError, setStepError] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");

  const increment = () => {
    setCount((prev) => prev + step);
  };
  const decrement = () => {
    setCount((prev) => prev - step);
  };
  const reset = () => {
    setCount(initialValue);
  };

  const handleInitialValueChange = (event) => {
    setInitialInput(event.target.value);
    setInitialError("");
    setSettingsMessage("");
  };

  const handleStepChange = (event) => {
    setStepInput(event.target.value);
    setStepError("");
    setSettingsMessage("");
  };

  const applyInitialValue = (event) => {
    event.preventDefault();

    const trimmedValue = initialInput.trim();
    const parsedValue = Number(trimmedValue);

    if (
      trimmedValue === "" ||
      !/^-?\d+$/.test(trimmedValue) ||
      !Number.isSafeInteger(parsedValue)
    ) {
      setInitialError("Enter a valid whole number, such as 10 or -5.");
      setSettingsMessage("");
      return;
    }

    setInitialValue(parsedValue);
    setCount(parsedValue);
    setInitialError("");
    setSettingsMessage(`Initial value updated to ${parsedValue}.`);
  };

  const applyStep = (event) => {
    event.preventDefault();

    const trimmedValue = stepInput.trim();
    const parsedValue = Number(trimmedValue);

    if (
      trimmedValue === "" ||
      !/^\d+$/.test(trimmedValue) ||
      parsedValue < 1 ||
      !Number.isSafeInteger(parsedValue)
    ) {
      setStepError("Enter a positive whole number, such as 1 or 5.");
      setSettingsMessage("");
      return;
    }

    setStep(parsedValue);
    setStepError("");
    setSettingsMessage(`Step value updated to ${parsedValue}.`);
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

            <div className="rounded-3xl p-6 bg-white/5 border border-white/10">
              <Settings className="text-purple-400 mb-4" />
              <h3 className="font-semibold">Counter Settings</h3>
              <p className="text-gray-400 text-sm mt-2">
                Choose the initial value and how much each action changes it.
              </p>

              <form onSubmit={applyInitialValue} className="mt-5">
                <label
                  htmlFor="initial-value"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Custom initial value
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="initial-value"
                    type="text"
                    inputMode="numeric"
                    value={initialInput}
                    onChange={handleInitialValueChange}
                    aria-describedby="initial-value-help initial-value-error"
                    aria-invalid={Boolean(initialError)}
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-purple-400 focus:ring-2 focus:ring-purple-400/30"
                    placeholder="Enter a whole number"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-medium transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50"
                  >
                    <Zap size={17} aria-hidden="true" />
                    Apply
                  </button>
                </div>
                <p id="initial-value-help" className="mt-2 text-xs text-gray-500">
                  Current configured initial value: {initialValue}
                </p>
                {initialError && (
                  <p
                    id="initial-value-error"
                    role="alert"
                    className="mt-2 text-sm text-red-300"
                  >
                    {initialError}
                  </p>
                )}
                {settingsMessage && (
                  <p role="status" className="mt-2 text-sm text-emerald-300">
                    {settingsMessage}
                  </p>
                )}
              </form>

              <form onSubmit={applyStep} className="mt-6 border-t border-white/10 pt-5">
                <label
                  htmlFor="step-value"
                  className="mb-2 block text-sm font-medium text-gray-200"
                >
                  Custom step value
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <input
                    id="step-value"
                    type="text"
                    inputMode="numeric"
                    value={stepInput}
                    onChange={handleStepChange}
                    aria-describedby="step-value-help step-value-error"
                    aria-invalid={Boolean(stepError)}
                    className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition placeholder:text-gray-500 focus:border-blue-400 focus:ring-2 focus:ring-blue-400/30"
                    placeholder="Enter a positive whole number"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500/20 px-4 py-3 font-medium text-blue-100 transition hover:bg-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-300"
                  >
                    <Zap size={17} aria-hidden="true" />
                    Apply
                  </button>
                </div>
                <p id="step-value-help" className="mt-2 text-xs text-gray-500">
                  Current step: {step}. Increase and decrease use this value.
                </p>
                {stepError && (
                  <p
                    id="step-value-error"
                    role="alert"
                    className="mt-2 text-sm text-red-300"
                  >
                    {stepError}
                  </p>
                )}
              </form>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
