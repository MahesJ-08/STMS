import React from "react";
import "../matches.css";

const MatchCard = ({ match }: any) => {
  return (
    <div className="match-card">

      {/* Teams */}
      <div className="match-teams">
        {/* Team A */}
        <div className="text-center">
          <img
            src={match.team_a_logo ? `http://localhost/STMS-api/${match.team_a_logo}` : ""}
            className="team-logo"
          />
          <div className="team-name">{match.team_a_name || "Team A"}</div>
        </div>

        {/* VS */}
        <div className="vs-text">VS</div>

        {/* Team B */}
        <div className="text-center">
          <img
            src={match.team_b_logo ? `http://localhost/STMS-api/${match.team_b_logo}` : ""}
            className="team-logo"
          />
          <div className="team-name">{match.team_b_name || "Team B"}</div>
        </div>
      </div>

      {/* Match Info */}
      <div className="match-info">
        <div className="info-row">
          <span className="label">📅 Date</span>
          <span className="value">{match.match_date}</span>
        </div>

        <div className="info-row">
          <span className="label">📍 Venue</span>
          <span className="value">{match.venue}</span>
        </div>

        <div className="info-row">
          <span className="label">📊 Status</span>
          <span className="value">{match.match_status}</span>
        </div>

        <div className="info-row">
          <span className="label">🏆 Winner</span>
          <span className="value">{match.winner_name || "TBD"}</span>
        </div>
      </div>

    </div>
  );
};

export default MatchCard;