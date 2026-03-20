import React from "react";
import "../players.css";

type Player = {
  player_id: number;
  player_name: string;
  player_photo: string;
  age: number;
  role: string;
  team_name: string;
  jersey_number: number;
};

type PlayerCardProps = {
  player: Player;
};

const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
  return (
    <div className="player-card">

      <div className="d-flex align-items-center">

        {/* 🖼 Image */}
        <img
          src={
            player.player_photo
              ? `http://localhost/STMS-api/${player.player_photo}`
              : `https://ui-avatars.com/api/?name=${encodeURIComponent(player.player_name || "Player")}&background=random`
          }
          className="player-img me-3"
          alt={player.player_name}
          onError={(e) => {
            e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(player.player_name || "Player")}&background=random`;
          }}
        />

        {/* 📄 Content */}
        <div className="player-content">

          <h5>{player.player_name}</h5>

          <p><b>Role:</b> {player.role}</p>
          <p><b>Age:</b> {player.age}</p>
          <p><b>Team:</b> {player.team_name}</p>
          <p><b>Jersey:</b> #{player.jersey_number}</p>

        </div>

      </div>

    </div>
  );
};

export default PlayerCard;