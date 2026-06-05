<?php
require_once 'admin_auth.php';

include '../config/conexao.php';
/** @var mysqli $conn */

$erro = '';
$sucesso = '';

if($_SERVER['REQUEST_METHOD'] == 'POST') {
    $nome = trim($_POST['nome']);
    $email = trim($_POST['email']);
    $senha = $_POST['senha'];
    $confirmar_senha = $_POST['confirmar_senha'];

    // Validações
    if(empty($nome) || empty($email) || empty($senha) || empty($confirmar_senha)) {
        $erro = 'Todos os campos são obrigatórios!';
    } elseif(strlen($nome) < 3) {
        $erro = 'O nome deve ter pelo menos 3 caracteres!';
    } elseif(!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $erro = 'Por favor, insira um email válido!';
    } elseif(strlen($senha) < 6) {
        $erro = 'A senha deve ter pelo menos 6 caracteres!';
    } elseif($senha !== $confirmar_senha) {
        $erro = 'As senhas não conferem!';
    } else {
        // Verificar se o email já existe
        $sql_check = "SELECT id FROM usuarios WHERE email = '$email'";
        $result_check = mysqli_query($conn, $sql_check);
        
        if(mysqli_num_rows($result_check) > 0) {
            $erro = 'Este email já está cadastrado!';
        } else {
            // Criptografar a senha
            $senha_hash = password_hash($senha, PASSWORD_DEFAULT);
            
            // Inserir novo usuário
            $sql = "INSERT INTO usuarios (nome, email, senha) VALUES ('$nome', '$email', '$senha_hash')";
            
            if(mysqli_query($conn, $sql)) {
                include '../config/backup.php';
                $sucesso = 'Usuário cadastrado com sucesso!';
                $nome = '';
                $email = '';
                $senha = '';
                $confirmar_senha = '';
            } else {
                $erro = 'Erro ao cadastrar usuário: ' . mysqli_error($conn);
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
    <title>Cadastrar Usuário - DevPlay Admin</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/admin.css">
    <script src="../js/theme.js"></script>
</head>
<body>
    <?php include '../components/header.php'; ?>

    <main class="admin-container container">
        <div class="form-container">
            <div class="form-header">
                <h2>Cadastrar Novo Usuário</h2>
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
                    <input type="text" id="nome" name="nome" placeholder="Nome do usuário" value="<?php echo isset($nome) ? htmlspecialchars($nome) : ''; ?>" required>
                </div>

                <div class="form-group">
                    <label for="email">Email</label>
                    <input type="email" id="email" name="email" placeholder="email@exemplo.com" value="<?php echo isset($email) ? htmlspecialchars($email) : ''; ?>" required>
                </div>

                <div class="form-group">
                    <label for="senha">Senha</label>
                    <input type="password" id="senha" name="senha" placeholder="Mínimo 6 caracteres" required>
                </div>

                <div class="form-group">
                    <label for="confirmar_senha">Confirmar Senha</label>
                    <input type="password" id="confirmar_senha" name="confirmar_senha" placeholder="Confirme a senha" required>
                </div>

                <button type="submit" class="btn-submit">Cadastrar Usuário</button>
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


