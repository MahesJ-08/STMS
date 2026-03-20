<?php
include("db.php");

header("Content-Type: application/json");

$data = json_decode(file_get_contents("php://input"),true);

if(!$data)
{
    echo json_encode([
        "status" => false,
        "message" => "No data received",
        "msg_type"=>"danger"
    ]);
    exit();
}

$email = $data["email"];
$password = $data["password"];

$check = mysqli_prepare($conn,"SELECT * FROM tbl_user WHERE email = ? AND password = ?");
mysqli_stmt_bind_param($check,"ss",$email,$password);
mysqli_stmt_execute($check);

$result = mysqli_stmt_get_result($check);

if(mysqli_num_rows($result) > 0)
{
    $user = mysqli_fetch_assoc($result);

    echo json_encode([
        "status" => true,
        "message" => "Login Successful",
        "msg_type" => "success",
        "user" => $user
    ]);
}
else
{
   echo json_encode([
        "status" => false,
        "message" => "Invalid Data",
        "msg_type" => "danger"
    ]);
}
?>