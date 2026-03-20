import React from "react";
import { Link } from "react-router-dom";
import {
  FaUserShield,
  FaUser,
  FaUsers,
  FaFutbol,
  FaTrophy,
  FaSignOutAlt,
} from "react-icons/fa";
import "./AdminNavbar.css";

interface AdminNavbarProps {
  handleLogout: () => void;
}

const AdminNavbar: React.FC<AdminNavbarProps> = ({ handleLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg admin-navbar">
      <div className="container-fluid">
        {/* BRAND */}
        <span className="navbar-brand brand">
          <FaUserShield /> STMS Admin
        </span>

        {/* TOGGLER */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#adminNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* NAV ITEMS */}
        <div className="collapse navbar-collapse" id="adminNavbar">
          <ul className="navbar-nav me-auto">
            {/* PLAYER */}
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link custom-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                <FaUser /> Player
              </a>
              <ul className="dropdown-menu custom-dropdown">
                <li>
                  <Link className="dropdown-item" to="/admin/add-player">
                    Add Player
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/manage-player">
                    Manage Player
                  </Link>
                </li>
              </ul>
            </li>

            {/* TEAM */}
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                <FaUsers /> Team
              </a>
              <ul className="dropdown-menu custom-dropdown">
                <li>
                  <Link className="dropdown-item" to="/admin/add-team">
                    Add Team
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/manage-team">
                    Manage Team
                  </Link>
                </li>
              </ul>
            </li>

            {/* TOURNAMENT */}
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                <FaFutbol /> Tournament
              </a>
              <ul className="dropdown-menu custom-dropdown">
                <li>
                  <Link className="dropdown-item" to="/admin/add-tournament">
                    Add Tournament
                  </Link>
                </li>
                <li>
                  <Link
                    className="dropdown-item"
                    to="/admin/manage-tournaments"
                  >
                    Manage Tournament
                  </Link>
                </li>
              </ul>
            </li>

            {/* MATCH */}
            <li className="nav-item dropdown">
              <a
                href="#"
                className="nav-link dropdown-toggle"
                role="button"
                data-bs-toggle="dropdown"
              >
                <FaTrophy /> Matches
              </a>
              <ul className="dropdown-menu custom-dropdown">
                <li>
                  <Link className="dropdown-item" to="/admin/add-match">
                    Schedule Match
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="/admin/manage-match">
                    Manage Matches
                  </Link>
                </li>
              </ul>
            </li>
          </ul>

          {/* LOGOUT */}
          <button className="logout-btn" onClick={handleLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default AdminNavbar;
