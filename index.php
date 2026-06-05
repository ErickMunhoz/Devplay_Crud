<?php
session_start();
include 'config/conexao.php';
/** @var mysqli $conn */
?>
<!DOCTYPE html>
<!-- Declaração do tipo de documento HTML5 - sempre deve ser a primeira linha -->
<html lang="pt-BR">
<!-- Tag raiz do HTML com idioma português brasileiro para acessibilidade -->

<head>
    <!-- script para ativar recursos de acessibilidade vindas do site UserWay -->
    <!-- https://manage.userway.org/widget/my-sites/p/1 -->
    <script src="https://cdn.userway.org/widget.js" data-account="9Htbp7aBd8"></script>

    <!-- Seção HEAD contém metadados que não aparecem na página, mas são importantes para o navegador -->

    <!-- Define a codificação de caracteres para suportar acentos e caracteres especiais -->
    <meta charset="UTF-8">

    <!-- Configuração para responsividade - faz a página se adaptar a diferentes tamanhos de tela -->
    <meta name="viewport" content="width=device-width, initial-scale=1.0">

    <!-- Descrição da página para motores de busca (SEO) -->
    <meta name="description" content="DevPlay - Plataforma de jogos educativos para treinar desenvolvimento de sistemas">

    <!-- Palavras-chave para motores de busca -->
    <meta name="keywords" content="jogos, desenvolvimento, programação, educação, sistemas">

    <!-- Autor da página -->
    <meta name="author" content="Alunos do Curso de Desenvolvimento de Sistemas">

    <!-- Favicon - ícone que aparece na aba do navegador (usando emoji como ícone) -->
    <link rel="icon" href="/imagem/DEV-PLAY-LOGO-Aline.svg">
    <!-- Título que aparece na aba do navegador -->
    <title>DevPlay - Plataforma de Jogos para Treinar Programação</title>

    <!-- Link para o arquivo CSS externo que contém todos os estilos -->
    <link rel="stylesheet" href="css/style.css">

    <!-- JAVASCRIPT: Lógica do tema carregada bem cedo para evitar piscar de tela -->
    <script src="js/theme.js"></script>
</head>

<body>
    <!-- Corpo da página onde fica todo o conteúdo visível -->

    <?php include 'components/header.php'; ?>


    <!-- CONTEÚDO PRINCIPAL DA PÁGINA -->
    <!-- role="main" identifica o conteúdo principal para leitores de tela -->
    <main class="main" role="main">
        <div class="container">

            <!-- SEÇÃO DE INTRODUÇÃO/HERO -->
            <!-- aria-labelledby conecta a seção com seu título -->
            <section class="hero" aria-labelledby="hero-title">
                <!-- Título principal da seção -->
                <h2 id="hero-title" class="hero-title">Aprenda Programação Jogando</h2>
                <!-- Parágrafo explicativo -->
                <p class="hero-description">
                    Desenvolva suas habilidades de programação através de jogos interativos e desafios práticos.
                    Criado por alunos, para alunos.
                </p>
            </section>

            <!-- SEÇÃO DOS JOGOS -->
            <!-- id="jogos" permite navegação via âncora -->
            <section class="games-section" id="jogos" aria-labelledby="games-title">
                <!-- Título da seção -->
                <h2 id="games-title" class="section-title">Jogos Disponíveis</h2>

                <!-- GRID DE JOGOS -->
                <!-- role="list" informa que é uma lista de itens -->
                <div class="games-grid" role="list">
                    <?php
$sql = "SELECT * FROM jogos ORDER BY id DESC";
$result = mysqli_query($conn, $sql);

