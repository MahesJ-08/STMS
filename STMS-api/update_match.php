<?php
include("db.php");

// Get JSON input
$data = json_decode(file_get_contents("php://input"), true);

// Validate inputs
$match_id = isset($data['match_id']) ? (int)$data['match_id'] : 0;
$winner = isset($data['winner']) && $data['winner'] !== "" ? (int)$data['winner'] : NULL;
$match_status = "Completed";

$response = ["status" => false, "message" => "", "msg_type" => "danger"];

// ❌ Check if winner exists in tbl_team
if ($winner !== NULL) {
    $checkSql = "SELECT team_id FROM tbl_team WHERE team_id = ?";
    $checkStmt = $conn->prepare($checkSql);
    $checkStmt->bind_param("i", $winner);
    $checkStmt->execute();
    $checkStmt->store_result();

    if ($checkStmt->num_rows === 0) {
        $response['message'] = "Invalid winner selected";
        echo json_encode($response);
        exit;
    }
}

// ✅ Use NULL correctly in bind_param
$sql = "UPDATE tbl_match SET winner = ?, match_status = ? WHERE match_id = ?";
$stmt = $conn->prepare($sql);

// If $winner is NULL, we need to pass it as NULL
if ($winner === NULL) {
    $stmt->bind_param("ssi", $winner, $match_status, $match_id); // i -> integer; s -> string
} else {
    $stmt->bind_param("isi", $winner, $match_status, $match_id);
}

if ($stmt->execute()) {
    $response['status'] = true;
    $response['message'] = "Match result updated successfully";
    $response['msg_type'] = "success";
} else {
    $response['message'] = "Error: " . $stmt->error;
}

echo json_encode($response);
?>