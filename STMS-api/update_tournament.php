<?php
include("db.php");

$response = ["status"=>false,"message"=>"","msg_type"=>"danger"];

if ($_SERVER['REQUEST_METHOD'] === "POST") {

    $id = $_POST['tournament_id'];
    $name = $_POST['tournament_name'];
    $sport = $_POST['sport_type'];
    $start = $_POST['start_date'];
    $end = $_POST['end_date'];
    $desc = $_POST['description'];
    $imageName = null;

    if(isset($_FILES['banner_image']) && $_FILES['banner_image']['error'] === 0){
        $imageName = time() . "_" . basename($_FILES['banner_image']['name']);
        move_uploaded_file($_FILES['banner_image']['tmp_name'], "uploads/tournament/".$imageName);
    }

    // Update query
    if($imageName){
        $stmt = mysqli_prepare($conn, "UPDATE tbl_tournament SET tournament_name=?, sport_type=?, start_date=?, end_date=?, description=?, banner_image=? WHERE tournament_id=?");
        mysqli_stmt_bind_param($stmt, "ssssssi", $name, $sport, $start, $end, $desc, $imageName, $id);
    } else {
        $stmt = mysqli_prepare($conn, "UPDATE tbl_tournament SET tournament_name=?, sport_type=?, start_date=?, end_date=?, description=? WHERE tournament_id=?");
        mysqli_stmt_bind_param($stmt, "sssssi", $name, $sport, $start, $end, $desc, $id);
    }

    if(mysqli_stmt_execute($stmt)){
        $response["status"] = true;
        $response["message"] = "Tournament updated successfully!";
        $response["msg_type"] = "success";
    } else {
        $response["message"] = "Failed to update: ".mysqli_stmt_error($stmt);
    }

    mysqli_stmt_close($stmt);
}

echo json_encode($response);