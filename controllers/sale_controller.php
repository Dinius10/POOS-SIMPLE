<?php
//  API for Sales

require_once '../models/Sale.php';
require_once '../models/Product.php';

header('Content-Type: application/json');

$sale = new Sale();
$product = new Product();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $items = $data['items'];
    $total = 0;

    // Calculate total and update stock
    foreach ($items as $item) {
        $prod = $product->getById($item['product_id']);
        if ($prod['stock'] < $item['quantity']) {
            echo json_encode(['error' => 'Stock insuficiente para ' . $prod['name']]);
            exit;
        }
        $total += $prod['price'] * $item['quantity'];
        $product->updateStock($item['product_id'], $item['quantity']);
    }

    $sale_id = $sale->create($total);
    if ($sale_id) {
        $sale->addItems($sale_id, $items);
        echo json_encode(['success' => true, 'sale_id' => $sale_id, 'total' => $total]);
    } else {
        echo json_encode(['error' => 'Error al crear la venta']);
    }
}
?>