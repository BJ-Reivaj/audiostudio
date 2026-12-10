<?php
header("Content-Type: application/json; charset=utf-8");

$data = json_decode(file_get_contents("php://input"), true);
if (!$data) {
    http_response_code(400);
    echo json_encode(["ok" => false, "error" => "Datos inválidos"]);
    exit;
}

$conn = new mysqli("127.0.0.1", "root", "", "audiostudio_tienda");
if ($conn->connect_error) {
    http_response_code(500);
    echo json_encode(["ok" => false, "error" => "Error de conexión a MySQL"]);
    exit;
}
$conn->set_charset("utf8mb4");

$stmt = $conn->prepare(
    "INSERT INTO compras_clientes (cliente, correo, numero_cuenta, terminacion_tarjeta, producto, cantidad, total)
     VALUES (?, ?, ?, ?, ?, ?, ?)"
);

$cliente = $data["cliente"] ?? "";
$correo = $data["correo"] ?? "";
$cuenta = $data["numeroCuenta"] ?? "";
$term = $data["terminacionTarjeta"] ?? "";
$producto = $data["producto"] ?? "";
$cantidad = (int)($data["cantidad"] ?? 1);
$total = (float)($data["total"] ?? 0);

$stmt->bind_param("sssssid", $cliente, $correo, $cuenta, $term, $producto, $cantidad, $total);
$ok = $stmt->execute();

echo json_encode(["ok" => $ok, "id" => $conn->insert_id]);
$stmt->close();
$conn->close();