if (mysqli_num_rows($result) > 0) {
    while ($row = mysqli_fetch_assoc($result)) {
?>
                            <article class="game-card" role="listitem">
                                <!-- Skeleton Overlay -->
                                <div class="skeleton-overlay">
                                    <div class="skeleton-image-placeholder"></div>
                                    <div class="skeleton-content-placeholder">
                                        <div class="skeleton-title-placeholder"></div>
                                        <div class="skeleton-desc-placeholder"></div>
                                        <div class="skeleton-desc-placeholder" style="width: 80%;"></div>
                                        <div class="skeleton-button-placeholder"></div>
                                    </div>
                                </div>
                                
                                <div class="game-image">
                                    <?php if (preg_match('/\.mp4($|\?)/i', $row['imagem'])) { ?>
                                        <video src="<?php echo htmlspecialchars($row['imagem']); ?>" autoplay loop muted playsinline style="width: 100%; height: 100%; object-fit: cover;"></video>
                                    <?php } else { ?>
                                        <img src="<?php echo htmlspecialchars($row['imagem']); ?>" alt="<?php echo htmlspecialchars($row['titulo']); ?>" loading="lazy">
                                    <?php } ?>
                                </div>
                                <div class="game-content">
                                    <h3 class="game-title"><?php echo $row['titulo']; ?></h3>
                                    <p class="game-description"><?php echo $row['descricao']; ?></p>
                                    <button class="game-button"
                                        data-type="<?php echo $row['tipo']; ?>"
                                        data-url="<?php echo $row['url']; ?>"
                                        aria-label="Jogar <?php echo $row['titulo']; ?>">
                                        Jogar Agora
                                    </button>
                                </div>
                            </article>
                    <?php
    }
}
?>

                    <!-- CARD: FRITAR OVO (LOCAL JS) -->
                    <article class="game-card" role="listitem">
                        <div class="game-image" style="background: #0c110c; display: flex; align-items: center; justify-content: center; padding: 20px;">
                            <pre style="color: #4af626; font-family: monospace; font-size: 10px; line-height: 1.1; margin:0; text-shadow: 0 0 5px #4af626;">
  ___      ___
 /   \    /   \
