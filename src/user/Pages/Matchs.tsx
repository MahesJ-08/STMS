import React, { useEffect, useState } from "react";
import MatchCard from "../components/MatchCard";
import "../matches.css";

const Matches = () => {
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost/STMS-api/get_matches.php")
      .then((res) => res.json())
      .then((data) => {
        setMatches(Array.isArray(data) ? data : []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="matches-page container-fluid">
      <h2 className="mb-4">🏟 Matches</h2>

      {loading ? (
        <p>Loading matches...</p>
      ) : matches.length === 0 ? (
        <p>No matches available</p>
      ) : (
        <div className="row">
          {matches.map((match) => (
            <div key={match.match_id} className="col-md-6 mb-4">
              <MatchCard match={match} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Matches;