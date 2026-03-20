import React from "react";
import { useNavigate } from "react-router-dom";
import "../team.css";

type Team = {
  team_id: number;
  team_name: string;
  team_logo: string;
  coach_name: string;
  captain_name: string;
  sport_type: string;
  home_city: string;
};

type TeamCardProps = {
  team: Team;
};

const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
  const navigate = useNavigate();

  return (
    <div
      className="team-card"
      onClick={() => navigate(`/user/team/${team.team_id}`)}
    >
      <div className="d-flex align-items-center">

        {/* 🖼 Logo */}
        <img
          src={`http://localhost/STMS-api/${team.team_logo}`}
          className="team-logo me-3"
        />

        {/* 📄 Content */}
        <div className="team-content">

          <h5>{team.team_name}</h5>

          <p><b>Coach:</b> {team.coach_name}</p>
          <p><b>Captain:</b> {team.captain_name}</p>
          <p><b>City:</b> {team.home_city}</p>

        </div>

      </div>
    </div>
  );
};

export default TeamCard;