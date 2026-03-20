import React, { useEffect, useState, ChangeEvent, FormEvent, useRef } from "react";
import { getTournaments, deleteTournament } from "../../data/tournaments";

import "./Tournaments.css";

interface Tournament {
  tournament_id: string;
  tournament_name: string;
  sport_type: string;
  start_date: string;
  end_date: string;
  description?: string;
  banner_image?: string;
}

const ManageTournaments: React.FC = () => {
  const [tournaments, setTournaments] = useState<Tournament[]>([]);
  const [editData, setEditData] = useState<Tournament | null>(null);
  const [editFile, setEditFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const loadData = async () => {
    const res = await getTournaments();
    if (res.status) setTournaments(res.data);
    else alert(res.message);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleDelete = async (id: string) => {
    if (!window.confirm("Are you sure to delete this tournament?")) return;
    const res = await deleteTournament(id);
    if (res.status) await loadData();
    else alert(res.message);
  };

  const handleEdit = (t: Tournament) => {
    setEditData(t);
    setEditFile(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleEditChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    if (!editData) return;
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  const handleEditFile = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) setEditFile(e.target.files[0]);
  };

  const handleUpdate = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editData) return;

    try {
      const formData = new FormData();
      formData.append("tournament_id", editData.tournament_id);
      formData.append("tournament_name", editData.tournament_name);
      formData.append("sport_type", editData.sport_type);
      formData.append("start_date", editData.start_date);
      formData.append("end_date", editData.end_date);
      formData.append("description", editData.description || "");
      if (editFile) formData.append("banner_image", editFile);

      const res = await fetch("http://localhost/STMS-api/update_tournament.php", {
        method: "POST",
        body: formData,
      }).then((r) => r.json());

      alert(res.message);

      if (res.status) {
        setTournaments((prev) =>
          prev.map((t) =>
            String(t.tournament_id) === String(editData.tournament_id)
              ? { ...editData, banner_image: editFile ? editFile.name : t.banner_image }
              : t
          )
        );
        setEditData(null);
        setEditFile(null);
      }
    } catch (err) {
      console.error(err);
      alert("Failed to update tournament.");
    }
  };

  const sportColors: Record<string, string> = {
    Cricket: "#FFD700", // Gold
    Football: "#32CD32", // LimeGreen
  };

  return (
    <div className="manage-container">
      <h2 className="page-title">Manage Tournaments</h2>
      <div className="tournament-grid">
        {tournaments.length === 0 && <p className="no-tournaments">No tournaments found.</p>}

        {tournaments.map((t) => (
          <div key={t.tournament_id} className="tournament-card">
            <div className="banner-container">
              {t.banner_image ? (
                <img
                  src={`http://localhost/STMS-api/uploads/tournament/${t.banner_image?.trim()}`}
                  alt={t.tournament_name}
                />
              ) : (
                <div className="banner-placeholder">No Image</div>
              )}
            </div>
            <div className="card-content">
              <h3>{t.tournament_name}</h3>
              <span
                className="sport-badge"
                style={{ backgroundColor: sportColors[t.sport_type] || "#007BFF" }}
              >
                {t.sport_type}
              </span>
              <p className="dates">{t.start_date} - {t.end_date}</p>
              {t.description && <p className="description">{t.description}</p>}
              <div className="card-actions">
                <button className="btn delete-btn" onClick={() => handleDelete(t.tournament_id)}>Delete</button>
                <button className="btn edit-btn" onClick={() => handleEdit(t)}>Edit</button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editData && (
        <div className="modal-overlay">
          <div className="edit-modal">
            <div className="modal-header">
              <h4>Edit Tournament</h4>
              <button className="close-btn" onClick={() => setEditData(null)}>&times;</button>
            </div>
            <div className="modal-body">
              <form onSubmit={handleUpdate}>
                <input type="text" name="tournament_name" value={editData.tournament_name} onChange={handleEditChange} placeholder="Tournament Name" />
                <select name="sport_type" value={editData.sport_type} onChange={handleEditChange}>
                  <option value="">Select Sport</option>
                  <option value="Cricket">Cricket</option>
                  <option value="Football">Football</option>
                </select>
                <input type="date" name="start_date" value={editData.start_date} onChange={handleEditChange} />
                <input type="date" name="end_date" value={editData.end_date} onChange={handleEditChange} />
                <textarea name="description" value={editData.description} onChange={handleEditChange} placeholder="Description" />
                <input type="file" onChange={handleEditFile} ref={fileInputRef} />
                <button type="submit" className="btn update-btn">Update Tournament</button>
              </form>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default ManageTournaments;