<?php

include "db.php";

$team_id = $_GET['id'];

$sql = "DELETE FROM tbl_team WHERE team_id='$team_id'";

if (mysqli_query($conn, $sql)) {

    echo json_encode([
        "status" => true,
        "message" => "Team Deleted Successfully",
        "msg_type" => "success"
    ]);
} else {

    echo json_encode([
        "status" => false,
        "message" => "Delete Failed",
        "msg_type" => "danger"
    ]);
}
