import type { ComponentType } from "react";

type StatCardProps = {
  title: string;
  value: number;
  bgColor: string;
  icon: ComponentType<{ className?: string }>;
};

export default function StatCard({
  title,
  value,
  bgColor,
  icon: Icon,
}: StatCardProps) {
  return (
    <div
      className={`rounded-xl p-5 flex items-center justify-between shadow ${bgColor}`}
    >
      <div>
        <p className="text-sm text-white/80">{title}</p>
        <h2 className="text-3xl font-bold text-white">{value}</h2>
      </div>

      <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center">
        <Icon className="w-6 h-6 text-gray-700" />
      </div>
    </div>
  );
}
