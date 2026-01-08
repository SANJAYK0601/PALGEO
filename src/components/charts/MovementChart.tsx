import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from "recharts";

type MovementData = {
  label: string;
  total: number;
  movedOut: number;
  gpsOff: number;
};

type Props = {
  data: MovementData[];
};

export default function MovementChart({ data }: Props) {
  const isEmpty = !data || data.length === 0;

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-5">
      <h3 className="text-sm font-semibold text-gray-800 mb-4">
        Staff Movement Report
      </h3>

      {isEmpty ? (
        <div className="flex items-center justify-center h-[240px] text-sm text-gray-400">
          No movement data recorded
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={240}>
          <BarChart
            data={data}
            barSize={22}
            margin={{ top: 10, right: 20, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
              stroke="#e5e7eb"
            />

            <XAxis
              dataKey="label"
              tick={{ fontSize: 12 }}
              stroke="#9ca3af"
            />

            <YAxis
              tick={{ fontSize: 12 }}
              stroke="#9ca3af"
            />

            <Tooltip
              cursor={{ fill: "rgba(99, 102, 241, 0.08)" }}
            />

            <Legend
              verticalAlign="top"
              align="right"
              iconType="circle"
            />

            <Bar
              dataKey="total"
              name="Total Staff"
              fill="#6366f1"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="movedOut"
              name="Moved Out"
              fill="#f59e0b"
              radius={[6, 6, 0, 0]}
            />

            <Bar
              dataKey="gpsOff"
              name="GPS Off"
              fill="#ef4444"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
