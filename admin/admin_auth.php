<?php
/**
 * AUTENTICAÇÃO E ROTEAMENTO SEGURO - DEVPLAY
 * TCC: Middleware de segurança implementado em todas as rotas da pasta /admin.
 * TCC: Bloqueia acesso sem sessão validada e gera Tokens CSRF únicos por sessão.
 */

if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

if (!isset($_SESSION['admin_logado']) || $_SESSION['admin_logado'] !== true) {
    header('Location: ../login.php');
    exit();
}

// Gerar token CSRF se não existir
if (empty($_SESSION['csrf_token'])) {
    $_SESSION['csrf_token'] = bin2hex(random_bytes(32));
}
?>
