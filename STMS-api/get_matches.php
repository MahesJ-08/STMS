<?php
header("Content-Type: application/json");
include("db.php");

$sql = "SELECT 
    m.match_id,
    t.tournament_name,
    ta.team_name AS team_a_name,
    ta.team_logo AS team_a_logo,
    tb.team_name AS team_b_name,
    tb.team_logo AS team_b_logo,
    m.team_a AS team_a_id,
    m.team_b AS team_b_id,
    m.match_date,
    m.venue,
    m.match_status,
    m.winner AS winner_id,
    CASE 
        WHEN m.winner = m.team_a THEN ta.team_name
        WHEN m.winner = m.team_b THEN tb.team_name
        ELSE NULL
    END AS winner_name
FROM tbl_match m
LEFT JOIN tbl_tournament t ON m.tournament_id = t.tournament_id
LEFT JOIN tbl_team ta ON m.team_a = ta.team_id
LEFT JOIN tbl_team tb ON m.team_b = tb.team_id
ORDER BY 
    CASE WHEN m.match_status != 'Completed' THEN 0 ELSE 1 END,
    m.match_date DESC,
    m.match_id DESC";

$result = mysqli_query($conn, $sql);

$matches = [];
if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $matches[] = $row;
    }
}

echo json_encode($matches);