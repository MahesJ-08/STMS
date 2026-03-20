<?php
include("db.php");

$sql = "SELECT tournament_id, tournament_name, sport_type, start_date, end_date, description, banner_image FROM tbl_tournament";
$result = $conn->query($sql);

$tournaments = [];
while ($row = $result->fetch_assoc()) {
    $tournaments[] = $row;
}

echo json_encode([
    "status" => true,
    "data" => $tournaments,
    "message" => "Tournaments loaded successfully"
]);
?>