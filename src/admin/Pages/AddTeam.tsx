import React, { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { TeamRegister } from "../../data/teams";
import { getTournaments } from "../../data/tournaments";

interface TeamData {
  team_name: string;
  tournament_name: string;
  coach_name: string;
  captain_name: string;
  home_city: string;
  team_logo: File | string | null;
}

interface Errors {
  team_name?: string;
  tournament_name?: string;
  coach_name?: string;
  captain_name?: string;
  home_city?: string;
  team_logo?: string;
}

interface Tournament {
  tournament_id: string;
  tournament_name: string;
}

const defaultData: TeamData = {
  team_name: "",
  tournament_name: "",
  coach_name: "",
  captain_name: "",
  home_city: "",
  team_logo: null,
};

const AddTeam: React.FC = () => {
  const [teamData, setTeamData] = useState<TeamData>(defaultData);
  const [errors, setErrors] = useState<Errors>({});
  const [message, setMessage] = useState<string>("");
  const [msg_type, setMsg_type] = useState<string>("");
  const [tournaments, setTournaments] = useState<Tournament[]>([]);

  useEffect(() => {
    const fetchTournaments = async () => {
      const res = await getTournaments();
      if (res.status) setTournaments(res.data);
    };
    fetchTournaments();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setTeamData({ ...teamData, [e.target.name]: e.target.value });
    setErrors({ ...errors, [e.target.name]: "" });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setTeamData({ ...teamData, team_logo: e.target.files[0] });
      setErrors({ ...errors, team_logo: "" });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrors({});
    setMessage("");

    const nameRegex = /^[A-Za-z\s]+$/;
    let newErrors: Errors = {};

    if (!teamData.team_name) newErrors.team_name = "Enter Team Name";
    if (!teamData.tournament_name) newErrors.tournament_name = "Select Tournament";
    if (!teamData.coach_name) newErrors.coach_name = "Enter Coach Name";
    if (!teamData.captain_name) newErrors.captain_name = "Enter Captain Name";
    if (!teamData.home_city) newErrors.home_city = "Enter Home City";
    if (!teamData.team_logo) newErrors.team_logo = "Upload Image";

    if (teamData.team_name && !nameRegex.test(teamData.team_name)) newErrors.team_name = "Alphabet characters only";
    if (teamData.coach_name && !nameRegex.test(teamData.coach_name)) newErrors.coach_name = "Alphabet characters only";
    if (teamData.captain_name && !nameRegex.test(teamData.captain_name)) newErrors.captain_name = "Alphabet characters only";
    if (teamData.home_city && !nameRegex.test(teamData.home_city)) newErrors.home_city = "Alphabet characters only";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const response = await TeamRegister(teamData as any);
    setMessage(response.message);
    setMsg_type(response.msg_type);

    if (response.status) setTeamData(defaultData);

    setTimeout(() => {
      setMessage("");
      setMsg_type("");
    }, 2000);
  };

  return (
    <div className="py-5" style={{ background: "#f1f5f9", minHeight: "100vh" }}>
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-xl-7 col-lg-8 col-md-10 col-sm-12">

            <div className="team-card p-4 rounded-4 shadow-lg" style={{ background: "#ffffff" }}>
              <div className="text-center mb-4">
                <h1 style={{ color: "#1d4ed8", fontWeight: "700" }}>Add New Team</h1>
                <p style={{ color: "#6b7280" }}>Fill all details to register a new team</p>
              </div>

              {message && (
                <div className={`alert ${msg_type === "success" ? "alert-success" : "alert-danger"} text-center`}>
                  {message}
                </div>
              )}

              <form onSubmit={handleSubmit}>
                <div className="row g-3">

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Team Name</label>
                    <input type="text" className="form-control rounded-3 border-primary shadow-sm" name="team_name" value={teamData.team_name} onChange={handleChange} placeholder="Enter Team Name" />
                    {errors.team_name && <small className="text-danger">{errors.team_name}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Tournament</label>
                    <select className="form-control rounded-3 border-primary shadow-sm" name="tournament_name" value={teamData.tournament_name} onChange={handleChange}>
                      <option value="">Select Tournament</option>
                      {tournaments.map((t) => (
                        <option key={t.tournament_id} value={t.tournament_name}>{t.tournament_name}</option>
                      ))}
                    </select>
                    {errors.tournament_name && <small className="text-danger">{errors.tournament_name}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Coach Name</label>
                    <input type="text" className="form-control rounded-3 border-primary shadow-sm" name="coach_name" value={teamData.coach_name} onChange={handleChange} placeholder="Enter Coach Name" />
                    {errors.coach_name && <small className="text-danger">{errors.coach_name}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Captain Name</label>
                    <input type="text" className="form-control rounded-3 border-primary shadow-sm" name="captain_name" value={teamData.captain_name} onChange={handleChange} placeholder="Enter Captain Name" />
                    {errors.captain_name && <small className="text-danger">{errors.captain_name}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Home City</label>
                    <input type="text" className="form-control rounded-3 border-primary shadow-sm" name="home_city" value={teamData.home_city} onChange={handleChange} placeholder="Enter Home City" />
                    {errors.home_city && <small className="text-danger">{errors.home_city}</small>}
                  </div>

                  <div className="col-md-6">
                    <label className="form-label fw-semibold">Team Logo</label>
                    <input type="file" className="form-control rounded-3 border-primary shadow-sm" accept=".jpg,.jpeg,.png" onChange={handleFileChange} />
                    {errors.team_logo && <small className="text-danger">{errors.team_logo}</small>}
                  </div>

                </div>

                <div className="text-center mt-4">
                  <button type="submit" className="btn btn-primary fw-bold rounded-pill px-5 py-2 shadow-sm" style={{ background: "#1d4ed8", border: "none" }}>
                    Register Team
                  </button>
                </div>

              </form>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default AddTeam;