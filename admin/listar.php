<?php
require_once 'admin_auth.php';

include '../config/conexao.php';

$sql = "SELECT * FROM jogos ORDER BY id DESC";
$result = mysqli_query($conn, $sql);
?>
<!DOCTYPE html>
<html lang="pt-BR">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Gerenciar Jogos - DevPlay</title>
    <link rel="stylesheet" href="../css/style.css">
    <link rel="stylesheet" href="../css/admin.css">
    
    <!-- JAVASCRIPT: Lógica do tema carregada bem cedo para evitar piscar de tela -->
    <script src="../js/theme.js"></script>
</head>

<body>
    <?php include '../components/header.php'; ?>

    <main class="admin-container container">
        <div class="admin-header">
            <h2>Gerenciar Jogos</h2>
            <a href="cadastrar.php" class="btn btn-add">Cadastrar Novo Jogo</a>
        </div>

        <div class="table-responsive">
            <table>
                <thead>
                    <tr>
                        <th>Imagem</th>
                        <th>Título</th>
                        <th>Tipo</th>
                        <th>URL</th>
                        <th class="actions-col">Ações</th>
                    </tr>
                </thead>
                <tbody>
                    <?php while ($row = mysqli_fetch_assoc($result)): ?>
                        <tr>
                            <td>
                                <?php if (preg_match('/\.mp4($|\?)/i', $row['imagem'])) { ?>
                                    <video src="<?php echo htmlspecialchars($row['imagem']); ?>" class="game-thumb" autoplay loop muted playsinline style="object-fit: cover;"></video>
                                <?php } else { ?>
                                    <img src="<?php echo htmlspecialchars($row['imagem']); ?>" class="game-thumb" alt="">
                                <?php } ?>
                            </td>
                            <td><?php echo $row['titulo']; ?></td>
                            <td><?php echo $row['tipo']; ?></td>
                            <td class="url-cell"><?php echo $row['url']; ?></td>
                            <td>
                                <div class="action-container">
                                    <a href="editar.php?id=<?php echo $row['id']; ?>" class="btn btn-edit">Editar</a>
                                    <form action="processar.php" method="POST" style="display:inline;">
                                        <input type="hidden" name="acao" value="deletar">
                                        <input type="hidden" name="id" value="<?php echo $row['id']; ?>">
                                        <input type="hidden" name="csrf_token" value="<?php echo $_SESSION['csrf_token']; ?>">
                                        <button type="submit" class="btn btn-delete" style="border:none; cursor:pointer;" onclick="return confirm('Tem certeza que deseja excluir este jogo da plataforma DevPlay?')">Excluir</button>
                                    </form>
                                </div>
                            </td>
                        </tr>
                    <?php
endwhile; ?>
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
