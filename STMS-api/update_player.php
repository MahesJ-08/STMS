<?php
include "db.php";

$player_id = $_POST['player_id'];
$player_name = $_POST['player_name'];
$age = $_POST['age'];
$role = $_POST['role'];
$team_id = $_POST['team_id'];
$team_name = $_POST['team_name']; // new column
$jersey_number = $_POST['jersey_number'];

$photo_path = null;

if(isset($_FILES['player_photo']) && $_FILES['player_photo']['name'] != ""){
    $photo_name = time() . "_" . basename($_FILES['player_photo']['name']);
    $photo_path = "uploads/player/" . $photo_name;
    move_uploaded_file($_FILES['player_photo']['tmp_name'], $photo_path);

    $stmt = mysqli_prepare($conn, "UPDATE tbl_player SET player_name=?, age=?, role=?, team_id=?, team_name=?, jersey_number=?, player_photo=? WHERE player_id=?");
    mysqli_stmt_bind_param($stmt, "sisisssi", $player_name, $age, $role, $team_id, $team_name, $jersey_number, $photo_path, $player_id);
} else {
    $stmt = mysqli_prepare($conn, "UPDATE tbl_player SET player_name=?, age=?, role=?, team_id=?, team_name=?, jersey_number=? WHERE player_id=?");
    mysqli_stmt_bind_param($stmt, "sisissi", $player_name, $age, $role, $team_id, $team_name, $jersey_number, $player_id);
}

$result = mysqli_stmt_execute($stmt);

if($result){
    echo json_encode([
        "status" => true,
        "message" => "Player updated successfully",
        "msg_type" => "success"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Player update failed: " . mysqli_stmt_error($stmt),
        "msg_type" => "danger"
    ]);
}

mysqli_stmt_close($stmt);
?>