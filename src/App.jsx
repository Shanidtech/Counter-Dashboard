import ActivityChart from "./components/ActivityChart";
import CounterCard from "./components/CounterCard";
import Header from "./components/Header";
import HistoryPanel from "./components/HistoryPanel";
import SettingsPanel from "./components/SettingsPanel";
import StatsCards from "./components/StatsCards";
import Toast from "./components/Toast";
import useCounter from "./hooks/useCounter";

function App() {
  const counter = useCounter();

  return (
    <>
      <Toast toast={counter.toast} onClose={counter.closeToast} />
      <div className="min-h-screen bg-[#09090f] p-5 text-white md:p-8">
        <div className="mx-auto max-w-7xl">
          <Header />

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="md:col-span-2">
              <CounterCard
                count={counter.count}
                increment={counter.increment}
                decrement={counter.decrement}
                reset={counter.reset}
              />
            </div>
            <SettingsPanel {...counter} />
          </div>

          <StatsCards count={counter.count} statistics={counter.statistics} />
          <ActivityChart data={counter.chartData} />
          <HistoryPanel
            history={counter.history}
            clearHistory={counter.clearHistory}
          />
        </div>
      </div>
    </>
  );
}

export default App;
