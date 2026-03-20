<?php
include "db.php";

$team_id = $_POST['team_id'];
$team_name = $_POST['team_name'];
$tournament_name = $_POST['tournament_name']; // new column
$coach_name = $_POST['coach_name'];
$captain_name = $_POST['captain_name'];
$home_city = $_POST['home_city'];

$logo_path = null;

if (isset($_FILES['team_logo']) && $_FILES['team_logo']['name'] != "") {
    $logo_name = time() . "_" . basename($_FILES['team_logo']['name']);
    $logo_path = "uploads/team/" . $logo_name;
    move_uploaded_file($_FILES['team_logo']['tmp_name'], $logo_path);

    $stmt = mysqli_prepare($conn, "UPDATE tbl_team SET team_name=?, tournament_name=?, coach_name=?, captain_name=?, home_city=?, team_logo=? WHERE team_id=?");
    mysqli_stmt_bind_param($stmt, "ssssssi", $team_name, $tournament_name, $coach_name, $captain_name, $home_city, $logo_path, $team_id);
} else {
    $stmt = mysqli_prepare($conn, "UPDATE tbl_team SET team_name=?, tournament_name=?, coach_name=?, captain_name=?, home_city=? WHERE team_id=?");
    mysqli_stmt_bind_param($stmt, "sssssi", $team_name, $tournament_name, $coach_name, $captain_name, $home_city, $team_id);
}

$result = mysqli_stmt_execute($stmt);

if ($result) {
    echo json_encode([
        "status" => true,
        "message" => "Team Updated Successfully",
        "msg_type" => "success"
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Update Failed: " . mysqli_stmt_error($stmt),
        "msg_type" => "danger"
    ]);
}

mysqli_stmt_close($stmt);
?>