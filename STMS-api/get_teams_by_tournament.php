<?php
include "db.php";

$tournament_id = intval($_GET['tournament_id']);

$sql = "SELECT team_id, team_name, coach_name, captain_name, home_city, team_logo
        FROM tbl_team
        WHERE tournament_name IN (
            SELECT tournament_name FROM tbl_tournament WHERE tournament_id = $tournament_id
        )";

$result = mysqli_query($conn, $sql);

$data = [];

while ($row = mysqli_fetch_assoc($result)) {
    $data[] = $row;
}

echo json_encode($data);
?>