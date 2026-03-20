export type TeamData = {
  team_name: string;
  sport_type: string;
  coach_name: string;
  captain_name: string;
  home_city: string;
  team_logo: File;
};

export const TeamRegister = async (data: any) => {
  try {
    const formData = new FormData();
    formData.append("team_name", data.team_name);
    formData.append("tournament_name", data.tournament_name);
    formData.append("coach_name", data.coach_name);
    formData.append("captain_name", data.captain_name);
    formData.append("home_city", data.home_city);

    if (data.team_logo instanceof File) {
      formData.append("team_logo", data.team_logo);
    }

    const response = await fetch("http://localhost/STMS-api/addTeam.php", {
      method: "POST",
      body: formData,
    });

    return await response.json();
  } catch (error) {
    console.error(error);
    return { status: false, message: "Error submitting team", msg_type: "danger" };
  }
};

export const deleteTeam = async (id: number | string): Promise<any> => {
  try {
    const response = await fetch(
      `http://localhost/STMS-api/delete_team.php?id=${id}`,
      {
        method: "DELETE",
      }
    );
    return response.json();
  } catch (error) {
    console.log(error);
  }
};

export const updateTeam = async (teamData: TeamData & { team_id: number }): Promise<any> => {
  const response = await fetch("http://localhost/STMS-api/update_team.php", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(teamData),
  });

  return response.json();
};

export const getTeams = async () => {
  try {
    const res = await fetch("http://localhost/STMS-api/get_teams.php");
    return await res.json();
  } catch (err) {
    console.error("Error fetching teams:", err);
    return [];
  }
};