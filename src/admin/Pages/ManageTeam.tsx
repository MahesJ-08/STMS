import React, { useEffect, useState, ChangeEvent, FormEvent } from "react";

// Types
interface Team {
  team_id: string;
  team_name: string;
  coach_name: string;
  captain_name: string;
  tournament_name: string;
  home_city: string;
  team_logo: string | File;
}

interface ValidationErrors {
  team_name?: string;
  coach_name?: string;
  captain_name?: string;
  tournament_name?: string;
  home_city?: string;
}

const defaultTeam: Team = {
  team_id: "",
  team_name: "",
  coach_name: "",
  captain_name: "",
  tournament_name: "",
  home_city: "",
  team_logo: "",
};

const ManageTeam: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [editData, setEditData] = useState<Team>(defaultTeam);
  const [photo, setPhoto] = useState<File | null>(null);
  const [expandedTournaments, setExpandedTournaments] = useState<string[]>([]);
  const [message, setMessage] = useState<string>("");
  const [msg_type, setMsg_type] = useState<string>("");
  const [errors, setErrors] = useState<ValidationErrors>({});

  // Fetch teams
  const fetchTeams = async () => {
    const res = await fetch("http://localhost/STMS-api/getTeams.php");
    const data = await res.json();
    if (data.status) setTeams(data.data);
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  const handleEdit = (team: Team) => {
    setEditData(team);
    setErrors({});
    setMessage("");
    if (team.team_logo instanceof File) setPhoto(team.team_logo);
    else setPhoto(null);
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setPhoto(e.target.files[0]);
  };

  const validateForm = (): ValidationErrors => {
    const newErrors: ValidationErrors = {};
    if (!editData.team_name.trim()) newErrors.team_name = "Team Name required";
    if (!editData.coach_name.trim()) newErrors.coach_name = "Coach Name required";
    if (!editData.captain_name.trim()) newErrors.captain_name = "Captain Name required";
    if (!editData.tournament_name.trim()) newErrors.tournament_name = "Tournament Name required";
    if (!editData.home_city.trim()) newErrors.home_city = "Home City required";
    return newErrors;
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formErrors = validateForm();
    if (Object.keys(formErrors).length > 0) {
      setErrors(formErrors);
      setMessage("Please fix errors.");
      setMsg_type("danger");
      return;
    }

    const formData = new FormData();
    formData.append("team_id", editData.team_id);
    formData.append("team_name", editData.team_name);
    formData.append("coach_name", editData.coach_name);
    formData.append("captain_name", editData.captain_name);
    formData.append("tournament_name", editData.tournament_name);
    formData.append("home_city", editData.home_city);
    if (photo) formData.append("team_logo", photo);

    const res = await fetch("http://localhost/STMS-api/update_team.php", {
      method: "POST",
      body: formData,
    });
    const data = await res.json();

    setMessage(data.message);
    setMsg_type(data.msg_type);

    if (data.status) {
      fetchTeams();
      setTimeout(() => {
        setEditData(defaultTeam);
        setPhoto(null);
        setMessage("");
        setErrors({});
      }, 2000);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm("Delete this team?")) return;
    const res = await fetch(`http://localhost/STMS-api/delete_team.php?id=${id}`);
    const data = await res.json();
    setMessage(data.message);
    setMsg_type(data.msg_type);
    if (data.status) fetchTeams();
  };

  // Group teams by tournament
  const groupedTeams = teams.reduce((acc: { [key: string]: Team[] }, team) => {
    if (!acc[team.tournament_name]) acc[team.tournament_name] = [];
    acc[team.tournament_name].push(team);
    return acc;
  }, {});

  const toggleTournament = (tournament: string) => {
    if (expandedTournaments.includes(tournament)) {
      setExpandedTournaments(expandedTournaments.filter((t) => t !== tournament));
    } else {
      setExpandedTournaments([...expandedTournaments, tournament]);
    }
  };

  return (
    <div className="modern-bg p-4">
      <h3 className="page-title">🏆 Manage Teams</h3>

      {message && (
        <div className={`alert alert-${msg_type} text-center mb-4`}>
          {message}
        </div>
      )}

      {/* Edit Form */}
      {editData.team_id && (
        <div className="edit-bar mb-4">
          <h5>Edit Team</h5>
          <form onSubmit={handleUpdate} className="edit-form">
            <input
              type="text"
              name="team_name"
              placeholder="Team Name"
              value={editData.team_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="coach_name"
              placeholder="Coach Name"
              value={editData.coach_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="captain_name"
              placeholder="Captain Name"
              value={editData.captain_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="tournament_name"
              placeholder="Tournament Name"
              value={editData.tournament_name}
              onChange={handleChange}
            />
            <input
              type="text"
              name="home_city"
              placeholder="Home City"
              value={editData.home_city}
              onChange={handleChange}
            />
            <input type="file" accept="image/*" onChange={handleFileChange} />
            <button type="submit" className="update-btn">
              Update Team
            </button>
          </form>
        </div>
      )}

      {/* Tournament Cards */}
      <div className="team-grid">
        {Object.keys(groupedTeams).map((tournament) => (
          <div key={tournament} className="team-card">
            <div
              className="team-card-header"
              onClick={() => toggleTournament(tournament)}
            >
              {tournament} <span>{expandedTournaments.includes(tournament) ? "▲" : "▼"}</span>
            </div>

            {expandedTournaments.includes(tournament) && (
              <div className="team-body">
                <table className="modern-table">
                  <thead>
                    <tr>
                      <th>Team</th>
                      <th>Coach</th>
                      <th>Captain</th>
                      <th>City</th>
                      <th>Logo</th>
                      <th>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {groupedTeams[tournament].map((team) => (
                      <tr key={team.team_id}>
                        <td className="player-name">{team.team_name}</td>
                        <td>{team.coach_name}</td>
                        <td>{team.captain_name}</td>
                        <td>{team.home_city}</td>
                        <td>
                          <img
                            src={`http://localhost/STMS-api/${team.team_logo}`}
                            alt={team.team_name}
                            className="player-photo"
                          />
                        </td>
                        <td>
                          <button
                            className="action-btn edit"
                            onClick={() => handleEdit(team)}
                          >
                            Edit
                          </button>
                          <button
                            className="action-btn delete"
                            onClick={() => handleDelete(team.team_id)}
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
  );
};

export default ManageTeam;