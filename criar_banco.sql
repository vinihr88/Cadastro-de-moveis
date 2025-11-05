-- Criar banco de dados
CREATE DATABASE IF NOT EXISTS loja_moveis;

-- Usar o banco de dados
USE loja_moveis;

-- Criar tabela de móveis
CREATE TABLE IF NOT EXISTS moveis (
    id INT(11) NOT NULL AUTO_INCREMENT,
    nome VARCHAR(255) NOT NULL,
    descricao TEXT,
    preco DECIMAL(10,2) NOT NULL,
    categoria VARCHAR(100),
    estoque INT(11) DEFAULT 0,
    fornecedor VARCHAR(255),
    data_cadastro TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8;

-- Inserir dados de exemplo
INSERT INTO moveis (nome, descricao, preco, categoria, estoque, fornecedor) VALUES
('Sofá 3 Lugares', 'Sofá confortável em tecido suede marrom', 1299.90, 'Sala de Estar', 5, 'Móveis Silva'),
('Mesa de Jantar', 'Mesa de jantar em madeira maciça 6 lugares', 1899.00, 'Sala de Jantar', 3, 'Madeiras Brasil'),
('Cama Queen', 'Cama queen size com cabeceira estofada', 2499.90, 'Quarto', 8, 'Sleep&Bath'),
('Guarda-Roupa 4 Portas', 'Guarda-roupa com espelho e gaveteiros', 1599.00, 'Quarto', 4, 'Móveis Silva'),
('Cadeira de Escritório', 'Cadeira ergonômica com rodízios', 399.90, 'Escritório', 12, 'OfficeMax'),
('Estante para Livros', 'Estante 5 prateleiras em MDF branco', 299.00, 'Sala de Estar', 6, 'Móveis Modernos'),
('Cômoda 6 Gavetas', 'Cômoda com gavetas grandes', 799.90, 'Quarto', 7, 'Móveis Silva'),
('Mesa de Centro', 'Mesa de centro de vidro e madeira', 599.00, 'Sala de Estar', 9, 'Design Móveis'),
('Poltrona Reclinável', 'Poltrona reclinável em couro sintético', 899.00, 'Sala de Estar', 2, 'Conforto Máximo'),
('Escrivaninha', 'Escrivaninha com gavetas e espaço para computador', 699.90, 'Escritório', 5, 'OfficeMax');