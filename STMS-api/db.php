<?php

header("Content-Type: application/json");
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");

$conn = mysqli_connect("localhost","root","","stms");

if(!$conn)
{
    die("Connection Failed: ".mysqli_connect_errno());
}

?>