import Sidebar from "../components/Sidebar";
import "./DashboardLayout.css";

const DashboardLayout = ({ children }) => {
  return (
    <div className="dashboard-layout">
      <Sidebar />

      <main className="dashboard-content">
        {children}
      </main>

      {/* Right-side gradient panel */}
      <div className="right-gradient-panel" />
    </div>
  );
};

export default DashboardLayout;
