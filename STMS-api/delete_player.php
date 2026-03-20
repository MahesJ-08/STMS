<?php

include "db.php";

$id = $_GET['id'];

$sql = "DELETE FROM tbl_player WHERE player_id='$id'";

$result = mysqli_query($conn,$sql);

if($result){

    echo json_encode([
        "status"=>true,
        "message"=>"Player deleted successfully",
        "msg_type"=>"success"
    ]);

}else{

    echo json_encode([
        "status"=>false,
        "message"=>"Player delete failed",
        "msg_type"=>"danger"
    ]);

}

?>