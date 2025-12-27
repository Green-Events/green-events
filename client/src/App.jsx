import { Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import { AuthProvider } from "./context/AuthContext";

import Home from "./pages/Home";
import Clubs from "./pages/Clubs";
import ManagePosts from "./pages/ManagePosts";
import EventApproval from "./pages/EventApproval";


function App() {
  return (
    <AuthProvider>
      <DashboardLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/clubs" element={<Clubs />} />
          <Route path="/manage-posts" element={<ManagePosts />} />
          <Route path="/event-approval" element={<EventApproval />} />
        </Routes>
      </DashboardLayout>
    </AuthProvider>
  );
}

export default App;
