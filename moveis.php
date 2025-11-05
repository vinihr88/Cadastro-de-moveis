<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json; charset=UTF-8");
header("Access-Control-Allow-Methods: POST, GET, PUT, DELETE, OPTIONS");
header("Access-Control-Max-Age: 3600");
header("Access-Control-Allow-Headers: Content-Type, Access-Control-Allow-Headers, Authorization, X-Requested-With");

include_once '../config/database.php';
include_once '../classes/Movel.php';

$database = new Database();
$db = $database->getConnection();

$movel = new Movel($db);

$method = $_SERVER['REQUEST_METHOD'];

if($method == 'OPTIONS') {
    http_response_code(200);
    exit();
}

switch($method) {
    case 'GET':
        if(isset($_GET['id'])) {
            $movel->id = $_GET['id'];
            $movel->readOne();
            
            if($movel->nome != null) {
                $movel_arr = array(
                    "id" => $movel->id,
                    "nome" => $movel->nome,
                    "descricao" => $movel->descricao,
                    "preco" => $movel->preco,
                    "categoria" => $movel->categoria,
                    "estoque" => $movel->estoque,
                    "fornecedor" => $movel->fornecedor,
                    "data_cadastro" => $movel->data_cadastro
                );
                http_response_code(200);
                echo json_encode($movel_arr);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Móvel não encontrado."));
            }
        } else {
            $stmt = $movel->read();
            $num = $stmt->rowCount();
            
            if($num > 0) {
                $moveis_arr = array();
                $moveis_arr["records"] = array();
                
                while ($row = $stmt->fetch(PDO::FETCH_ASSOC)) {
                    extract($row);
                    
                    $movel_item = array(
                        "id" => $id,
                        "nome" => $nome,
                        "descricao" => $descricao,
                        "preco" => $preco,
                        "categoria" => $categoria,
                        "estoque" => $estoque,
                        "fornecedor" => $fornecedor,
                        "data_cadastro" => $data_cadastro
                    );
                    
                    array_push($moveis_arr["records"], $movel_item);
                }
                
                http_response_code(200);
                echo json_encode($moveis_arr);
            } else {
                http_response_code(404);
                echo json_encode(array("message" => "Nenhum móvel encontrado."));
            }
        }
        break;

    case 'POST':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->nome) && !empty($data->preco)) {
            $movel->nome = $data->nome;
            $movel->descricao = $data->descricao;
            $movel->preco = $data->preco;
            $movel->categoria = $data->categoria;
            $movel->estoque = $data->estoque;
            $movel->fornecedor = $data->fornecedor;
            
            if($movel->create()) {
                http_response_code(201);
                echo json_encode(array("message" => "Móvel cadastrado com sucesso."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Erro ao cadastrar móvel."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Dados incompletos. Nome e preço são obrigatórios."));
        }
        break;

    case 'PUT':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id) && !empty($data->nome) && !empty($data->preco)) {
            $movel->id = $data->id;
            $movel->nome = $data->nome;
            $movel->descricao = $data->descricao;
            $movel->preco = $data->preco;
            $movel->categoria = $data->categoria;
            $movel->estoque = $data->estoque;
            $movel->fornecedor = $data->fornecedor;
            
            if($movel->update()) {
                http_response_code(200);
                echo json_encode(array("message" => "Móvel atualizado com sucesso."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Erro ao atualizar móvel."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "Dados incompletos. ID, nome e preço são obrigatórios."));
        }
        break;

    case 'DELETE':
        $data = json_decode(file_get_contents("php://input"));
        
        if(!empty($data->id)) {
            $movel->id = $data->id;
            
            if($movel->delete()) {
                http_response_code(200);
                echo json_encode(array("message" => "Móvel excluído com sucesso."));
            } else {
                http_response_code(503);
                echo json_encode(array("message" => "Erro ao excluir móvel."));
            }
        } else {
            http_response_code(400);
            echo json_encode(array("message" => "ID do móvel é obrigatório."));
        }
        break;

    default:
        http_response_code(405);
        echo json_encode(array("message" => "Método não permitido."));
        break;
}
?>