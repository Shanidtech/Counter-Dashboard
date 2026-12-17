import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

function ActivityChart({ data }) {
  return (
    <section className="mt-5 rounded-3xl border border-white/10 bg-white/5 p-6">
      <div className="flex flex-col gap-1">
        <h3 className="font-semibold">Activity Chart</h3>
        <p className="text-sm text-gray-400">The latest 12 successful counter values.</p>
      </div>
      <div className="mt-5 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 10, right: 12, left: -12, bottom: 4 }}>
            <CartesianGrid stroke="#ffffff12" strokeDasharray="4 4" />
            <XAxis
              dataKey="name"
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9ca3af", fontSize: 12 }}
              interval="preserveStartEnd"
            />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9ca3af", fontSize: 12 }} width={42} />
            <Tooltip
              contentStyle={{ backgroundColor: "#171522", border: "1px solid #ffffff1a", borderRadius: "12px", color: "#ffffff" }}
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
  );
}

export default ActivityChart;
