export const dashboardStats = {
  totalStaff: 96,
  todayPresent: 72,
  totalAbsent: 24,
  totalTasks: 19,
  completedTasks: 1,
  incompleteTasks: 18,
};

export const attendanceData = [
  { day: "Mon", present: 72, absent: 24 },
  { day: "Tue", present: 80, absent: 16 },
  { day: "Wed", present: 78, absent: 18 },
  { day: "Thu", present: 82, absent: 14 },
  { day: "Fri", present: 75, absent: 21 },
  { day: "Sat", present: 60, absent: 36 },
  { day: "Sun", present: 55, absent: 41 },
];


export const movementData = [
  {
    label: "Today",
    total: 96,
    movedOut: 14,
    gpsOff: 8,
  },
];

export type Task = {
  id: number;
  title: string;
  status: "Completed" | "Pending";
};

export const recentTasks: Task[] = [];
