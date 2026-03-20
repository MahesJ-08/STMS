import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import "./ManagePlayer.css";

// Types
interface Player {
  player_id: string;
  player_name: string;
  age: string;
  role: string;
  team_id: string;
  team_name: string;
  jersey_number: string;
  player_photo: string;
}

interface Team {
  team_id: string;
  team_name: string;
}

const defaultPlayer: Player = {
  player_id: "",
  player_name: "",
  age: "",
  role: "",
  team_id: "",
  team_name: "",
  jersey_number: "",
  player_photo: "",
};

const ManagePlayer: React.FC = () => {
  const [players, setPlayers] = useState<Player[]>([]);
  const [editData, setEditData] = useState<Player>(defaultPlayer);
  const [photo, setPhoto] = useState<File | null>(null);
  const [expandedTeams, setExpandedTeams] = useState<string[]>([]); // which teams are expanded

  // Fetch all players
  const fetchPlayers = async () => {
    const res = await fetch("http://localhost/STMS-api/get_players.php");
    const data = await res.json();
    if (data.status) {
      setPlayers(data.data);
    } else {
      setPlayers([]);
    }
  };

  useEffect(() => {
    fetchPlayers();
  }, []);

  // Toggle expanded team
  const toggleTeam = (team_id: string) => {
    if (expandedTeams.includes(team_id)) {
      setExpandedTeams(expandedTeams.filter((id) => id !== team_id));
    } else {
      setExpandedTeams([...expandedTeams, team_id]);
    }
  };

  const handleEdit = (player: Player) => {
    setEditData(player);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditData({
      ...editData,
      [e.target.name]: e.target.value,
    });
  };

  const handlePhotoChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPhoto(e.target.files[0]);
    }
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData();

    formData.append("player_id", editData.player_id);
    formData.append("player_name", editData.player_name);
    formData.append("age", editData.age);
    formData.append("role", editData.role);
    formData.append("team_id", editData.team_id);
    formData.append("team_name", editData.team_name);
    formData.append("jersey_number", editData.jersey_number);
    if (photo) {
      formData.append("player_photo", photo);
    }

    const res = await fetch("http://localhost/STMS-api/update_player.php", {
      method: "POST",
      body: formData,
    });

    const data = await res.json();

    if (data.status) {
      alert("Player Updated Successfully");
      setEditData(defaultPlayer);
      setPhoto(null);
      fetchPlayers();
    } else {
      alert("Update Failed");
    }
  };

  const handleDelete = async (id: string) => {
    if (window.confirm("Delete this player?")) {
      const res = await fetch(
        `http://localhost/STMS-api/delete_player.php?id=${id}`,
        { method: "DELETE" }
      );
      const data = await res.json();
      if (data.status) {
        alert("Player Deleted");
        fetchPlayers();
      } else {
        alert("Delete Failed");
      }
    }
  };

  // Group players by team
  const groupedPlayers = players.reduce((acc: { [key: string]: Player[] }, player) => {
    if (!acc[player.team_id]) acc[player.team_id] = [];
    acc[player.team_id].push(player);
    return acc;
  }, {});

  // Get unique teams
  const teams: Team[] = Array.from(
    new Set(players.map((p) => p.team_id))
  ).map((id) => {
    const player = players.find((p) => p.team_id === id);
    return { team_id: id, team_name: player?.team_name || "" };
  });

return (
  <div className="modern-bg">
    <div className="container-fluid px-4 py-4">

      <h2 className="page-title">🏆 Player Management</h2>

      {/* EDIT PLAYER - TOP BAR STYLE */}
      {editData.player_id && (
        <div className="edit-bar">
          <form onSubmit={handleUpdate} className="edit-form">

            <input
              type="text"
              name="player_name"
              value={editData.player_name}
              onChange={handleChange}
              placeholder="Player Name"
            />

            <input
              type="number"
              name="age"
              value={editData.age}
              onChange={handleChange}
              placeholder="Age"
            />

            <input
              type="text"
              name="role"
              value={editData.role}
              onChange={handleChange}
              placeholder="Role"
            />

            <input
              type="text"
              value={editData.team_name}
              readOnly
              placeholder="Team"
            />

            <input
              type="number"
              name="jersey_number"
              value={editData.jersey_number}
              onChange={handleChange}
              placeholder="Jersey No"
            />

            <input type="file" onChange={handlePhotoChange} />

            <button className="update-btn">Update</button>

          </form>
        </div>
      )}

      {/* TEAM CARDS */}
      <div className="team-grid">
        {teams.map((team) => (
          <div key={team.team_id} className="team-card">

            {/* HEADER */}
            <div
              className="team-card-header"
              onClick={() => toggleTeam(team.team_id)}
            >
              <h4>{team.team_name}</h4>
              <span>
                {expandedTeams.includes(team.team_id) ? "−" : "+"}
              </span>
            </div>

            {/* PLAYERS TABLE */}
            {expandedTeams.includes(team.team_id) && (
              <div className="team-body">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Player</th>
                      <th>Age</th>
                      <th>Role</th>
                      <th>Jersey</th>
                      <th>Photo</th>
                      <th>Actions</th>
                    </tr>
                  </thead>

                  <tbody>
                    {groupedPlayers[team.team_id]?.map((player) => (
                      <tr key={player.player_id}>
                        <td className="player-name">
                          {player.player_name}
                        </td>
                        <td>{player.age}</td>
                        <td>{player.role}</td>
                        <td>{player.jersey_number}</td>

                        <td>
                          <img
                            src={`http://localhost/STMS-api/${player.player_photo}`}
                            className="player-photo"
                            alt=""
                          />
                        </td>

                        <td>
                          <button
                            className="action-btn edit"
                            onClick={() => handleEdit(player)}
                          >
                            Edit
                          </button>

                          <button
                            className="action-btn delete"
                            onClick={() => handleDelete(player.player_id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

          </div>
        ))}
      </div>

    </div>
  </div>
);
};

export default ManagePlayer;