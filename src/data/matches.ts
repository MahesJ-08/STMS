const API = "http://localhost/STMS-api/";

export const getMatches = async () => {
  const res = await fetch(API + "get_matches.php");
  return await res.json();
};

export const addMatch = async (data: any) => {
  const res = await fetch(API + "add_match.php", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return await res.json();
};

export const updateMatch = async (data: any) => {
  const res = await fetch(API + "update_match.php", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return await res.json();
};

// ✅ NEW DELETE
export const deleteMatch = async (match_id: string) => {
  const res = await fetch(API + "delete_match.php", {
    method: "POST",
    body: JSON.stringify({ match_id }),
  });
  return await res.json();
};