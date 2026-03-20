import React, { useEffect, useState } from "react";
import { getMatches, addMatch } from "../../data/matches";
import { getTournaments } from "../../data/tournaments";
import { getTeams } from "../../data/teams";

import "./ScheduleMatch.css";

interface Tournament {
  tournament_id: string;
  tournament_name: string;
}

interface Team {
  team_id: string;
  team_name: string;
  tournament_name: string;
}

interface Match {
  match_id: string;
  tournament_name: string;
  team_a: string;
  team_b: string;
  match_date: string;
  venue: string;
  match_status: string;
  winner?: string;
}

const ScheduleMatch: React.FC = () => {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [filteredTeams, setFilteredTeams] = useState<Team[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [msg, setMsg] = useState("");

  const [form, setForm] = useState({
    tournament_id: "",
    tournament_name: "",
    team_a_id: "",
    team_b_id: "",
    match_date: "",
    venue: ""
  });

  useEffect(() => { loadData(); }, []);

  const loadData = async () => {
    const tRes = await getTournaments();
    setTournaments(tRes.data || tRes);
    const teamRes = await getTeams();
    setTeams(teamRes.data || teamRes);
    const matchRes = await getMatches();
    setMatches(matchRes.data || matchRes);
  };

  useEffect(() => {
    if (form.tournament_name) {
      setFilteredTeams(teams.filter(t => t.tournament_name === form.tournament_name));
    } else setFilteredTeams([]);
  }, [form.tournament_name, teams]);

  const handleChange = (e: React.ChangeEvent<any>) => {
    const { name, value } = e.target;
    if (name === "tournament_id") {
      const selected = tournaments.find(t => t.tournament_id === value);
      setForm({ ...form, tournament_id: value, tournament_name: selected?.tournament_name || "", team_a_id: "", team_b_id: "" });
    } else setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.team_a_id === form.team_b_id) { setMsg("Team A and Team B cannot be same"); return; }
    const res = await addMatch(form);
    setMsg(res.message);
    if (res.status === "success") {
      setForm({ tournament_id: "", tournament_name: "", team_a_id: "", team_b_id: "", match_date: "", venue: "" });
      setFilteredTeams([]);
      const matchRes = await getMatches();
      setMatches(matchRes.data || matchRes);
      setTimeout(() => setMsg(""), 2000);
    }
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">🏟️ Schedule Match</h2>
        {msg && <div className="dashboard-alert">{msg}</div>}

        <form onSubmit={handleSubmit} className="dashboard-form">
          <div className="form-section">
            <h3>🏆 Tournament Info</h3>
            <select name="tournament_id" value={form.tournament_id} onChange={handleChange} required>
              <option value="">Select Tournament</option>
              {tournaments.map(t => <option key={t.tournament_id} value={t.tournament_id}>{t.tournament_name}</option>)}
            </select>
          </div>

          <div className="form-section">
            <h3>⚔️ Teams</h3>
            <div className="team-select">
              <select name="team_a_id" value={form.team_a_id} onChange={handleChange} required>
                <option value="">Select Team A</option>
                {filteredTeams.map(t => (
                  <option key={t.team_id} value={t.team_id} disabled={t.team_id === form.team_b_id}>{t.team_name}</option>
                ))}
              </select>
              <select name="team_b_id" value={form.team_b_id} onChange={handleChange} required>
                <option value="">Select Team B</option>
                {filteredTeams.map(t => (
                  <option key={t.team_id} value={t.team_id} disabled={t.team_id === form.team_a_id}>{t.team_name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="form-section">
            <h3>📅 Match Details</h3>
            <input type="datetime-local" name="match_date" value={form.match_date} onChange={handleChange} required />
            <input type="text" name="venue" placeholder="Venue" value={form.venue} onChange={handleChange} required />
          </div>

          <div className="form-actions">
            <button type="submit">Schedule Match</button>
          </div>
        </form>
      </div>

    </div>
  );
};

export default ScheduleMatch;