import {
  Users,
  UserCheck,
  UserX,
  ClipboardList,
  CheckCircle,
  XCircle,
} from "lucide-react";

import DashboardHeader from "../components/layout/DashboardHeader";
import StatCard from "../components/cards/StatCard";
import AttendanceChart from "../components/charts/AttendanceChart";
import AIInsights from "../components/ai/AIInsights";

export default function Dashboard() {
  const stats = {
    totalStaff: 96,
    todayPresent: 90,
    totalAbsent: 6,
    totalTasks: 19,
    completedTasks: 1,
    incompleteTasks: 18,
  };

  const attendanceData = [
    { day: "Mon", present: 90, absent: 6 },
    { day: "Tue", present: 92, absent: 4 },
    { day: "Wed", present: 95, absent: 1 },
    { day: "Thu", present: 93, absent: 3 },
    { day: "Fri", present: 91, absent: 5 },
    { day: "Sat", present: 89, absent: 7 },
    { day: "Sun", present: 94, absent: 2 },
  ];

  return (
    <main className="flex-1 bg-[#f4f6f9] p-6 space-y-6 overflow-auto">
      <DashboardHeader />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-4">
        <StatCard title="Total Staff" value={stats.totalStaff} icon={Users} bgColor="bg-indigo-500" />
        <StatCard title="Today Present" value={stats.todayPresent} icon={UserCheck} bgColor="bg-cyan-500" />
        <StatCard title="Total Absent" value={stats.totalAbsent} icon={UserX} bgColor="bg-orange-500" />
        <StatCard title="Total Task" value={stats.totalTasks} icon={ClipboardList} bgColor="bg-purple-500" />
        <StatCard title="Completed Task" value={stats.completedTasks} icon={CheckCircle} bgColor="bg-blue-500" />
        <StatCard title="Incomplete Task" value={stats.incompleteTasks} icon={XCircle} bgColor="bg-emerald-500" />
      </div>

      
      <AttendanceChart data={attendanceData} />

      
      <AIInsights stats={stats} />
    </main>
  );
}
