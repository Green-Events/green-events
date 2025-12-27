import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import {
  Home,
  Heart,
  Users,
  Calendar,
  User,
  LogOut,
} from "lucide-react";
import "./Sidebar.css";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <div className="sidebar">
      <div>
        <div className="sidebar-logo">
          <img src="/logo.png" alt="NSBM" width="24" />
          <h2>Green Events</h2>
        </div>

        <div className="sidebar-menu">
          <NavLink
            to="/"
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <Home /> Home
          </NavLink>

          <NavLink
             to="/happening-today"
              className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
             }
          >
            <Calendar /> Happening Today
          </NavLink>


          <NavLink
            to="/join"
            className={({ isActive }) =>
              isActive ? "sidebar-link active" : "sidebar-link"
            }
          >
            <Heart /> Join with us
          </NavLink>

          {/* STUDENT ONLY */}
          {user?.role === "student" && (
            <NavLink
              to="/clubs"
              className={({ isActive }) =>
                isActive ? "sidebar-link active" : "sidebar-link"
              }
            >
              <Users /> Clubs
            </NavLink>
          )}

          {/* ADMIN ONLY */}
          {user?.role === "admin" && (
            <>
              <NavLink
                to="/manage-posts"
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <Calendar /> Manage Posts
              </NavLink>

              <NavLink
                to="/event-approval"
                className={({ isActive }) =>
                  isActive ? "sidebar-link active" : "sidebar-link"
                }
              >
                <Calendar /> Event Approval
              </NavLink>
            </>
          )}
        </div>
      </div>

      <div className="sidebar-bottom">
        <NavLink
          to="/profile"
          className={({ isActive }) =>
            isActive ? "sidebar-link active" : "sidebar-link"
          }
        >
          <User /> Profile
        </NavLink>

        <NavLink to="/logout" className="sidebar-link">
          <LogOut /> Logout
        </NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
