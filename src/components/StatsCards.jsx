import { Activity, Hash, TrendingDown, TrendingUp } from "lucide-react";

function StatsCards({ count, statistics }) {
  const cards = [
    { label: "Current value", value: count, icon: Hash, accent: "text-purple-300" },
    { label: "Total actions", value: statistics.totalActions, icon: Activity, accent: "text-blue-300" },
    { label: "Highest value", value: statistics.highestValue, icon: TrendingUp, accent: "text-emerald-300" },
    { label: "Lowest value", value: statistics.lowestValue, icon: TrendingDown, accent: "text-amber-300" },
  ];

  return (
    <section className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {cards.map((card) => {
        const CardIcon = card.icon;

        return (
          <article key={card.label} className="rounded-3xl border border-white/10 bg-white/5 p-5">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-400">{card.label}</p>
              <CardIcon className={card.accent} size={19} aria-hidden="true" />
            </div>
            <p className="mt-4 text-3xl font-semibold text-white">{card.value}</p>
          </article>
        );
      })}
    </section>
  );
}

export default StatsCards;
