import { useState } from "react";
import { RotateCcw } from "lucide-react";

const tabs = [
  "General",
  "Staff Master",
  "Time Sheet",
  "Pay Out",
  "Task Status",
  "Leave Status",
];

export default function DashboardHeader() {
  const [activeTab, setActiveTab] = useState("General");

  return (
    <div className="bg-white rounded-xl border border-gray-200 shadow-sm p-4 mb-6">
      
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-lg font-semibold text-gray-800">
          Dashboard
        </h1>

        <select className="border border-gray-300 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary">
          <option>Institute</option>
        </select>
      </div>

      <div className="flex items-center gap-2 flex-wrap">
        {tabs.map((tab) => {
          const isActive = tab === activeTab;

          return (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-1.5 rounded-full text-sm font-medium transition
                ${
                  isActive
                    ? "bg-primary text-white shadow"
                    : "border border-gray-300 text-gray-600 hover:bg-gray-100"
                }`}
            >
              {tab}
            </button>
          );
        })}

       
        <div className="flex-1" />

      
        <button className="flex items-center gap-1 text-sm font-medium text-accent hover:opacity-80">
          <RotateCcw size={14} />
          Refresh
        </button>
      </div>
    </div>
  );
}
