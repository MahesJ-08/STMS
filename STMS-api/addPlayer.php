<?php
include("db.php");

// Get POST data
$player_name = $_POST["player_name"];
$age = $_POST["age"];
$role = $_POST["role"];
$team_id = $_POST["team_id"];
$team_name = $_POST["team_name"]; // new column
$jersey_number = $_POST["jersey_number"];

// Check if player already exists in the team
$check = mysqli_prepare($conn, "SELECT * FROM tbl_player WHERE player_name=? AND team_id=?");
mysqli_stmt_bind_param($check, "si", $player_name, $team_id);
mysqli_stmt_execute($check);
mysqli_stmt_store_result($check);

if (mysqli_stmt_num_rows($check) > 0) {
    echo json_encode([
        "status" => false,
        "message" => "Player already exists in team",
        "msg_type" => "danger"
    ]);
    exit();
}

// Handle player photo upload
$upload_dir = "uploads/player/";
$file_name = $_FILES["player_photo"]["name"];
$tmp_name = $_FILES["player_photo"]["tmp_name"];
$new_name = time() . "_" . basename($file_name);
$file_path = $upload_dir . $new_name;

move_uploaded_file($tmp_name, $file_path);

// Insert player into database
$sql = mysqli_prepare($conn, "INSERT INTO tbl_player (player_name, age, role, team_id, team_name, jersey_number, player_photo) VALUES (?, ?, ?, ?, ?, ?, ?)");
mysqli_stmt_bind_param($sql, "sisisis", $player_name, $age, $role, $team_id, $team_name, $jersey_number, $file_path);

$result = mysqli_stmt_execute($sql);

if ($result) {
    echo json_encode([
        "status" => true,
        "message" => "Player Registered Successfully",
        "msg_type" => "success"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Player Registration Failed: " . mysqli_stmt_error($sql),
        "msg_type" => "danger"
    ]);
}

mysqli_stmt_close($check);
mysqli_stmt_close($sql);
?>