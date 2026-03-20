// src/data/tournaments.ts

export type TournamentData = {
  tournament_name: string;
  sport_type: string;
  start_date: string;
  end_date: string;
  description: string;
  banner_image: File;
};

// Add Tournament
export const TournamentRegister = async (data: TournamentData): Promise<any> => {
  const formData = new FormData();
  formData.append("tournament_name", data.tournament_name);
  formData.append("sport_type", data.sport_type);
  formData.append("start_date", data.start_date);
  formData.append("end_date", data.end_date);
  formData.append("description", data.description);
  formData.append("banner_image", data.banner_image);

  const response = await fetch("http://localhost/STMS-api/add_tournament.php", {
    method: "POST",
    body: formData,
  });

  return response.json();
};

// Get all tournaments
export const getTournaments = async (): Promise<any> => {
  try {
    const res = await fetch("http://localhost/STMS-api/get_tournaments.php");
    return res.json();
  } catch (err) {
    console.log("Error fetching tournaments:", err);
  }
};

// Delete a tournament
export const deleteTournament = async (id: number | string): Promise<any> => {
  try {
    const res = await fetch(`http://localhost/STMS-api/delete_tournament.php?id=${id}`, {
      method: "DELETE",
    });
    return res.json();
  } catch (err) {
    console.log("Error deleting tournament:", err);
  }
};

// Update Tournament
export const updateTournament = async (
  data: TournamentData & { tournament_id: number }
): Promise<any> => {
  try {
    const res = await fetch("http://localhost/STMS-api/update_tournament.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.json();
  } catch (err) {
    console.log("Error updating tournament:", err);
  }
};