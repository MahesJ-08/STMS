import React from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FaHome,
  FaFutbol,
  FaUsers,
  FaSignOutAlt,
  FaTrophy,
} from "react-icons/fa";
import "../userNavbar.css";

type UserNavbarProps = {
  handleLogout: () => void;
};

const UserNavbar: React.FC<UserNavbarProps> = ({ handleLogout }) => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark sports-navbar shadow-lg">
      <div className="container-fluid">

        {/* 🏷 Brand */}
        <Link className="navbar-brand d-flex align-items-center fw-bold sports-brand" to="/">
          <FaTrophy className="me-2" /> STMS Arena
        </Link>

        {/* 📱 Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#userNavbar"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* 🔗 Links */}
        <div className="collapse navbar-collapse" id="userNavbar">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <NavLink className="nav-link sports-link" to="/user/players">
                <FaUsers className="me-1" /> Players
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link sports-link" to="/user/teams">
                <FaFutbol className="me-1" /> Teams
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link sports-link" to="/user/tournaments">
                <FaTrophy className="me-1" /> Tournaments
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink className="nav-link sports-link" to="/user/matchs">
                <FaFutbol className="me-1" /> Matches
              </NavLink>
            </li>

          </ul>

          {/* 🚪 Logout */}
          <button
            className="btn logout-btn d-flex align-items-center px-3"
            onClick={handleLogout}
          >
            <FaSignOutAlt className="me-2" /> Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;