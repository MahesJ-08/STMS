<?php
include "db.php";

$sql = "SELECT player_id, player_name, age, role, team_id, team_name, jersey_number, player_photo FROM tbl_player";
$result = mysqli_query($conn, $sql);

$players = [];

if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $players[] = $row;
    }
    echo json_encode([
        "status" => true,
        "data" => $players
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Failed to fetch players: " . mysqli_error($conn)
    ]);
}
?>