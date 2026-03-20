<?php
include("db.php");

$response = ["status" => false, "message" => "", "msg_type" => "danger", "data" => []];

if ($_SERVER['REQUEST_METHOD'] == "POST") {

    $name = isset($_POST['tournament_name']) ? $_POST['tournament_name'] : "";
    $sport = isset($_POST['sport_type']) ? $_POST['sport_type'] : "";
    $start = isset($_POST['start_date']) ? $_POST['start_date'] : "";
    $end = isset($_POST['end_date']) ? $_POST['end_date'] : "";
    $desc = isset($_POST['description']) ? $_POST['description'] : "";

    $imageName = null;

    // ✅ Check if tournament already exists
    $check_stmt = mysqli_prepare($conn, "SELECT * FROM tbl_tournament WHERE tournament_name = ?");
    mysqli_stmt_bind_param($check_stmt, "s", $name);
    mysqli_stmt_execute($check_stmt);
    $result_check = mysqli_stmt_get_result($check_stmt);

    if (mysqli_num_rows($result_check) > 0) {
        $response["status"] = false;
        $response["message"] = "Tournament already exists";
        $response["msg_type"] = "warning";
        echo json_encode($response);
        exit;
    }

    // Image Upload
    if (isset($_FILES['banner_image']) && $_FILES['banner_image']['error'] == 0) {
        $imageName = time() . "_" . basename($_FILES['banner_image']['name']);
        $uploadDir = "uploads/tournament/";
        if (!is_dir($uploadDir)) {
            mkdir($uploadDir, 0777, true); // create folder if not exists
        }
        move_uploaded_file($_FILES['banner_image']['tmp_name'], $uploadDir . $imageName);
    }

    // Use prepared statement to prevent SQL injection
    $stmt = mysqli_prepare($conn, "INSERT INTO tbl_tournament (tournament_name, sport_type, start_date, end_date, description, banner_image) VALUES (?, ?, ?, ?, ?, ?)");
    mysqli_stmt_bind_param($stmt, "ssssss", $name, $sport, $start, $end, $desc, $imageName);

    if (mysqli_stmt_execute($stmt)) {
        $response["status"] = true;
        $response["message"] = "Tournament added successfully";
        $response["msg_type"] = "success";
    } else {
        $response["message"] = "Failed to add tournament: " . mysqli_stmt_error($stmt);
        $response["debug"] = mysqli_error($conn);
    }

    mysqli_stmt_close($stmt);
}

echo json_encode($response);