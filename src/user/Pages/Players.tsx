import React, { useEffect, useState } from "react";
import PlayerCard from "../components/PlayerCard";
import "../players.css";

type Player = {
  player_id: number;
  player_name: string;
  age: number;
  role: string;
  team_id: number;
  team_name: string;
  jersey_number: number;
  player_photo: string;
};

const Players: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);

  const fetchPlayers = async () => {
    try {
      const res = await fetch("http://localhost/STMS-api/get_players.php");
      const data = await res.json();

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
    fetchPlayers();
  }, []);

  return (
    <div className="players-page container-fluid">

      <h3 className="mb-4">👤 Players</h3>

      <div className="row">
        {players.length > 0 ? (
          players.map((player) => (
            <div key={player.player_id} className="col-md-4 col-sm-6 mb-4">
              <PlayerCard player={player} />
            </div>
          ))
        ) : (
          <p>No players found.</p>
        )}
      </div>

    </div>
  );
};

export default Players;