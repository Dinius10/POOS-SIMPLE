<?php
//API for Products

require_once '../models/Product.php';

header('Content-Type: application/json');

$product = new Product();

$method = $_SERVER['REQUEST_METHOD'];

switch ($method) {
    case 'GET':
        if (isset($_GET['id'])) {
            $data = $product->getById($_GET['id']);
        } else {
            $data = $product->getAll();
        }
        echo json_encode($data);
        break;

    case 'POST':
        $data = json_decode(file_get_contents('php://input'), true);
        if ($product->create($data['name'], $data['price'], $data['stock'])) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['error' => 'Error al crear el producto']);
        }
        break;

    case 'PUT':
        $data = json_decode(file_get_contents('php://input'), true);
        if ($product->update($data['id'], $data['name'], $data['price'], $data['stock'])) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['error' => 'Error al actualizar el producto']);
        }
        break;

    case 'DELETE':
        $data = json_decode(file_get_contents('php://input'), true);
        if ($product->delete($data['id'])) {
            echo json_encode(['success' => true]);
        } else {
            echo json_encode(['error' => 'Error al eliminar el producto']);
        }
        break;

    default:
        echo json_encode(['error' => 'Método no soportado']);
        break;
}
?>