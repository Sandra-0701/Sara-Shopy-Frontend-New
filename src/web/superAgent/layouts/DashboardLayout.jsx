import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function SuperAgentDashboardLayout() {
  return (
    <div className="flex h-screen">


      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="flex-1 bg-gray-100 p-6 overflow-y-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
