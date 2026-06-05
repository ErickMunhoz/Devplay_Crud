<?php
session_start();
?>
<!DOCTYPE html>
<html lang="pt-BR">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DevPlay - Fritar Ovo (Terminal ASCII)</title>
    <link rel="icon" href="imagem/DEV-PLAY-LOGO-Aline.svg">
    <link rel="stylesheet" href="css/style.css">
    <link rel="stylesheet" href="css/egg_game.css">
    <script src="js/theme.js"></script>
    <!-- Incluir biblioteca GSAP e Lenis para consistência com a plataforma -->
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/studio-freight/lenis@1.0.19/bundled/lenis.min.js"></script>
</head>
<body>

    <?php include 'components/header.php'; ?>

    <main class="main egg-game-main">
        <div class="container">
            <section class="egg-game-container glass-panel">
                <header class="game-header">
                    <h2>Terminal Cozinha: Fritar Ovo</h2>
                    <p>Controle a Aline via interface retro para concluir a receita perfeita.</p>
                </header>

                <div class="game-layout">
                    <!-- Monitor ASCII Central -->
                    <div class="monitor-wrapper">
                        <div class="crt-effect"></div>
                        <div class="monitor-screen">
                            <pre id="ascii-art" class="ascii-art">
Carregando cenário...
                            </pre>
                            <div class="status-bar">
                                <span id="status-location">Local: ---</span>
                                <span id="status-hands">Mãos: Livres</span>
                            </div>
                        </div>
                    </div>

                    <!-- Controles e Terminal -->
                    <div class="control-panel">
                        <div class="terminal-log" id="terminal-log">
                            > Sistema iniciado. Aguardando comandos...
                        </div>

                        <div class="actions-grid" id="actions-grid">
                            <!-- Os botões serão injetados dinamicamente via JS baseados no local -->
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </main>

    <footer class="footer" role="contentinfo">
        <div class="container">
            <div class="footer-content">
                <p class="footer-text">
                    Feito por alunos do curso de Desenvolvimento de Sistemas
                </p>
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

    <script src="js/egg_game.js"></script>
    <!-- Reutilizar inicialização de lenis e tema global -->
    <script src="js/gsap_animations.js"></script>
</body>
</html>
