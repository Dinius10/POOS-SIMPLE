<?php
//Database Connection Class (OOP)

class Database {
    private $host = 'localhost';
    private $db_name = 'pos_system';
    private $username = 'root'; // Change to your DB username
    private $password = ''; // Change to your DB password
    private $conn;

    public function __construct() {
        $this->conn = null;
        try {
            $this->conn = new PDO("mysql:host=" . $this->host . ";dbname=" . $this->db_name, $this->username, $this->password);
            $this->conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
        } catch(PDOException $e) {
            echo "Connection error: " . $e->getMessage();
        }
    }

    public function getConnection() {
        return $this->conn;
    }
}
?>