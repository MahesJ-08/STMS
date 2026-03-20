import React, { useEffect, useState } from "react";
import TournamentCard from "../components/TournamentCard";
import "../tournaments.css";

const Tournaments = () => {
  const [tournaments, setTournaments] = useState<any[]>([]);
  const [teams, setTeams] = useState<any[]>([]);
  const [players, setPlayers] = useState<any[]>([]);

  useEffect(() => {
    fetch("http://localhost/STMS-api/get_tournaments.php")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTournaments(data);
        else if (data && Array.isArray(data.data)) setTournaments(data.data);
        else setTournaments([]);
      })
      .catch((err) => {
        console.error("Failed to fetch tournaments:", err);
        setTournaments([]);
      });
  }, []);

  const loadTeams = (id: number) => {
    setPlayers([]);
    fetch(
      `http://localhost/STMS-api/get_teams_by_tournament.php?tournament_id=${id}`,
    )
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setTeams(data);
        else if (data && Array.isArray(data.data)) setTeams(data.data);
        else setTeams([]);
      })
      .catch((err) => {
        console.error("Failed to fetch teams:", err);
        setTeams([]);
      });
  };

  const loadPlayers = (id: number) => {
    fetch(`http://localhost/STMS-api/getPlayersByTeam.php?team_id=${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) setPlayers(data);
        else if (data && Array.isArray(data.data)) setPlayers(data.data);
        else setPlayers([]);
      })
      .catch((err) => {
        console.error("Failed to fetch players:", err);
        setPlayers([]);
      });
  };

  return (
    <div className="tournament-page container-fluid">
      {/* 🏆 Tournaments */}
      <h2 className="section-title">🏆 Tournaments</h2>
      <div className="row">
        {Array.isArray(tournaments) && tournaments.map((t: any) => (
          <TournamentCard
            key={t.tournament_id}
            tournament={t}
            onClick={() => loadTeams(t.tournament_id)}
          />
        ))}
        {(!tournaments || (Array.isArray(tournaments) && tournaments.length === 0)) && (
          <p className="text-muted mt-3">No tournaments found.</p>
        )}
      </div>

      {/* ⚽ Teams */}
      {Array.isArray(teams) && teams.length > 0 && (
        <>
          <h2 className="section-title">⚽ Teams</h2>
          <div className="row">
            {teams.map((team: any) => (
              <div className="col-md-4 col-sm-6 mb-4" key={team.team_id}>
                <div
                  className="sports-card p-3 h-100"
                  onClick={() => loadPlayers(team.team_id)}
                >
                  <div className="d-flex align-items-center">
                    {/* Logo */}
                    <img
                      src={team.team_logo ? `http://localhost/STMS-api/${team.team_logo}` : undefined}
                      className="team-logo me-3"
                      alt={team.team_name || "Team Logo"}
                    />

                    {/* Content */}
                    <div>
                      <h5 className="mb-1">{team.team_name}</h5>

                      <p className="mb-1 small">
                        <b>Coach:</b> {team.coach_name}
                      </p>

                      <p className="mb-1 small">
                        <b>Captain:</b> {team.captain_name}
                      </p>

                      <p className="mb-0 small">
                        <b>City:</b> {team.home_city}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}

      {/* 👤 Players */}
      {Array.isArray(players) && players.length > 0 && (
        <>
          <h2 className="section-title">👤 Players</h2>
          <div className="row">
            {players.map((p: any) => (
              <div className="col-md-4 col-sm-6 mb-4" key={p.player_id}>
                <div className="sports-card p-3 h-100">
                  <div className="d-flex align-items-center">
                    {/* Player Image */}
                    <img
                      src={`http://localhost/STMS-api/${p.player_photo}` || undefined}
                      className="player-img me-3"
                      alt={p.player_name || "Player"}
                    />

                    {/* Player Info */}
                    <div>
                      <h6 className="mb-1">{p.player_name}</h6>

                      <p className="mb-1 small">
                        <b>Age:</b> {p.age}
                      </p>

                      <p className="mb-1 small">
                        <b>Role:</b> {p.role}
                      </p>

                      <p className="mb-0 small">
                        <b>Jersey:</b> {p.jersey_number}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default Tournaments;
