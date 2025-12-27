<?php
include "../db.php";

if ($_SERVER['REQUEST_METHOD']=="POST") {
    // Handle JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Use JSON data if available, otherwise use POST data
    $id = $input['id'] ?? $_POST['id'] ?? '';
    $name = $input['name'] ?? $_POST['name'] ?? '';
    $category = $input['category'] ?? $_POST['category'] ?? '';
    $price = $input['price'] ?? $_POST['price'] ?? '';
    $quantity = $input['quantity'] ?? $_POST['quantity'] ?? '';

    $sql = "UPDATE products SET 
            name='$name', 
            category='$category', 
            price='$price', 
            quantity='$quantity' 
            WHERE id='$id'";

    if(mysqli_query($conn, $sql)){
        echo json_encode(["status" => "success", "message" => "Product updated successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error updating product: " . mysqli_error($conn)]);
    }
}