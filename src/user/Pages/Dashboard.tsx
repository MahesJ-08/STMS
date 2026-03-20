import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import UserNavbar from "../components/UserNavbar";

import Players from "./Players";
import Teams from "./Teams";
import TeamPlayers from "./TeamPlayers";
import Tournaments from "./Tournaments";
import Matchs from "./Matchs";

// ✅ Define props type
type DashboardProps = {
  handleLogout: () => void;
};

const Dashboard: React.FC<DashboardProps> = ({ handleLogout }) => {
  return (
    <>
      {/* Navbar */}
      <UserNavbar handleLogout={handleLogout} />

      <div className="">
        <Routes>
          <Route path="/" element={<Navigate to="players" />} />
          <Route path="players" element={<Players />} />
          <Route path="teams" element={<Teams />} />
          <Route path="tournaments" element={<Tournaments />} />
          <Route path="Matchs" element={<Matchs />} />

          {/* ✅ Route with param */}
          <Route path="team/:teamId" element={<TeamPlayers />} />
        </Routes>
      </div>
    </>
  );
};

export default Dashboard;