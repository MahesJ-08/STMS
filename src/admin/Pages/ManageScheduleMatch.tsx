import React, { useEffect, useState } from "react";
import { getMatches, updateMatch, deleteMatch } from "../../data/matches";

import "./manageschedulematch.css";

interface Match {
  match_id: string;
  tournament_name: string;
  team_a_name: string;
  team_b_name: string;
  team_a_id: number;
  team_b_id: number;
  match_date: string;
  venue: string;
  match_status: string;
  winner?: number | null;
  winner_name?: string | null;
}

const ManageScheduleMatch: React.FC = () => {
  const [matches, setMatches] = useState<Match[]>([]);
  const [msg, setMsg] = useState("");

  useEffect(() => {
    loadMatches();
  }, []);

  const loadMatches = async () => {
    const res = await getMatches();
    setMatches(res.data || res);
  };

  useEffect(() => {
    if (msg) {
      const timer = setTimeout(() => setMsg(""), 3000);
      return () => clearTimeout(timer);
    }
  }, [msg]);

  const handleUpdate = async (match_id: string, winner_id: string) => {
    if (!winner_id) {
      setMsg("Please select winner");
      return;
    }
    const res = await updateMatch({
      match_id,
      winner: Number(winner_id),
    });
    setMsg(res.message);
    loadMatches();
  };

  const handleDelete = async (match_id: string) => {
    if (!window.confirm("Are you sure to delete this match?")) return;
    const res = await deleteMatch(match_id);
    setMsg(res.message);
    loadMatches();
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <h2 className="dashboard-title">📊 Manage Matches</h2>

        {msg && <div className="dashboard-alert">{msg}</div>}

        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Tournament</th>
                <th>Team A</th>
                <th>Team B</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Status</th>
                <th>Winner</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {matches.map((m) => (
                <tr key={m.match_id}>
                  <td>{m.tournament_name}</td>
                  <td>{m.team_a_name}</td>
                  <td>{m.team_b_name}</td>
                  <td>{m.match_date}</td>
                  <td>{m.venue}</td>
                  <td>
                    <span
                      className={
                        m.match_status === "Completed"
                          ? "status-completed"
                          : "status-pending"
                      }
                    >
                      {m.match_status}
                    </span>
                  </td>
                  <td>
                    {m.match_status === "Completed" ? (
                      <span className="winner-name">{m.winner_name || "-"}</span>
                    ) : (
                      <select
                        className="winner-select"
                        defaultValue={m.winner || ""}
                        onChange={(e) =>
                          handleUpdate(m.match_id, e.target.value)
                        }
                      >
                        <option value="">Select Winner</option>
                        <option value={m.team_a_id}>{m.team_a_name}</option>
                        <option value={m.team_b_id}>{m.team_b_name}</option>
                      </select>
                    )}
                  </td>
                  <td>
                    <button
                      className="btn-delete"
                      onClick={() => handleDelete(m.match_id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
           </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ManageScheduleMatch;