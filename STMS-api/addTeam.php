<?php
include("db.php");

// Get POST data
$team_name       = $_POST["team_name"];
$tournament_name = $_POST["tournament_name"]; // new column
$coach_name      = $_POST["coach_name"];
$captain_name    = $_POST["captain_name"];
$home_city       = $_POST["home_city"];

// ✅ Check if team already exists for the tournament
$check = mysqli_prepare($conn, "SELECT * FROM tbl_team WHERE team_name = ? AND tournament_name = ?");
mysqli_stmt_bind_param($check, "ss", $team_name, $tournament_name);
mysqli_stmt_execute($check);
mysqli_stmt_store_result($check);

if (mysqli_stmt_num_rows($check) > 0) {
    echo json_encode([
        "status" => false,
        "message" => "Team Name already exists in this tournament",
        "msg_type" => "warning"
    ]);
    exit();
}

// Handle team logo upload
$upload_dir = "uploads/team/";
if (!is_dir($upload_dir)) {
    mkdir($upload_dir, 0777, true);
}

$file_name = $_FILES["team_logo"]["name"];
$tmp_name  = $_FILES["team_logo"]["tmp_name"];
$new_name  = time() . "_" . basename($file_name);
$file_path = $upload_dir . $new_name;

if (!move_uploaded_file($tmp_name, $file_path)) {
    echo json_encode([
        "status" => false,
        "message" => "Failed to upload team logo",
        "msg_type" => "danger"
    ]);
    exit();
}

// Insert team into database
$sql = mysqli_prepare($conn, "INSERT INTO tbl_team (team_name, tournament_name, coach_name, captain_name, home_city, team_logo, created_at) VALUES (?, ?, ?, ?, ?, ?, NOW())");
mysqli_stmt_bind_param($sql, "ssssss", $team_name, $tournament_name, $coach_name, $captain_name, $home_city, $file_path);

$result = mysqli_stmt_execute($sql);

if ($result) {
    echo json_encode([
        "status" => true,
        "message" => "Team Registered Successfully",
        "msg_type" => "success"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Team Registration Failed: " . mysqli_stmt_error($sql),
        "msg_type" => "danger"
    ]);
}

mysqli_stmt_close($check);
mysqli_stmt_close($sql);