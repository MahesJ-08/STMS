<?php
include("db.php"); // make sure this uses mysqli_connect()

$response = [];
$data = [];

// Query
$sql = "SELECT team_id, team_name, tournament_name FROM tbl_team";
$result = mysqli_query($conn, $sql);

if ($result) {
    while ($row = mysqli_fetch_assoc($result)) {
        $data[] = $row;
    }

    $response["status"] = true;
    $response["data"] = $data;
} else {
    $response["status"] = false;
    $response["message"] = mysqli_error($conn);
}

echo json_encode($response);
?>