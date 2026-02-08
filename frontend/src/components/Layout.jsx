import { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true); // ✅ open by default on desktop

  return (
    <div className="min-h-screen bg-gray-50">
      <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />

      <div className="flex w-full">
        {/* Mobile overlay */}
        {sidebarOpen && (
          <div
            className="fixed inset-0 bg-black/40 z-40 md:hidden"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <div
          className={`fixed top-[60px] left-0 h-[calc(100vh-60px)] bg-white z-50 
          w-56 shadow-md transition-transform duration-300
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
        >
          <Sidebar />
        </div>

        {/* Main content */}
        <div
          className={`flex-1 w-full pt-[70px] px-3 transition-all duration-300
          ${sidebarOpen ? "md:ml-56 md:px-6" : "md:ml-0 md:px-10"}`}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
