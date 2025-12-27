<?php
include '../db.php';

$sql = "SELECT * FROM products";
$result = mysqli_query($conn, $sql);
$products = [];
if(mysqli_num_rows($result) > 0){
    while($row = mysqli_fetch_assoc($result)){
        $products[] = $row;
    }
}
echo json_encode($products);
?>