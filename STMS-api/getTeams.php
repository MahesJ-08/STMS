<?php
include("db.php");

$sql = "SELECT * FROM tbl_team";
$result = mysqli_query($conn, $sql);

$teams = [];

if ($result) {
    while($row = mysqli_fetch_assoc($result)) {
        $teams[] = $row;
    }

    echo json_encode([
        "status" => true,
        "data" => $teams
    ]);
} else {
    echo json_encode([
        "status" => false,
        "message" => "Failed to fetch teams: " . mysqli_error($conn)
    ]);
}
?>