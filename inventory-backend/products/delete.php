<?php
include '../db.php';

if ($_SERVER['REQUEST_METHOD'] == "POST") {
    // Handle JSON input
    $input = json_decode(file_get_contents('php://input'), true);
    
    $id = $input['id'] ?? $_POST['id'] ?? '';
    $sql = "DELETE FROM products WHERE id='$id'";
    
    if(mysqli_query($conn, $sql)){
        echo json_encode(["status" => "success", "message" => "Product deleted successfully"]);
    } else {
        echo json_encode(["status" => "error", "message" => "Error deleting product: " . mysqli_error($conn)]);
    }
}
?>