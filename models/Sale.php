<?php
// Sale Model Class

require_once '../config/db.php';

class Sale {
    private $conn;
    private $sales_table = 'sales';
    private $sale_items_table = 'sale_items';

    public $id;
    public $date;
    public $total;

    public function __construct() {
        $database = new Database();
        $this->conn = $database->getConnection();
    }

    // Create a new sale
    public function create($total) {
        $query = "INSERT INTO " . $this->sales_table . " (date, total) VALUES (NOW(), :total)";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(':total', $total);
        if ($stmt->execute()) {
            return $this->conn->lastInsertId();
        }
        return false;
    }

    // Add sale items
    public function addItems($sale_id, $items) {
        foreach ($items as $item) {
            $query = "INSERT INTO " . $this->sale_items_table . " (sale_id, product_id, quantity, price) VALUES (:sale_id, :product_id, :quantity, :price)";
            $stmt = $this->conn->prepare($query);
            $stmt->bindParam(':sale_id', $sale_id);
            $stmt->bindParam(':product_id', $item['product_id']);
            $stmt->bindParam(':quantity', $item['quantity']);
            $stmt->bindParam(':price', $item['price']);
            $stmt->execute();
        }
        return true;
    }
}
?>