| (O) |  | (O) |
 \___/    \___/
  FRITAR  OVO
                            </pre>
                        </div>
                        <div class="game-content">
                            <h3 class="game-title">Fritar Ovo (Terminal)</h3>
                            <p class="game-description">Aline esqueceu de fazer compras! Ajude-a a preparar o jantar usando raciocínio lógico neste simulador retro ASCII.</p>
                            <!-- O data-type="local" usa window.location.href no JS existente, em vez do modal iframe -->
                            <button class="game-button"
                                onclick="window.location.href='egg_game.php';"
                                aria-label="Jogar Fritar Ovo">
                                Jogar Agora
                            </button>
                        </div>
                    </article>

                    <!-- CARD: FRITAR OVO V2 (COZINHA VISUAL) -->
                    <article class="game-card" role="listitem">
                        <div class="game-image game-image-letterbox">
                            <img class="img-main" src="games/egg_game_v2/images/bgtelainicial.png" alt="Fritar Ovo v2" loading="lazy">
                            <img class="img-blur" src="games/egg_game_v2/images/bgtelainicial.png" alt="" aria-hidden="true" loading="lazy">
                        </div>
                        <div class="game-content">
                            <h3 class="game-title">Fritar Ovo v2 (Cozinha)</h3>
                            <p class="game-description">Ajude a Aline a preparar a receita perfeita nesta nova versão com uma cozinha visual em tempo real, status detalhados e novas mecânicas de algoritmos.</p>
                            <button class="game-button"
                                data-type="internal"
                                data-url="games/egg_game_v2/index.html"
                                aria-label="Jogar Fritar Ovo v2">
                                Jogar Agora
                            </button>
                        </div>
                    </article>
                </div>
            </section>

            <!-- SEÇÃO SOBRE O PROJETO -->
            <section class="about-section" id="sobre" aria-labelledby="about-title">
                <h2 id="about-title" class="section-title">Sobre o DevPlay</h2>
                <div class="about-content">
                    <!-- Parágrafos explicativos sobre o projeto -->
                    <p>
                        O DevPlay é uma plataforma educativa desenvolvida para auxiliar no aprendizado de programação
                        e desenvolvimento de sistemas. Através de jogos interativos e desafios práticos,
                        os estudantes podem aplicar conceitos teóricos de forma divertida e engajante.
                    </p>
                    <p>
                        Esta plataforma foi criada como projeto colaborativo pelos alunos do curso de
                        Desenvolvimento de Sistemas, demonstrando na prática os conhecimentos adquiridos
                        em HTML, CSS e JavaScript.
                    </p>
                </div>
            </section>
        </div>
    </main>

    <!-- MODAL PARA JOGOS INTERNOS -->
    <!-- Modal é uma janela que aparece sobre o conteúdo principal -->
    <!-- role="dialog" indica que é uma caixa de diálogo -->
    <!-- aria-hidden="true" esconde do leitor de tela quando fechado -->
    <div class="modal" id="gameModal" role="dialog" aria-labelledby="modal-title" aria-hidden="true">
        <!-- Overlay escuro atrás do modal -->
        <div class="modal-overlay" aria-label="Fechar modal"></div>
        <!-- Conteúdo principal do modal -->
        <div class="modal-content">
            <!-- Cabeçalho do modal com título e botão fechar -->
            <div class="modal-header">
                <h3 id="modal-title" class="modal-title">Carregando jogo...</h3>
                <!-- Botão X para fechar -->
                <button class="modal-close" aria-label="Fechar jogo">
                    <!-- &times; é o símbolo × -->
                    <span aria-hidden="true">&times;</span>
                </button>
            </div>
            <!-- Corpo do modal onde o jogo será carregado -->
            <div class="modal-body">
                <!-- iframe carrega páginas externas dentro da nossa página -->
                <!-- allowfullscreen permite que o jogo use tela cheia se necessário -->
                <iframe id="gameFrame"
                    src=""
                    title="Jogo"
                    allowfullscreen>
                </iframe>
                <!-- Spinner de carregamento mostrado enquanto o jogo carrega -->
                <div class="loading-spinner" aria-label="Carregando...">
                    <!-- Círculo que gira (animação feita com CSS) -->
                    <div class="spinner"></div>
                    <p>Carregando jogo...</p>
                </div>
            </div>
        </div>
    </div>

    <!-- TOAST PARA NOTIFICAÇÕES -->
    <!-- Toast são mensagens temporárias que aparecem no canto da tela -->
    <!-- role="alert" faz leitores de tela anunciarem a mensagem -->
    <!-- aria-live="polite" anuncia mudanças sem interromper o usuário -->
    <div class="toast" id="toast" role="alert" aria-live="polite">
        <div class="toast-content">
            <!-- Ícone da notificação (emoji) -->
            <span class="toast-icon"></span>
            <!-- Texto da mensagem -->
            <span class="toast-message"></span>
        </div>
        <!-- Botão para fechar a notificação -->
        <button class="toast-close" aria-label="Fechar notificação">
            <span aria-hidden="true">&times;</span>
        </button>
    </div>


    <!-- Histórico de Notificações -->
    <div class="notification-history" id="notificationHistory" aria-hidden="true">
        <div class="notification-history-header">
            <h3>Notificações</h3>
            <button class="history-close" aria-label="Fechar histórico">&times;</button>
        </div>
        <div class="notification-history-body" id="notificationHistoryBody">
            <!-- Notificações serão inseridas aqui pelo JavaScript -->
            <p class="no-notifications">Nenhuma notificação ainda.</p>
        </div>
    </div>

    <!-- RODAPÉ DA PÁGINA -->
    <!-- role="contentinfo" identifica informações sobre a página -->
    <footer class="footer" role="contentinfo">
        <div class="container">
            <div class="footer-content">
                <!-- Texto principal do rodapé -->
                <p class="footer-text">
                    Feito por alunos do curso de Desenvolvimento de Sistemas
                </p>
                <!-- Copyright -->
                <p class="footer-year">
                    © 2025 DevPlay - Todos os direitos reservados
                </p>
            </div>
        </div>
    </footer>

    <!-- VLibras Widget - Acessibilidade em Libras -->
    <div vw class="enabled">
        <div vw-access-button class="active"></div>
        <div vw-plugin-wrapper>
            <div class="vw-plugin-top-wrapper"></div>
        </div>
    </div>
    <script src="https://vlibras.gov.br/app/vlibras-plugin.js"></script>
    <script>
        new window.VLibras.Widget('https://vlibras.gov.br/app');
    </script>

    <!-- JAVASCRIPT -->
    <!-- Carregado no final para garantir que o HTML já foi processado -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.29/bundled/lenis.min.js"></script>
    <script src="js/script.js"></script>
    <script src="js/gsap_animations.js"></script>
</body>

</html>

