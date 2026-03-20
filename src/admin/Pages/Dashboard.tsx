import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import AdminNavBar from "../components/AdminNavbar";

import AddPlayer from "./AddPlayer";
import ManagePlayer from "./ManagePlayer";

import AddTeam from "./AddTeam";
import ManageTeam from "./ManageTeam";

import AddTournament from "./AddTournament";
import ManageTournaments from "./ManageTournaments";

import AddMatch from "./ScheduleMatch";
import ManageMatch from "./ManageScheduleMatch";

// Props type
interface DashboardProps {
  handleLogout: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ handleLogout }) => {
  return (
    <>
      {/* Admin Navbar */}
      <AdminNavBar handleLogout={handleLogout} />

      <div className="">
        <Routes>
          <Route path="/" element={<Navigate to="add-player" />} />

          <Route path="add-player" element={<AddPlayer />} />
          <Route path="manage-player" element={<ManagePlayer />} />

          <Route path="add-team" element={<AddTeam />} />
          <Route path="manage-team" element={<ManageTeam />} />

          <Route path="add-tournament" element={<AddTournament />} />
          <Route path="manage-tournaments" element={<ManageTournaments />} />

          <Route path="add-match" element={<AddMatch />} />
          <Route path="manage-match" element={<ManageMatch />} />
          
        </Routes>
      </div>
    </>
  );
};

export default Dashboard;