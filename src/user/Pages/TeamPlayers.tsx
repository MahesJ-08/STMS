import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import "../team.css";

type Player = {
  player_id: number;
  player_name: string;
  player_photo: string;
  role: string;
  age: number;
  jersey_number: number;
};

type ApiResponse = {
  status: boolean;
  data: Player[];
};

const TeamPlayers: React.FC = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const navigate = useNavigate();

  const [players, setPlayers] = useState<Player[]>([]);

  const fetchPlayers = async () => {
    try {
      const res = await fetch(
        `http://localhost/STMS-api/getPlayersByTeam.php?team_id=${teamId}`
      );

      const data: ApiResponse = await res.json();

      if (data.status) {
        setPlayers(data.data);
      } else {
        setPlayers([]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (teamId) fetchPlayers();
  }, [teamId]);

  return (
    <div className="players-page container-fluid">

      {/* 🔙 Back */}
      <button
        className="btn back-btn mb-3"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <h3 className="mb-4">👤 Team Players</h3>

      <div className="row">

        {players.length > 0 ? (
          players.map((player) => (

            <div key={player.player_id} className="col-md-4 col-sm-6 mb-4">

              <div className="player-card">

                <div className="d-flex align-items-center">

                  {/* 🖼 Image */}
                  <img
                    src={`http://localhost/STMS-api/${player.player_photo}`}
                    className="player-img me-3"
                  />

                  {/* 📄 Content */}
                  <div className="player-content">

                    <h6>{player.player_name}</h6>

                    <p><b>Role:</b> {player.role}</p>
                    <p><b>Age:</b> {player.age}</p>
                    <p><b>Jersey:</b> {player.jersey_number}</p>

                  </div>

                </div>

              </div>

            </div>

          ))
        ) : (
          <p>No players found.</p>
        )}

      </div>

    </div>
  );
};

export default TeamPlayers;