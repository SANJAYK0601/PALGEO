import { useState } from "react";
import {
  LayoutDashboard,
  User,
  Database,
  MapPin,
  Bell,
  ClipboardList,
  Settings,
} from "lucide-react";

const menu = [
  { icon: LayoutDashboard, label: "Dashboard" },
  { icon: User, label: "Profile" },
  { icon: Database, label: "Master Data" },
  { icon: MapPin, label: "GeoFence" },
  { icon: ClipboardList, label: "Task Allocation" },
  { icon: Bell, label: "Notifications" },
  { icon: Settings, label: "Admin Configurations" },
];

export default function Sidebar() {
  const [active, setActive] = useState("Dashboard");

  return (
    <aside className="hidden md:flex w-64 bg-white border-r border-gray-200 min-h-screen">
      <div className="flex flex-col w-full">
        {/* Profile Section */}
        <div className="px-4 py-6 text-center border-b border-gray-200">
          <img
            src="/avatar.png"
            alt="User"
            className="w-16 h-16 mx-auto rounded-full border"
          />
          <h2 className="mt-3 text-sm font-semibold text-gray-800">
            CLOCKTOS INFOTECH
          </h2>
        </div>

        {/* Search */}
        <div className="px-4 py-4">
          <input
            placeholder="Search..."
            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 space-y-1 text-sm">
          {menu.map(({ icon: Icon, label }) => {
            const isActive = active === label;

            return (
              <button
                key={label}
                onClick={() => setActive(label)}
                className={`flex items-center w-full px-3 py-2.5 rounded-lg transition
                  ${
                    isActive
                      ? "bg-primary text-white shadow-sm"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
              >
                <Icon className="w-5 h-5 mr-3" />
                <span className="font-medium">{label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </aside>
  );
}
