import { NavLink, Outlet } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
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
  Menu,
  Sun,
  Moon,
  User,
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Dashboard() {
  const [isOpen, setIsOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") === "dark"
  );
  const [showProfile, setShowProfile] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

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
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="flex h-screen bg-gradient-to-br from-gray-50 via-gray-100 to-gray-200 dark:from-gray-900 dark:via-gray-950 dark:to-black">
        
        {/* Sidebar */}
        <motion.aside
          initial={{ x: -200 }}
          animate={{ x: 0 }}
          transition={{ type: "spring", stiffness: 80 }}
          className={`${
            isOpen ? "w-64" : "w-20"
          } bg-white/70 dark:bg-gray-800/70 backdrop-blur-lg shadow-xl flex flex-col transition-all duration-300 relative rounded-r-2xl`}
        >
          {/* Brand */}
          <div className="flex items-center justify-between p-4 border-b border-gray-300/40 dark:border-gray-700/40">
            {isOpen && (
              <span className="text-2xl font-extrabold bg-gradient-to-r from-blue-600 to-purple-600 text-transparent bg-clip-text">
                SecureWipe
              </span>
            )}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-200/40 dark:hover:bg-gray-700/40"
              aria-label="Toggle Sidebar"
            >
              <Menu />
            </button>
          </div>

          {/* Search */}
          {isOpen && (
            <div className="p-3">
              <input
                type="text"
                placeholder="Search..."
                className="w-full px-3 py-2 text-sm rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50/80 dark:bg-gray-700/80 dark:text-gray-200 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
            </div>
          )}

          {/* Menu */}
          <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
            {menuItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end
                className={({ isActive }) =>
                  `flex items-center gap-3 p-3 rounded-xl transition-all relative group
                  ${
                    isActive
                      ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-md"
                      : "text-gray-700 dark:text-gray-300 hover:bg-purple-100 dark:hover:bg-gray-700"
                  }`
                }
              >
                {item.icon}
                {isOpen && <span className="font-medium">{item.name}</span>}
                {!isOpen && (
                  <span className="absolute left-14 bg-black/80 text-white text-xs rounded-md px-2 py-1 opacity-0 group-hover:opacity-100 transition">
                    {item.name}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* Footer */}
          <div className="p-4 border-t border-gray-200/40 dark:border-gray-700/40 flex justify-between items-center">
            {isOpen && <span className="text-sm text-gray-600 dark:text-gray-400">© 2025</span>}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-full bg-gray-100 dark:bg-gray-700 shadow-md hover:scale-110 transition"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? (
                <Sun size={18} className="text-yellow-400" />
              ) : (
                <Moon size={18} className="text-blue-500" />
              )}
            </button>
          </div>
        </motion.aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          
          {/* Header */}
          <header className="sticky top-0 z-10 flex items-center justify-between p-4 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border-b border-gray-200/40 dark:border-gray-700/40 shadow-md">
            <h1 className="text-lg font-bold text-gray-800 dark:text-gray-200 tracking-wide">
              Dashboard
            </h1>
            <div className="relative">
              <button
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center gap-2 px-3 py-1 bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-lg hover:shadow-lg transition"
              >
                <User size={18} />
                <span className="hidden md:block font-medium">Admin</span>
              </button>
              <AnimatePresence>
                {showProfile && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="absolute right-0 mt-2 w-52 bg-white/80 dark:bg-gray-800/80 backdrop-blur-lg shadow-2xl rounded-xl overflow-hidden"
                  >
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100/60 dark:hover:bg-gray-700/60">
                      Profile
                    </button>
                    <button className="block w-full text-left px-4 py-2 hover:bg-gray-100/60 dark:hover:bg-gray-700/60">
                      Settings
                    </button>
                    <button className="block w-full text-left px-4 py-2 text-red-600 hover:bg-gray-100/60 dark:hover:bg-gray-700/60">
                      Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </header>

          {/* Outlet Content */}
          <motion.main
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 p-6 overflow-y-auto"
          >
            <Outlet />
          </motion.main>
        </div>
      </div>
    </div>
  );
}
