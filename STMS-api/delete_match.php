<?php
include("db.php");

$data = json_decode(file_get_contents("php://input"), true);

$match_id = $data['match_id'];

$response = ["status" => false, "message" => "", "msg_type"=>"danger"];

if (!$match_id) {
    $response["message"] = "Match ID missing";
    echo json_encode($response);
    exit;
}

$sql = "DELETE FROM tbl_match WHERE match_id = ?";
$stmt = mysqli_prepare($conn, $sql);

mysqli_stmt_bind_param($stmt, "i", $match_id);

if (mysqli_stmt_execute($stmt)) {
    $response["status"] = true;
    $response["message"] = "Match deleted successfully";
    $response["msg_type"] = "success";
} else {
    $response["message"] = mysqli_error($conn);
}

echo json_encode($response);
?>