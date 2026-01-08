import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

type AttendanceItem = {
  day: string;
  present: number;
  absent: number;
};

export default function AttendanceChart({ data }: { data: AttendanceItem[] }) {
  const chartData = {
    labels: data.map((d) => d.day),
    datasets: [
      {
        label: "Present",
        data: data.map((d) => d.present),
        backgroundColor: "#3b82f6",
      },
      {
        label: "Absent",
        data: data.map((d) => d.absent),
        backgroundColor: "#f43f5e",
      },
    ],
  };

  return (
    <div className="bg-white rounded-xl p-5 shadow">
      <h3 className="text-lg font-semibold mb-4">
        Recent Attendance (7 days)
      </h3>

      <div className="h-[300px]">
        <Bar data={chartData} options={{ responsive: true, maintainAspectRatio: false }} />
      </div>
    </div>
  );
}
