<?php
include "../db.php";

if ($_SERVER['REQUEST_METHOD']=="POST") {
    // Handle JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    // Use JSON data if available, otherwise use POST data
    $name = $input['name'] ?? $_POST['name'] ?? '';
    $category = $input['category'] ?? $_POST['category'] ?? '';
    $price = $input['price'] ?? $_POST['price'] ?? '';
    $quantity = $input['quantity'] ?? $_POST['quantity'] ?? '';

    $sql = "INSERT INTO products (name, category, price, quantity) 
    VALUES ('$name', '$category', '$price', '$quantity')";

    if(mysqli_query($conn, $sql)){
        echo json_encode(["status" => "success", "message" => "Product created successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error creating product: " . mysqli_error($conn)]);
    }
}

?>