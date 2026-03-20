import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";
import { playerRegister, PlayerData } from "../../data/players";

import "./addPlayer.css";

interface Team {
  team_id: string;
  team_name: string;
}

interface Errors {
  player_name?: string;
  age?: string;
  role?: string;
  team_id?: string;
  jersey_number?: string;
  player_photo?: string;
}

const defaultData: PlayerData = {
  player_name: "",
  age: "",
  role: "",
  team_id: "",
  team_name: "",
  jersey_number: "",
  player_photo: null,
};

const AddPlayer: React.FC = () => {
  const [playerData, setPlayerData] = useState<PlayerData>(defaultData);
  const [teams, setTeams] = useState<Team[]>([]);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>("");
  const [msg_type, setMsg_type] = useState<string>("");

  useEffect(() => {
    const fetchTeams = async () => {
      const response = await fetch("http://localhost/STMS-api/getTeams.php");
      const data = await response.json();
      if (data.status) {
        setTeams(data.data);
      }
    };
    fetchTeams();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;

    if (name === "team_id") {
      const selectedTeam = teams.find((t) => t.team_id === value);
      setPlayerData({
        ...playerData,
        team_id: value,
        team_name: selectedTeam ? selectedTeam.team_name : "",
      });
    } else {
      setPlayerData({ ...playerData, [name]: value });
    }

    setErrors({ ...errors, [name]: "" });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setPlayerData({ ...playerData, player_photo: e.target.files[0] });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setMessage("");

    const nameRegex = /^[A-Za-z\s]+$/;
    const numberRegex = /^[0-9]+$/;

    let newErrors: Errors = {};

    if (!playerData.player_name) newErrors.player_name = "Enter Player Name";
    if (!playerData.age) newErrors.age = "Enter Player Age";
    if (!playerData.role) newErrors.role = "Enter Player Role";
    if (!playerData.team_id) newErrors.team_id = "Select Team";
    if (!playerData.jersey_number) newErrors.jersey_number = "Enter Jersey No";
    if (!playerData.player_photo) newErrors.player_photo = "Upload Image";

    if (playerData.player_name && !nameRegex.test(playerData.player_name)) {
      newErrors.player_name = "Alphabet character only";
    }

    if (playerData.role && !nameRegex.test(playerData.role)) {
      newErrors.role = "Alphabet character only";
    }

    if (playerData.age && !numberRegex.test(playerData.age.toString())) {
      newErrors.age = "Enter valid age";
    }

    if (playerData.jersey_number && !numberRegex.test(playerData.jersey_number.toString())) {
      newErrors.jersey_number = "Enter valid number";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const response = await playerRegister(playerData);

    setMessage(response.message);
    setMsg_type(response.msg_type);

    if (response.status) {
      setPlayerData(defaultData);
    }

    setTimeout(() => {
      setMessage("");
      setMsg_type("");
    }, 2000);
  };

  return (
  <div className="pro-bg">
    <div className="container py-5 d-flex justify-content-center">

      <div className="pro-card">

        <div className="pro-header">
          <h2>Add Player</h2>
          <p>Manage your team players efficiently</p>
        </div>

        {message && (
          <div className={`pro-alert ${msg_type}`}>
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="row g-4">

            <div className="col-md-6">
              <label className="pro-label">Player Name</label>
              <input
                type="text"
                name="player_name"
                className="pro-input"
                value={playerData.player_name}
                onChange={handleChange}
              />
              {errors.player_name && <span className="pro-error">{errors.player_name}</span>}
            </div>

            <div className="col-md-6">
              <label className="pro-label">Age</label>
              <input
                type="number"
                name="age"
                className="pro-input"
                value={playerData.age}
                onChange={handleChange}
              />
              {errors.age && <span className="pro-error">{errors.age}</span>}
            </div>

            <div className="col-md-6">
              <label className="pro-label">Role</label>
              <input
                type="text"
                name="role"
                className="pro-input"
                value={playerData.role}
                onChange={handleChange}
              />
              {errors.role && <span className="pro-error">{errors.role}</span>}
            </div>

            <div className="col-md-6">
              <label className="pro-label">Team</label>
              <select
                name="team_id"
                className="pro-input"
                value={playerData.team_id}
                onChange={handleChange}
              >
                <option value="">Select Team</option>
                {teams.map((team) => (
                  <option key={team.team_id} value={team.team_id}>
                    {team.team_name}
                  </option>
                ))}
              </select>
              {errors.team_id && <span className="pro-error">{errors.team_id}</span>}
            </div>

            <div className="col-md-6">
              <label className="pro-label">Jersey No</label>
              <input
                type="number"
                name="jersey_number"
                className="pro-input"
                value={playerData.jersey_number}
                onChange={handleChange}
              />
              {errors.jersey_number && <span className="pro-error">{errors.jersey_number}</span>}
            </div>

            <div className="col-md-6">
              <label className="pro-label">Player Photo</label>
              <input
                type="file"
                accept=".jpg,.jpeg,.png"
                className="pro-input file"
                onChange={handleFileChange}
              />
              {errors.player_photo && <span className="pro-error">{errors.player_photo}</span>}
            </div>

            <div className="col-12 text-end mt-3">
              <button className="pro-btn">
                Add Player
              </button>
            </div>

          </div>
        </form>
      </div>

    </div>
  </div>
);
};

export default AddPlayer;