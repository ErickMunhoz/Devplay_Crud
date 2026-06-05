<?php
require_once 'admin_auth.php';

include '../config/conexao.php';
/** @var mysqli $conn */

$sql = "SELECT * FROM usuarios ORDER BY data_cadastro DESC";
$result = mysqli_query($conn, $sql);

?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciar Usuários - DevPlay</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/admin.css">
    
    <!-- JAVASCRIPT: Lógica do tema carregada bem cedo para evitar piscar de tela -->
    <script src="../js/theme.js"></script>
</head>

<body>
    <?php include '../components/header.php'; ?>

    <main class="admin-container container">
        <div class="admin-header">
            <h2>Gerenciar Usuários</h2>
            <a href="usuarios_cadastrar.php" class="btn btn-add">Cadastrar Novo Usuário</a>
        </div>

        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Nome</th>
                        <th>Email</th>
                        <th>Data de Cadastro</th>
                        <th>Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <?php
                    if ($result && mysqli_num_rows($result) > 0) {
                        while ($usuario = mysqli_fetch_assoc($result)) {
                            $data_cadastro = date('d/m/Y H:i', strtotime($usuario['data_cadastro']));
                            echo "
                            <tr>
                                <td>{$usuario['id']}</td>
                                <td>{$usuario['nome']}</td>
                                <td>{$usuario['email']}</td>
                                <td>{$data_cadastro}</td>
                                <td>
                                    <div class='action-container'>
                                        <a href='usuarios_editar.php?id={$usuario['id']}' class='btn btn-edit'>Editar</a>
                                        <a href='usuarios_deletar.php?id={$usuario['id']}' class='btn btn-delete' onclick='return confirm(\"Tem certeza que deseja deletar este usuário?\");'>Deletar</a>
                                    </div>
                                </td>
                            </tr>
                            ";
                        }
                    } else {
                        echo "
                        <tr>
                            <td colspan='5' class='no-data'>
                                Nenhum usuário cadastrado ainda.
                            </td>
                        </tr>
                        ";
                    }
                    ?>
                </tbody>
            </table>
        </div>
    </main>

    <!-- Biblioteca GSAP para animações -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <script src="../js/gsap_animations.js"></script>
</body>

</html>


