<?php
include("db.php");

$response = ["status"=>false,"message"=>"","msg_type"=>"danger","data"=>[]];

$id = $_GET['id'];

$sql = "DELETE FROM tbl_tournament WHERE tournament_id = '$id'";

if (mysqli_query($conn, $sql)) {
    $response["status"] = true;
    $response["message"] = "Tournament deleted successfully";
    $response["msg_type"] = "success";
} else {
    $response["message"] = "Delete failed";
}

echo json_encode($response);
?>