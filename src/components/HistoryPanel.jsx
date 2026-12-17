import {
  ArrowDownRight,
  ArrowUpRight,
  History as HistoryIcon,
  RotateCcw,
  Settings,
  Trash2,
} from "lucide-react";

function HistoryPanel({ history, clearHistory }) {
  return (
    <section className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-purple-500/10 p-3">
            <HistoryIcon className="text-purple-300" size={20} aria-hidden="true" />
          </div>
          <div>
            <h3 className="font-semibold">Activity History</h3>
            <p className="mt-1 text-sm text-gray-400">Your latest successful counter actions.</p>
          </div>
        </div>
        <button
          type="button"
          onClick={clearHistory}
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
          <p className="mt-1 text-sm text-gray-500">Change the counter to see successful actions here.</p>
        </div>
      ) : (
        <div className="mt-5 space-y-3" aria-live="polite">
          {history.map((entry) => {
            const EntryIcon = entry.action === "Increment"
              ? ArrowUpRight
              : entry.action === "Decrement"
                ? ArrowDownRight
                : entry.action === "Reset"
                  ? RotateCcw
                  : Settings;

            return (
              <div key={entry.id} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-black/10 px-4 py-3">
                <div className="flex min-w-0 items-center gap-3">
                  <div className="rounded-lg bg-white/10 p-2">
                    <EntryIcon className="text-purple-300" size={17} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-gray-100">{entry.action}</p>
                    <p className="text-xs text-gray-500">{entry.time}</p>
                  </div>
                </div>
                <p className="shrink-0 text-lg font-semibold text-white">{entry.value}</p>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default HistoryPanel;
