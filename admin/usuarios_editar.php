<?php
require_once 'admin_auth.php';

include '../config/conexao.php';
/** @var mysqli $conn */

$erro = '';
$sucesso = '';
$id = $_GET['id'] ?? '';

if(empty($id)) {
    header('Location: usuarios_listar.php');
    exit();
}

// Buscar usuário
$sql = "SELECT * FROM usuarios WHERE id = $id";
$result = mysqli_query($conn, $sql);

if(!$result || mysqli_num_rows($result) == 0) {
    header('Location: usuarios_listar.php');
    exit();
}

$usuario = mysqli_fetch_assoc($result);

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nome = trim($_POST['nome']);
    $email = trim($_POST['email']);
    $senha = $_POST['senha'];

    // Validações
    if(empty($nome) || empty($email)) {
        $erro = 'Nome e email são obrigatórios!';
    } elseif(strlen($nome) < 3) {
        $erro = 'O nome deve ter pelo menos 3 caracteres!';
    } elseif(!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $erro = 'Por favor, insira um email válido!';
    } else {
        // Verificar se o email já existe (para outro usuário)
        $sql_check = "SELECT id FROM usuarios WHERE email = '$email' AND id != $id";
        $result_check = mysqli_query($conn, $sql_check);
        
        if(mysqli_num_rows($result_check) > 0) {
            $erro = 'Este email já está cadastrado por outro usuário!';
        } else {
            // Se a senha foi preenchida, atualizar com nova senha
            $sql_update = '';
            if(!empty($senha)) {
                if(strlen($senha) < 6) {
                    $erro = 'A senha deve ter pelo menos 6 caracteres!';
                } else {
                    $senha_hash = password_hash($senha, PASSWORD_DEFAULT);
                    $sql_update = "UPDATE usuarios SET nome = '$nome', email = '$email', senha = '$senha_hash' WHERE id = $id";
                }
            } else {
                // Atualizar sem alterar a senha
                $sql_update = "UPDATE usuarios SET nome = '$nome', email = '$email' WHERE id = $id";
            }

            if(empty($erro) && mysqli_query($conn, $sql_update)) {
                include '../config/backup.php';
                $sucesso = 'Usuário atualizado com sucesso!';
                // Recarregar os dados
                $sql = "SELECT * FROM usuarios WHERE id = $id";
                $result = mysqli_query($conn, $sql);
                $usuario = mysqli_fetch_assoc($result);
            } else {
                $erro = 'Erro ao atualizar usuário: ' . mysqli_error($conn);
            }
        }
    }
}
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Editar Usuário - DevPlay Admin</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/admin.css">
    <script src="../js/theme.js"></script>
</head>
<body>
    <?php include '../components/header.php'; ?>

    <main class="admin-container container">
        <div class="form-container">
            <div class="form-header">
                <h2>Editar Usuário</h2>
            </div>

            <?php if($erro): ?>
                <div class="alert alert-erro">
                    <?php echo $erro; ?>
                </div>
            <?php endif; ?>

            <?php if($sucesso): ?>
                <div class="alert alert-sucesso">
                    <?php echo $sucesso; ?>
                </div>
            <?php endif; ?>

            <form method="POST" action="">
                <div class="form-group">
                    <label for="nome">Nome Completo</label>
                    <input type="text" id="nome" name="nome" placeholder="Nome do usuário" value="<?php echo htmlspecialchars($usuario['nome']); ?>" required>
                </div>

                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="email@exemplo.com" value="<?php echo htmlspecialchars($usuario['email']); ?>" required>
                </div>

                <div class="form-group">
                    <label for="senha">Nova Senha (deixe em branco para manter a atual)</label>
                    <input type="password" id="senha" name="senha" placeholder="Deixe em branco para não alterar">
                    <small>Se preenchido, deve ter no mínimo 6 caracteres</small>
                </div>

                <button type="submit" class="btn-submit">Atualizar Usuário</button>
            </form>

            <a href="usuarios_listar.php" class="btn-voltar">← Voltar</a>
        </div>
    </main>

    <!-- Biblioteca GSAP para animações -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <script src="../js/gsap_animations.js"></script>
</body>
</html>


