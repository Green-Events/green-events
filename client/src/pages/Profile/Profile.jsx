import { useState } from "react";
import Notifications from "./Notifications";
import Settings from "./Settings";
import "./profile.css";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("notifications");

  return (
    <div className="profile-container">
      {/* Top profile section */}
      <div className="profile-header">
        <div className="avatar-circle">
          <span>👤</span>
        </div>
        <h3>Shwetha Mandakini</h3>
      </div>

      {/* Tabs */}
      <div className="profile-tabs">
        <button
          className={activeTab === "notifications" ? "active" : ""}
          onClick={() => setActiveTab("notifications")}
        >
        Notifications
        </button>

        <button
          className={activeTab === "settings" ? "active" : ""}
          onClick={() => setActiveTab("settings")}
        >
          Settings
        </button>
      </div>

      {/* Content */}
      <div className="profile-content">
        {activeTab === "notifications" ? <Notifications /> : <Settings />}
      </div>
    </div>
  );
};

export default Profile;
