
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";
import DashboardErrorBoundary from "../components/DashboardErrorBoundary";

export default function DashboardLayout() {
  return (
    <div className="app-shell">
      <Navbar />
      <main className="app-content">
        <DashboardErrorBoundary>
          <Outlet />
        </DashboardErrorBoundary>
      </main>
    </div>
  );
}
