import { NavLink, Outlet } from "react-router-dom";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  HardDrive,
  FileCheck,
  List,
  Shield,
  BarChart3,
  Bell,
  Settings,
  HelpCircle,
} from "lucide-react";
import { useState } from "react";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(true);

  const menuItems = [
    { name: "Overview", path: "/dashboard", icon: <LayoutDashboard size={20} /> },
    { name: "Devices", path: "/dashboard/devices", icon: <HardDrive size={20} /> },
    { name: "Certificates", path: "/dashboard/certificates", icon: <FileCheck size={20} /> },
    { name: "Logs", path: "/dashboard/logs", icon: <List size={20} /> },
    { name: "Wipe Control", path: "/dashboard/wipe", icon: <Shield size={20} /> },
    { name: "Analytics", path: "/dashboard/analytics", icon: <BarChart3 size={20} /> },
    { name: "Notifications", path: "/dashboard/notifications", icon: <Bell size={20} /> },
    { name: "Settings", path: "/dashboard/settings", icon: <Settings size={20} /> },
    { name: "Support", path: "/dashboard/support", icon: <HelpCircle size={20} /> },
  ];

  return (
    <div className="flex h-screen bg-gray-100 dark:bg-gray-900">
      {/* Sidebar */}
      <motion.aside
        initial={{ x: -200 }}
        animate={{ x: 0 }}
        transition={{ type: "spring", stiffness: 80 }}
        className={`${
          isOpen ? "w-64" : "w-20"
        } bg-white dark:bg-gray-800 shadow-lg flex flex-col transition-all duration-300`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200 dark:border-gray-700">
          <span className={`text-xl font-bold text-blue-600 ${!isOpen && "hidden"}`}>
            SecureWipe
          </span>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="text-gray-600 dark:text-gray-300 hover:text-blue-600"
          >
            {isOpen ? "<" : ">"}
          </button>
        </div>

        {/* Menu */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              end
              className={({ isActive }) =>
                `flex items-center gap-3 p-3 rounded-xl transition-all cursor-pointer ${
                  isActive
                    ? "bg-blue-600 text-white shadow-lg"
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
                }`
              }
            >
              {item.icon}
              {isOpen && <span>{item.name}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Footer */}
        <div className="p-4 border-t border-gray-200 dark:border-gray-700 text-sm text-gray-500 text-center">
          {isOpen ? "© 2025 SecureWipe" : "©"}
        </div>
      </motion.aside>

      {/* Main Content */}
      <motion.main
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="flex-1 overflow-y-auto p-6 bg-gray-100 dark:bg-gray-900"
      >
        <Outlet />
      </motion.main>
    </div>
  );
}
