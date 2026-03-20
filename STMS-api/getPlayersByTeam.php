<?php
include "db.php";

$response = ["status" => false, "message" => "", "data" => []];

if (isset($_GET['team_id'])) {
    $team_id = $_GET['team_id'];

    // Use prepared statement for security
    $stmt = mysqli_prepare($conn, "SELECT player_id, player_name, age, role, team_id, team_name, jersey_number, player_photo FROM tbl_player WHERE team_id = ?");
    mysqli_stmt_bind_param($stmt, "i", $team_id);
    mysqli_stmt_execute($stmt);
    $result = mysqli_stmt_get_result($stmt);

    $data = [];
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }

    $response["status"] = true;
    $response["message"] = "Players fetched successfully";
    $response["data"] = $data;

    mysqli_stmt_close($stmt);
} else {
    $response["message"] = "team_id parameter is required";
}

echo json_encode($response);
?>