<?php
class Movel {
    private $conn;
    private $table_name = "moveis";

    public $id;
    public $nome;
    public $descricao;
    public $preco;
    public $categoria;
    public $estoque;
    public $fornecedor;
    public $data_cadastro;

    public function __construct($db) {
        $this->conn = $db;
    }

    function create() {
        $query = "INSERT INTO " . $this->table_name . " 
                SET nome=:nome, descricao=:descricao, preco=:preco, 
                categoria=:categoria, estoque=:estoque, fornecedor=:fornecedor";

        $stmt = $this->conn->prepare($query);

        $this->nome = htmlspecialchars(strip_tags($this->nome));
        $this->descricao = htmlspecialchars(strip_tags($this->descricao));
        $this->preco = htmlspecialchars(strip_tags($this->preco));
        $this->categoria = htmlspecialchars(strip_tags($this->categoria));
        $this->estoque = htmlspecialchars(strip_tags($this->estoque));
        $this->fornecedor = htmlspecialchars(strip_tags($this->fornecedor));

        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":descricao", $this->descricao);
        $stmt->bindParam(":preco", $this->preco);
        $stmt->bindParam(":categoria", $this->categoria);
        $stmt->bindParam(":estoque", $this->estoque);
        $stmt->bindParam(":fornecedor", $this->fornecedor);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    function read() {
        $query = "SELECT * FROM " . $this->table_name . " ORDER BY id DESC";
        $stmt = $this->conn->prepare($query);
        $stmt->execute();
        return $stmt;
    }

    function readOne() {
        $query = "SELECT * FROM " . $this->table_name . " WHERE id = ? LIMIT 0,1";
        $stmt = $this->conn->prepare($query);
        $stmt->bindParam(1, $this->id);
        $stmt->execute();

        $row = $stmt->fetch(PDO::FETCH_ASSOC);

        if($row) {
            $this->nome = $row['nome'];
            $this->descricao = $row['descricao'];
            $this->preco = $row['preco'];
            $this->categoria = $row['categoria'];
            $this->estoque = $row['estoque'];
            $this->fornecedor = $row['fornecedor'];
            $this->data_cadastro = $row['data_cadastro'];
        }
    }

    function update() {
        $query = "UPDATE " . $this->table_name . " 
                SET nome=:nome, descricao=:descricao, preco=:preco, 
                categoria=:categoria, estoque=:estoque, fornecedor=:fornecedor 
                WHERE id=:id";

        $stmt = $this->conn->prepare($query);

        $this->nome = htmlspecialchars(strip_tags($this->nome));
        $this->descricao = htmlspecialchars(strip_tags($this->descricao));
        $this->preco = htmlspecialchars(strip_tags($this->preco));
        $this->categoria = htmlspecialchars(strip_tags($this->categoria));
        $this->estoque = htmlspecialchars(strip_tags($this->estoque));
        $this->fornecedor = htmlspecialchars(strip_tags($this->fornecedor));
        $this->id = htmlspecialchars(strip_tags($this->id));

        $stmt->bindParam(":nome", $this->nome);
        $stmt->bindParam(":descricao", $this->descricao);
        $stmt->bindParam(":preco", $this->preco);
        $stmt->bindParam(":categoria", $this->categoria);
        $stmt->bindParam(":estoque", $this->estoque);
        $stmt->bindParam(":fornecedor", $this->fornecedor);
        $stmt->bindParam(":id", $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }

    function delete() {
        $query = "DELETE FROM " . $this->table_name . " WHERE id = ?";
        $stmt = $this->conn->prepare($query);
        $this->id = htmlspecialchars(strip_tags($this->id));
        $stmt->bindParam(1, $this->id);

        if($stmt->execute()) {
            return true;
        }
        return false;
    }
}
?>