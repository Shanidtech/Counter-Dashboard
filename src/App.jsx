import {
  Activity,
  RotateCcw,
  Plus,
  Minus,
  Settings,
  Zap,
  History as HistoryIcon,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  Hash,
  TrendingUp,
  TrendingDown,
  CheckCircle2,
  AlertTriangle,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function App() {
  const [count, setCount] = useState(0);
  const [initialValue, setInitialValue] = useState(0);
  const [step, setStep] = useState(1);
  const [minimum, setMinimum] = useState(0);
  const [maximum, setMaximum] = useState(100);
  const [initialInput, setInitialInput] = useState("0");
  const [stepInput, setStepInput] = useState("1");
  const [minimumInput, setMinimumInput] = useState("0");
  const [maximumInput, setMaximumInput] = useState("100");
  const [initialError, setInitialError] = useState("");
  const [stepError, setStepError] = useState("");
  const [limitsError, setLimitsError] = useState("");
  const [settingsMessage, setSettingsMessage] = useState("");
  const [history, setHistory] = useState([]);
  const [statistics, setStatistics] = useState({
    totalActions: 0,
    highestValue: 0,
    lowestValue: 0,
  });
  const [chartData, setChartData] = useState([{ name: "Start", value: 0 }]);
  const [toast, setToast] = useState(null);

  const showToast = (type, message) => {
    setToast({ type, message });
  };

  useEffect(() => {
    if (!toast) {
      return undefined;
    }

    const timeoutId = setTimeout(() => {
      setToast(null);
    }, 3500);

    return () => clearTimeout(timeoutId);
  }, [toast]);

  const addHistoryEntry = (action, value) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
      action,
      value,
      time: new Date().toLocaleTimeString([], {
        hour: "numeric",
        minute: "2-digit",
        second: "2-digit",
      }),
    };

    setHistory((previousHistory) => [entry, ...previousHistory]);
  };

  const recordSuccessfulAction = (action, value) => {
    addHistoryEntry(action, value);
    setStatistics((previousStatistics) => ({
      totalActions: previousStatistics.totalActions + 1,
      highestValue: Math.max(previousStatistics.highestValue, value),
      lowestValue: Math.min(previousStatistics.lowestValue, value),
    }));
    setChartData((previousData) => [
      ...previousData,
      { name: action, value },
    ].slice(-12));
    showToast("success", `${action} successful. Counter is now ${value}.`);
  };

  const increment = () => {
    const nextCount = Math.min(maximum, count + step);

    if (nextCount === count) {
      showToast("warning", `The counter is already at its maximum of ${maximum}.`);
      return;
    }

    setCount(nextCount);
    recordSuccessfulAction("Increment", nextCount);
  };
  const decrement = () => {
    const nextCount = Math.max(minimum, count - step);

    if (nextCount === count) {
      showToast("warning", `The counter is already at its minimum of ${minimum}.`);
      return;
    }

    setCount(nextCount);
    recordSuccessfulAction("Decrement", nextCount);
  };
  const reset = () => {
    setCount(initialValue);
    recordSuccessfulAction("Reset", initialValue);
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

  const handleMinimumChange = (event) => {
    setMinimumInput(event.target.value);
    setLimitsError("");
    setSettingsMessage("");
  };

  const handleMaximumChange = (event) => {
    setMaximumInput(event.target.value);
    setLimitsError("");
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
      setInitialError("Enter a valid whole number within the active limits.");
      setSettingsMessage("");
      showToast("error", "Initial value must be a valid whole number.");
      return;
    }

    if (parsedValue < minimum || parsedValue > maximum) {
      setInitialError(`Enter a value between ${minimum} and ${maximum}.`);
      setSettingsMessage("");
      showToast("error", `Initial value must be between ${minimum} and ${maximum}.`);
      return;
    }

    setInitialValue(parsedValue);
    setCount(parsedValue);
    recordSuccessfulAction("Custom initial value", parsedValue);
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
      showToast("error", "Step must be a positive whole number.");
      return;
    }

    setStep(parsedValue);
    setStepError("");
    setSettingsMessage(`Step value updated to ${parsedValue}.`);
    showToast("success", `Step value updated to ${parsedValue}.`);
  };

  const applyLimits = (event) => {
    event.preventDefault();

    const trimmedMinimum = minimumInput.trim();
    const trimmedMaximum = maximumInput.trim();
    const parsedMinimum = Number(trimmedMinimum);
    const parsedMaximum = Number(trimmedMaximum);

    if (
      trimmedMinimum === "" ||
      !/^-?\d+$/.test(trimmedMinimum) ||
      !Number.isSafeInteger(parsedMinimum) ||
      trimmedMaximum === "" ||
      !/^-?\d+$/.test(trimmedMaximum) ||
      !Number.isSafeInteger(parsedMaximum)
    ) {
      setLimitsError("Minimum and maximum must be valid whole numbers.");
      setSettingsMessage("");
      showToast("error", "Minimum and maximum must be whole numbers.");
      return;
    }

    if (parsedMinimum > parsedMaximum) {
      setLimitsError("Minimum must be less than or equal to maximum.");
      setSettingsMessage("");
      showToast("error", "Minimum cannot be greater than maximum.");
      return;
    }

    if (initialValue < parsedMinimum || initialValue > parsedMaximum) {
      setLimitsError(
        `The configured initial value must be between ${parsedMinimum} and ${parsedMaximum}.`,
      );
      setSettingsMessage("");
      showToast("error", "Limits would exclude the configured initial value.");
      return;
    }

    setMinimum(parsedMinimum);
    setMaximum(parsedMaximum);
    setCount((prev) => Math.min(parsedMaximum, Math.max(parsedMinimum, prev)));
    setLimitsError("");
    setSettingsMessage(`Limits updated to ${parsedMinimum}–${parsedMaximum}.`);
    showToast("success", `Limits updated to ${parsedMinimum}–${parsedMaximum}.`);
  };

  const toastAppearance = {
    success: {
      icon: CheckCircle2,
      container: "border-emerald-400/30 bg-emerald-500/15 text-emerald-100",
    },
    warning: {
      icon: AlertTriangle,
      container: "border-amber-400/30 bg-amber-500/15 text-amber-100",
    },
    error: {
      icon: AlertTriangle,
      container: "border-red-400/30 bg-red-500/15 text-red-100",
    },
  };
  const activeToastAppearance = toast
    ? toastAppearance[toast.type] ?? toastAppearance.error
    : null;
  const ToastIcon = activeToastAppearance?.icon;

  return (
    <>
      {toast && activeToastAppearance && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          aria-live="polite"
          className={`fixed right-5 top-5 z-50 flex max-w-sm items-start gap-3 rounded-2xl border px-4 py-3 shadow-2xl backdrop-blur ${activeToastAppearance.container}`}
        >
          <ToastIcon size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
          <p className="flex-1 text-sm font-medium">{toast.message}</p>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Close notification"
            className="rounded-lg p-1 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/50"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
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

              <form onSubmit={applyLimits} className="mt-6 border-t border-white/10 pt-5">
                <p className="text-sm font-medium text-gray-200">Counter limits</p>
                <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="minimum-value"
                      className="mb-2 block text-xs text-gray-400"
                    >
                      Minimum
                    </label>
                    <input
                      id="minimum-value"
                      type="text"
                      inputMode="numeric"
                      value={minimumInput}
                      onChange={handleMinimumChange}
                      aria-describedby="limits-help limits-error"
                      aria-invalid={Boolean(limitsError)}
                      className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-400/30"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="maximum-value"
                      className="mb-2 block text-xs text-gray-400"
                    >
                      Maximum
                    </label>
                    <input
                      id="maximum-value"
                      type="text"
                      inputMode="numeric"
                      value={maximumInput}
                      onChange={handleMaximumChange}
                      aria-describedby="limits-help limits-error"
                      aria-invalid={Boolean(limitsError)}
                      className="w-full rounded-xl border border-white/10 bg-black/20 px-4 py-3 text-white outline-none transition focus:border-violet-400 focus:ring-2 focus:ring-violet-400/30"
                    />
                  </div>
                </div>
                <p id="limits-help" className="mt-2 text-xs text-gray-500">
                  Active range: {minimum} to {maximum}. Values cannot cross these boundaries.
                </p>
                <button
                  type="submit"
                  className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500/20 px-4 py-3 font-medium text-violet-100 transition hover:bg-violet-500/30 focus:outline-none focus:ring-2 focus:ring-violet-300"
                >
                  <Settings size={17} aria-hidden="true" />
                  Apply limits
                </button>
                {limitsError && (
                  <p
                    id="limits-error"
                    role="alert"
                    className="mt-2 text-sm text-red-300"
                  >
                    {limitsError}
                  </p>
                )}
              </form>
            </div>
          </div>

          <section className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {[
              {
                label: "Current value",
                value: count,
                icon: Hash,
                accent: "text-purple-300",
              },
              {
                label: "Total actions",
                value: statistics.totalActions,
                icon: Activity,
                accent: "text-blue-300",
              },
              {
                label: "Highest value",
                value: statistics.highestValue,
                icon: TrendingUp,
                accent: "text-emerald-300",
              },
              {
                label: "Lowest value",
                value: statistics.lowestValue,
                icon: TrendingDown,
                accent: "text-amber-300",
              },
            ].map((statistic) => {
              const StatisticIcon = statistic.icon;

              return (
                <article
                  key={statistic.label}
                  className="rounded-3xl border border-white/10 bg-white/5 p-5"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-gray-400">{statistic.label}</p>
                    <StatisticIcon
                      className={statistic.accent}
                      size={19}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-4 text-3xl font-semibold text-white">
                    {statistic.value}
                  </p>
                </article>
              );
            })}
          </section>

          <section className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-1">
              <h3 className="font-semibold">Activity Chart</h3>
              <p className="text-sm text-gray-400">
                The latest 12 successful counter values.
              </p>
            </div>
            <div className="mt-5 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart
                  data={chartData}
                  margin={{ top: 10, right: 12, left: -12, bottom: 4 }}
                >
                  <CartesianGrid stroke="#ffffff12" strokeDasharray="4 4" />
                  <XAxis
                    dataKey="name"
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    interval="preserveStartEnd"
                  />
                  <YAxis
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: "#9ca3af", fontSize: 12 }}
                    width={42}
                  />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#171522",
                      border: "1px solid #ffffff1a",
                      borderRadius: "12px",
                      color: "#ffffff",
                    }}
                    labelStyle={{ color: "#c4b5fd" }}
                    formatter={(value) => [value, "Value"]}
                  />
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke="#a855f7"
                    strokeWidth={3}
                    dot={{ r: 4, fill: "#a855f7", strokeWidth: 0 }}
                    activeDot={{ r: 6, fill: "#c4b5fd", stroke: "#ffffff" }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3">
                <div className="rounded-xl bg-purple-500/10 p-3">
                  <HistoryIcon className="text-purple-300" size={20} aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-semibold">Activity History</h3>
                  <p className="mt-1 text-sm text-gray-400">
                    Your latest successful counter actions.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => {
                  setHistory([]);
                  showToast("success", "Activity history cleared.");
                }}
                disabled={history.length === 0}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-2 text-sm font-medium transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50 disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Trash2 size={16} aria-hidden="true" />
                Clear history
              </button>
            </div>

            {history.length === 0 ? (
              <div className="mt-5 rounded-2xl border border-dashed border-white/10 px-5 py-10 text-center">
                <HistoryIcon className="mx-auto text-gray-600" size={28} aria-hidden="true" />
                <p className="mt-3 text-sm font-medium text-gray-300">No activity yet</p>
                <p className="mt-1 text-sm text-gray-500">
                  Change the counter to see successful actions here.
                </p>
              </div>
            ) : (
              <div className="mt-5 space-y-3" aria-live="polite">
                {history.map((entry) => {
                  const isIncrement = entry.action === "Increment";
                  const isDecrement = entry.action === "Decrement";
                  const EntryIcon = isIncrement
                    ? ArrowUpRight
                    : isDecrement
                      ? ArrowDownRight
                      : entry.action === "Reset"
                        ? RotateCcw
                        : Settings;

                  return (
                    <div
                      key={entry.id}
                      className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/10 px-4 py-3"
                    >
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="rounded-lg bg-white/10 p-2">
                          <EntryIcon className="text-purple-300" size={17} aria-hidden="true" />
                        </div>
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium text-gray-100">
                            {entry.action}
                          </p>
                          <p className="text-xs text-gray-500">{entry.time}</p>
                        </div>
                      </div>
                      <p className="shrink-0 text-lg font-semibold text-white">
                        {entry.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      </div>
    </>
  );
}

export default App;
