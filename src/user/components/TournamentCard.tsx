import React from "react";
import "../tournaments.css";

const TournamentCard = ({ tournament, onClick }: any) => {
  return (
    <div className="col-md-4 col-sm-6 mb-4">
      <div className="sports-card" onClick={onClick}>
        <img
          src={`http://localhost/STMS-api/uploads/tournament/${tournament.banner_image}`}
          className="card-img"
        />

        <h5 className="fw-bold mb-3">{tournament.tournament_name}</h5>

        <div className="tournament-info">
          <div className="info-row">
            <span className="label">🏅 Sport</span>
            <span className="value">{tournament.sport_type}</span>
          </div>

          <div className="info-row">
            <span className="label">📅 Start</span>
            <span className="value">{tournament.start_date}</span>
          </div>

          <div className="info-row">
            <span className="label">📅 End</span>
            <span className="value">{tournament.end_date}</span>
          </div>
        </div>

        <p className="text-light mt-2 mb-0">{tournament.description}</p>
      </div>
    </div>
  );
};

export default TournamentCard;
