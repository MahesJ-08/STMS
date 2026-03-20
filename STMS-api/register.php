<?php

include("db.php");

$data = json_decode(file_get_contents("php://input"), true);

if(!$data){
    echo json_encode([
        "status" => false,
        "message" => "No data received",
        "msg_type"=>"danger"
    ]);
    exit();
}

$name = $data["name"];
$email = $data["email"];
$password = $data["password"];
$role = "user";

/* CHECK EMAIL */

$check = mysqli_prepare($conn,"SELECT user_id FROM tbl_user WHERE email=?");
mysqli_stmt_bind_param($check,"s",$email);
mysqli_stmt_execute($check);
mysqli_stmt_store_result($check);

if(mysqli_stmt_num_rows($check) > 0){

    echo json_encode([
        "status"=>false,
        "message"=>"Email already exists",
        "msg_type"=>"danger"
    ]);
    exit();
}

/* INSERT USER */

$stmt = mysqli_prepare($conn,"INSERT INTO tbl_user(name,email,password,role) VALUES(?,?,?,?)");

mysqli_stmt_bind_param($stmt,"ssss",$name,$email,$password,$role);

$result = mysqli_stmt_execute($stmt);

if($result){

    echo json_encode([
        "status"=>true,
        "message"=>"User Registered Successfully",
        "msg_type"=>"success"
    ]);

}else{

    echo json_encode([
        "status"=>false,
        "message"=>"Registration Failed",
        "msg_type"=>"danger"
    ]);

}

?>