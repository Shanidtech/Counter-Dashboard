import { Settings, Zap } from "lucide-react";

function SettingsPanel({
  initialValue,
  step,
  minimum,
  maximum,
  initialInput,
  stepInput,
  minimumInput,
  maximumInput,
  initialError,
  stepError,
  limitsError,
  settingsMessage,
  handleInitialValueChange,
  handleStepChange,
  handleMinimumChange,
  handleMaximumChange,
  applyInitialValue,
  applyStep,
  applyLimits,
}) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <Settings className="mb-4 text-purple-400" />
      <h3 className="font-semibold">Counter Settings</h3>
      <p className="mt-2 text-sm text-gray-400">
        Choose the initial value and how much each action changes it.
      </p>

      <form onSubmit={applyInitialValue} className="mt-5">
        <label htmlFor="initial-value" className="mb-2 block text-sm font-medium text-gray-200">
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
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-white/10 px-4 py-3 font-medium transition hover:bg-white/20 focus:outline-none focus:ring-2 focus:ring-white/50">
            <Zap size={17} aria-hidden="true" />
            Apply
          </button>
        </div>
        <p id="initial-value-help" className="mt-2 text-xs text-gray-500">
          Current configured initial value: {initialValue}
        </p>
        {initialError && <p id="initial-value-error" role="alert" className="mt-2 text-sm text-red-300">{initialError}</p>}
        {settingsMessage && <p role="status" className="mt-2 text-sm text-emerald-300">{settingsMessage}</p>}
      </form>

      <form onSubmit={applyStep} className="mt-6 border-t border-white/10 pt-5">
        <label htmlFor="step-value" className="mb-2 block text-sm font-medium text-gray-200">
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
          <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-500/20 px-4 py-3 font-medium text-blue-100 transition hover:bg-blue-500/30 focus:outline-none focus:ring-2 focus:ring-blue-300">
            <Zap size={17} aria-hidden="true" />
            Apply
          </button>
        </div>
        <p id="step-value-help" className="mt-2 text-xs text-gray-500">
          Current step: {step}. Increase and decrease use this value.
        </p>
        {stepError && <p id="step-value-error" role="alert" className="mt-2 text-sm text-red-300">{stepError}</p>}
      </form>

      <form onSubmit={applyLimits} className="mt-6 border-t border-white/10 pt-5">
        <p className="text-sm font-medium text-gray-200">Counter limits</p>
        <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div>
            <label htmlFor="minimum-value" className="mb-2 block text-xs text-gray-400">Minimum</label>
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
            <label htmlFor="maximum-value" className="mb-2 block text-xs text-gray-400">Maximum</label>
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
        <button type="submit" className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-violet-500/20 px-4 py-3 font-medium text-violet-100 transition hover:bg-violet-500/30 focus:outline-none focus:ring-2 focus:ring-violet-300">
          <Settings size={17} aria-hidden="true" />
          Apply limits
        </button>
        {limitsError && <p id="limits-error" role="alert" className="mt-2 text-sm text-red-300">{limitsError}</p>}
      </form>
    </div>
  );
}

export default SettingsPanel;
