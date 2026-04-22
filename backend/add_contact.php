<?php
/**
 * Accepts JSON POST: { "name", "email", "message" }
 * Inserts into contacts table and returns JSON.
 */
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Accept");
header("Content-Type: application/json; charset=UTF-8");

if ($_SERVER["REQUEST_METHOD"] === "OPTIONS") {
    http_response_code(204);
    exit;
}

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo json_encode([
        "success" => false,
        "message" => "Method not allowed",
    ]);
    exit;
}

try {
    require_once __DIR__ . "/db_connection.php";
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Database connection failed. Check db_connection.php and MySQL.",
    ]);
    exit;
}

$raw = file_get_contents("php://input");
$data = json_decode($raw, true);

if (!is_array($data)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Invalid JSON body",
    ]);
    exit;
}

$name = isset($data["name"]) ? trim((string) $data["name"]) : "";
$email = isset($data["email"]) ? trim((string) $data["email"]) : "";
$message = isset($data["message"]) ? trim((string) $data["message"]) : "";

if ($name === "" || $email === "" || $message === "") {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Name, email, and message are required.",
    ]);
    exit;
}

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Please enter a valid email address.",
    ]);
    exit;
}

if (strlen($name) > 255 || strlen($email) > 255) {
    http_response_code(400);
    echo json_encode([
        "success" => false,
        "message" => "Name or email is too long.",
    ]);
    exit;
}

try {
    $stmt = $conn->prepare(
        "INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)"
    );
    $stmt->bind_param("sss", $name, $email, $message);
    $stmt->execute();
    $stmt->close();

    echo json_encode([
        "success" => true,
        "message" => "Message received. We will get back to you shortly.",
    ]);
} catch (Throwable $e) {
    http_response_code(500);
    echo json_encode([
        "success" => false,
        "message" => "Could not save your message. Please try again later.",
    ]);
} finally {
    if (isset($conn) && $conn instanceof mysqli) {
        $conn->close();
    }
}
