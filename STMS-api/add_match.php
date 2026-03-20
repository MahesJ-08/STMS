<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

// Get values from React
$tournament_id   = $data['tournament_id'];
$tournament_name = $data['tournament_name'];
$team_a          = $data['team_a_id']; // Team ID
$team_b          = $data['team_b_id']; // Team ID
$match_date      = $data['match_date'];
$venue           = $data['venue'];

$winner = NULL; // No winner yet

// ✅ Check if the same match already exists
$check_sql = "SELECT * FROM tbl_match 
              WHERE tournament_id = ? 
                AND team_a = ? 
                AND team_b = ? 
                AND match_date = ?";
$stmt_check = $conn->prepare($check_sql);
$stmt_check->bind_param("iiis", $tournament_id, $team_a, $team_b, $match_date);
$stmt_check->execute();
$result_check = $stmt_check->get_result();

if ($result_check->num_rows > 0) {
    echo json_encode([
        "status" => "error",
        "message" => "This match already exists",
        "msg_type" => "warning"
    ]);
    exit;
}

// ✅ Insert query
$sql = "INSERT INTO tbl_match 
        (tournament_id, tournament_name, team_a, team_b, match_date, venue, match_status, winner)
        VALUES (?, ?, ?, ?, ?, ?, 'Scheduled', ?)";

$stmt = $conn->prepare($sql);
$stmt->bind_param(
    "ississi",
    $tournament_id,
    $tournament_name,
    $team_a,
    $team_b,
    $match_date,
    $venue,
    $winner
);

if ($stmt->execute()) {
    echo json_encode([
        "status" => "success",
        "message" => "Match scheduled successfully",
        "msg_type" => "success"
    ]);
} else {
    echo json_encode([
        "status" => "error",
        "message" => $stmt->error,
        "msg_type" => "danger"
    ]);
}