<?php
// Загрузка переменных окружения из .env файла
function loadEnv($path = __DIR__ . '/.env') {
    if (!file_exists($path)) {
        return;
    }
    
    $lines = file($path, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES);
    foreach ($lines as $line) {
        if (strpos(trim($line), '#') === 0) {
            continue;
        }
        
        list($name, $value) = explode('=', $line, 2);
        $_ENV[trim($name)] = trim($value);
    }
}

loadEnv();

// Конфигурация базы данных
define('DB_TYPE', $_ENV['DB_TYPE'] ?? 'sqlite');
define('DB_PATH', $_ENV['DB_PATH'] ?? 'database.db');

// Конфигурация SOAP
define('SOAP_ENDPOINT', $_ENV['SOAP_ENDPOINT'] ?? 'http://localhost:8080/soap-server.php');
define('SOAP_NAMESPACE', 'http://library.example.com/soap');

// Debug режим
define('DEBUG', filter_var($_ENV['DEBUG'] ?? 'false', FILTER_VALIDATE_BOOLEAN));

// Подключение к базе данных
function getDbConnection() {
    try {
        $pdo = new PDO('sqlite:' . DB_PATH);
        $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
        return $pdo;
    } catch (PDOException $e) {
        if (DEBUG) {
            die("Database connection failed: " . $e->getMessage());
        }
        die("Database connection failed");
    }
}
