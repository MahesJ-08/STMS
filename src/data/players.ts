// players.ts
export type PlayerData = {
  player_id?: string; // optional for update
  player_name: string;
  age: number | string;
  role: string;
  team_id: number | string;
  team_name: string;
  jersey_number: number | string;
  player_photo: File | string | null;
};

// Add/Register Player
export const playerRegister = async (data: PlayerData): Promise<any> => {
  const formData = new FormData();
  formData.append("player_name", data.player_name);
  formData.append("age", data.age.toString());
  formData.append("role", data.role);
  formData.append("team_id", data.team_id.toString());
  formData.append("team_name", data.team_name);
  formData.append("jersey_number", data.jersey_number.toString());
  if (data.player_photo instanceof File) {
    formData.append("player_photo", data.player_photo);
  }

  const res = await fetch("http://localhost/STMS-api/addPlayer.php", {
    method: "POST",
    body: formData,
  });

  return res.json();
};

// Fetch all players
export const getPlayers = async (): Promise<any> => {
  const res = await fetch("http://localhost/STMS-api/getPlayers.php");
  return res.json();
};

// Update player
export const updatePlayer = async (data: PlayerData): Promise<any> => {
  if (!data.player_id) throw new Error("Player ID is required for update");

  const formData = new FormData();
  formData.append("player_id", data.player_id);
  formData.append("player_name", data.player_name);
  formData.append("age", data.age.toString());
  formData.append("role", data.role);
  formData.append("team_id", data.team_id.toString());
  formData.append("team_name", data.team_name);
  formData.append("jersey_number", data.jersey_number.toString());
  if (data.player_photo instanceof File) {
    formData.append("player_photo", data.player_photo);
  }

  const res = await fetch("http://localhost/STMS-api/updatePlayer.php", {
    method: "POST",
    body: formData,
  });

  return res.json();
};

// Delete player
export const deletePlayer = async (player_id: string | number): Promise<any> => {
  const res = await fetch(`http://localhost/STMS-api/deletePlayer.php?id=${player_id}`);
  return res.json();
};