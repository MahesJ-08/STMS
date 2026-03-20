import React, { useEffect, useState } from "react";
import TeamCard from "../components/TeamCard";
import "../team.css";

type Team = {
  team_id: number;
  team_name: string;
  sport_type: string;
  coach_name: string;
  captain_name: string;
  home_city: string;
  team_logo: string;
};

type GroupedTeams = {
  [sport: string]: Team[];
};

type ApiResponse = {
  status: boolean;
  data: Team[];
};

const Teams: React.FC = () => {
  const [teams, setTeams] = useState<GroupedTeams>({});

  const fetchTeams = async () => {
    try {
      const res = await fetch("http://localhost/STMS-api/getTeams.php");
      const data: ApiResponse = await res.json();

      if (data.status) {
        const grouped: GroupedTeams = data.data.reduce(
          (acc: GroupedTeams, team: Team) => {
            if (!acc[team.sport_type]) {
              acc[team.sport_type] = [];
            }
            acc[team.sport_type].push(team);
            return acc;
          },
          {}
        );

        setTeams(grouped);
      }
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTeams();
  }, []);

  return (
    <div className="teams-page container-fluid">

      <h3 className="mb-4">⚽ Teams</h3>

      {Object.keys(teams).length > 0 ? (
        Object.keys(teams).map((sport) => (
          <div key={sport} className="mb-5">

            {/* 🔥 Sport Heading */}
            {/* <h4 className="sport-title">{sport}</h4> */}

            <div className="row">
              {teams[sport].map((team) => (
                <div key={team.team_id} className="col-md-4 col-sm-6 mb-4">
                  <TeamCard team={team} />
                </div>
              ))}
            </div>

          </div>
        ))
      ) : (
        <p>No teams found.</p>
      )}

    </div>
  );
};

export default Teams;