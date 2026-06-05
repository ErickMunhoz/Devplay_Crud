/**
 * SCRIPT PRINCIPAL DE ANIMAÇÕES - DEVPLAY
 * TCC: Utilização de GSAP e ScrollTrigger para micro-animações (Magnetic Hover).
 * TCC: Gerenciamento do ciclo de vida das Skeleton Screens no window.onload.
 * TCC: Tratamento de conflitos de CSS Transitions via classe gsap-active.
 */

/**
 * DevPlay - Plataforma de Jogos para Treinar Desenvolvimento
 * GSAP Animations Config
 * 
 * Este arquivo define e controla as animações visuais premium do projeto DevPlay
 * utilizando a biblioteca GSAP (GreenSock Animation Platform) e ScrollTrigger.
 * 
 * Certifica de que a biblioteca esteja disponível globalmente e implementa:
 * - Animações de entrada para Home, Login, Cadastro e Área Admin.
 * - Efeitos de rolagem suave e fade-in dinâmico (ScrollTrigger).
 * - Micro-animações interativas e transição de abas (Tabs).
 */

// Garantir que o GSAP esteja disponível no escopo global explicitamente de forma segura
if (typeof gsap !== 'undefined') {
    window.gsap = gsap;
    // Adiciona classe de controle para desativar animações CSS conflitantes
    document.documentElement.classList.add('gsap-active');
} else {
    console.warn('DevPlay: A biblioteca GSAP não foi carregada. As animações serão desativadas.');
}


// Aguarda o carregamento completo do DOM para iniciar as animações
document.addEventListener('DOMContentLoaded', () => {
    // Se o GSAP não estiver disponível, aborta para não gerar erros no console
    if (typeof gsap === 'undefined') return;

    // Registrar o plugin ScrollTrigger se ele tiver sido importado
    if (typeof ScrollTrigger !== 'undefined') {
        gsap.registerPlugin(ScrollTrigger);
    }
    
    // ==========================================
    // TCC: INTEGRAÇÃO SMOOTH SCROLL (LENIS + GSAP)
    // ==========================================
    if (typeof Lenis !== 'undefined') {
        const lenis = new Lenis({
            duration: 1.2,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            smooth: true,
            wheelMultiplier: 1, // Ajuste para não ficar tão rápido no mouse
            touchMultiplier: 2  // Melhor sensação no mobile
        });

        // Sincronizar Lenis com ScrollTrigger e otimizar FPS no scroll de forma responsiva
        let scrollTimeout;
        lenis.on('scroll', (e) => {
            ScrollTrigger.update();

            // TCC Otimização de Performance Baseada em Velocidade:
            // Obtém a velocidade de rolagem em tempo real (e.velocity). Se a velocidade for moderada/alta (> 0.8),
            // ativa a classe 'is-scrolling' para suspender pointer-events e shaders complexos.
            // Para evitar o "piscar" (flicker) do hover ao oscilar a velocidade, a classe só é removida
            // via debounce após o término completo do movimento.
            const velocity = Math.abs(e.velocity || 0);

            if (velocity > 0.8) {
                document.documentElement.classList.add('is-scrolling');
            }

            // Fallback com debounce (150ms) para garantir que a classe só seja removida 
            // quando a rolagem realmente parar, estabilizando as animações de hover.
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(() => {
                document.documentElement.classList.remove('is-scrolling');
            }, 150);
        });

        // Sincronizar estritamente o RAF do Lenis com o Ticker do GSAP (Recomendação Oficial)
        gsap.ticker.add((time) => {
            lenis.raf(time * 1000);
        });

        // Desativa o lag smoothing do GSAP para evitar conflitos de tempo com o Lenis
        gsap.ticker.lagSmoothing(0);
        
        console.log('DevPlay: Lenis Smooth Scroll inicializado com otimização de performance no scroll.');
    }
    
    console.log('DevPlay: GSAP e Animações inicializados com sucesso! 🚀');


    // ==========================================
    // 1. ANIMAÇÕES DA PÁGINA INICIAL (INDEX.PHP)
    // ==========================================
    const heroSection = document.querySelector('.hero');
    if (heroSection) {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 0.8 } });
        
        // Entrada suave do Cabeçalho
        if (document.querySelector('.header')) {
            tl.from('.header', { y: -70, opacity: 0 });
        }
        
        // Entrada premium e rotação lúdica do Logo
        const logo = document.querySelector('.logo');
        if (logo) {
            tl.from(logo, { scale: 0, rotation: -360, opacity: 0, duration: 1.2, ease: 'back.out(1.7)' }, '-=0.6');
        }
        
        // Entrada do Título e Descrição Hero (Efeito Text Reveal + Fade-in)
        const heroTitle = document.querySelector('.hero-title');
        const heroDescription = document.querySelector('.hero-description');
        
        if (heroTitle) {
            // Criação do efeito Reveal (máscara invisível por palavra para adaptação a quebras de linha)
            const text = heroTitle.textContent.trim();
            heroTitle.innerHTML = '';
            
            // TCC Bugfix: Remove o gradient do pai para evitar falhas de renderização (clip bug) no WebKit/Chrome
            heroTitle.style.background = 'none';
            heroTitle.style.webkitTextFillColor = 'initial';
            
            text.split(' ').forEach((word, index, array) => {
                const mask = document.createElement('span');
                mask.style.display = 'inline-block';
                mask.style.overflow = 'hidden';
                mask.style.verticalAlign = 'bottom';
                
                // Adiciona espaço entre as palavras, exceto na última
                if (index < array.length - 1) {
                    mask.style.marginRight = '0.3em';
                }

                const inner = document.createElement('span');
                inner.textContent = word;
                inner.style.display = 'inline-block';
                // TCC Bugfix: will-change removido pois causa 'paint artifacts' (linhas fantasmas) no WebKit com background-clip
                // Adicionado um pequeno padding para evitar cortes na descida das letras (como p, g, j)
                inner.style.paddingBottom = '0.1em';
                inner.style.marginBottom = '-0.1em';
                
                // Reaplica o gradiente diretamente na palavra (contorna o bug do WebKit)
                inner.style.background = 'linear-gradient(135deg, var(--primary), var(--secondary))';
                inner.style.webkitBackgroundClip = 'text';
                inner.style.webkitTextFillColor = 'transparent';
                inner.style.backgroundClip = 'text';
                
                inner.classList.add('hero-title-word');

                mask.appendChild(inner);
                heroTitle.appendChild(mask);
            });

            // Animação das palavras subindo de trás da máscara (100% deslocamento Y)
            tl.from('.hero-title-word', { 
                y: '100%', 
                duration: 1.2, 
                ease: 'power4.out', 
                stagger: 0.1 
            }, '-=0.5');
        }
        
        if (heroDescription) {
            // Descrição entra suavemente logo após o início do título
            tl.from(heroDescription, { y: 35, opacity: 0, duration: 1.0, ease: 'power4.out' }, '-=0.8');
        }

        // Efeito ScrollTrigger de Parallax sutil ao rolar a página
        // Otimização TCC: removido scale (força layout recalc) e removido will-change para evitar paint artifacts no WebKit/Chromium
        if (typeof ScrollTrigger !== 'undefined') {
            gsap.to(heroSection, {
                scrollTrigger: {
                    trigger: heroSection,
                    start: 'top top',
                    end: 'bottom 20%',
                    scrub: 0.5 // Reduzido de 1 para 0.5 — menos lag, mais fluido
                },
                y: 60,    // Reduzido de 80 para 60
                opacity: 0,
                ease: 'none' // ease: none é OBRIGATÓRIO para scrub fluido com Lenis
            });
        }
    }

    // Efeito de Revelação (Reveal) Individual e Estilizado por Lote (Batch) nos Cards de Jogos
    const gameCards = document.querySelectorAll('.game-card');
    if (gameCards.length > 0 && typeof ScrollTrigger !== 'undefined') {
        // Otimização TCC: define will-change antes da animação de entrada e limpa depois
        ScrollTrigger.batch(gameCards, {
            start: 'top 88%',
            onEnter: batch => {
                gsap.set(batch, { willChange: 'transform, opacity' });
                gsap.from(batch, {
                    opacity: 0,
                    y: 40,       // Reduzido de 60 para 40 — menor distância = menos repaint
                    duration: 0.7,
                    stagger: 0.12,
                    ease: 'power2.out', // power2 é mais leve que power3 na GPU
                    clearProps: 'all', // Limpa TODOS os props inline após animação
                    onComplete: () => gsap.set(batch, { willChange: 'auto' })
                });
            },
            once: true
        });

        // Adicionar micro-interações de hover nos cards
        gameCards.forEach(card => {
            // Ignorar o card de placeholder de novo jogo nas micro-interações de hover
            if (card.classList.contains('game-card--placeholder')) return;

            const img = card.querySelector('.game-image img, .game-image video');
            const btn = card.querySelector('.game-button');
            
            card.addEventListener('mouseenter', () => {
                if (img) gsap.to(img, { scale: 1.06, duration: 0.4, ease: 'power2.out' });
                gsap.to(card, { y: -8, boxShadow: 'var(--glass-shadow-hover)', duration: 0.3 });
                if (btn && !btn.disabled) {
                    gsap.to(btn, { backgroundColor: '#8b5cf6', scale: 1.02, duration: 0.2 });
                }
            });
            
            card.addEventListener('mouseleave', () => {
                if (img) gsap.to(img, { scale: 1, duration: 0.4, ease: 'power2.out' });
                gsap.to(card, { y: 0, boxShadow: 'var(--glass-shadow)', duration: 0.3 });
                if (btn && !btn.disabled) {
                    gsap.to(btn, { backgroundColor: '', scale: 1, duration: 0.2 });
                }
            });
        });
    }

    // Animação de entrada da seção "Sobre o DevPlay" ao rolar a página
    const aboutSection = document.querySelector('.about-section');
    const aboutContent = document.querySelector('.about-content');
    if (aboutSection && aboutContent && typeof ScrollTrigger !== 'undefined') {
        gsap.from(aboutContent.children, {
            scrollTrigger: {
                trigger: aboutSection,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            y: 30,
            opacity: 0,
            duration: 0.8,
            stagger: 0.2,
            ease: 'power2.out'
        });
    }

    // ==========================================
    // 2. ANIMAÇÕES DA PÁGINA DE LOGIN (LOGIN.PHP)
    // ==========================================
    const loginBox = document.querySelector('.login-box');
    if (loginBox) {
        // Entrada elegante da caixa de Login com um efeito elástico (bounce)
        gsap.from(loginBox, {
            scale: 0.92,
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'back.out(1.5)'
        });

        // Micro-interações nos inputs (efeito suave de foco)
        const inputs = loginBox.querySelectorAll('.form-group input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input, { scale: 1.01, borderColor: '#818cf8', duration: 0.2 });
            });
            input.addEventListener('blur', () => {
                gsap.to(input, { scale: 1, borderColor: '', duration: 0.2 });
            });
        });

        // Hover do botão de Login
        const loginBtn = loginBox.querySelector('.btn-login');
        if (loginBtn) {
            loginBtn.addEventListener('mouseenter', () => {
                gsap.to(loginBtn, { scale: 1.02, boxShadow: '0 8px 16px rgba(99, 102, 241, 0.4)', duration: 0.2 });
            });
            loginBtn.addEventListener('mouseleave', () => {
                gsap.to(loginBtn, { scale: 1, boxShadow: 'none', duration: 0.2 });
            });
        }

        // NOTA: A transição animada premium do switchTab foi integrada diretamente
        // de forma nativa e unificada no próprio arquivo login.php para evitar
        // conflitos de concorrência ou race-conditions com o carregamento do DOM.

    }

    // ==============================================
    // 3. ANIMAÇÕES DA PÁGINA DE CADASTRO (CADASTRO...)
    // ==============================================
    const cadastroForm = document.querySelector('.cadastro-form');
    if (cadastroForm) {
        // Entrada elegante da caixa de Cadastro
        gsap.from(cadastroForm, {
            scale: 0.92,
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'back.out(1.5)'
        });

        // Micro-interações nos inputs
        const inputs = cadastroForm.querySelectorAll('.form-group input');
        inputs.forEach(input => {
            input.addEventListener('focus', () => {
                gsap.to(input, { scale: 1.01, borderColor: 'var(--primary)', duration: 0.2 });
            });
            input.addEventListener('blur', () => {
                gsap.to(input, { scale: 1, borderColor: '', duration: 0.2 });
            });
        });

        // Hover do botão de Cadastro
        const registerBtn = cadastroForm.querySelector('.btn-cadastro');
        if (registerBtn) {
            registerBtn.addEventListener('mouseenter', () => {
                gsap.to(registerBtn, { scale: 1.02, boxShadow: '0 8px 16px rgba(99, 102, 241, 0.4)', duration: 0.2 });
            });
            registerBtn.addEventListener('mouseleave', () => {
                gsap.to(registerBtn, { scale: 1, boxShadow: 'none', duration: 0.2 });
            });
        }
    }

    // ==========================================
    // 4. ANIMAÇÕES DE ÁREAS ADMINISTRATIVAS (ADMIN/)
    // ==========================================
    const adminContainer = document.querySelector('.admin-container');
    if (adminContainer) {
        const adminHeader = adminContainer.querySelector('.admin-header');
        const formCard = adminContainer.querySelector('.form-card, .form-container');
        const tableResponsive = adminContainer.querySelector('.table-responsive');

        
        const tl = gsap.timeline({ defaults: { ease: 'power2.out', duration: 0.6 } });
        
        if (adminHeader) {
            tl.from(adminHeader, { y: -20, opacity: 0 });
        }
        if (formCard) {
            tl.from(formCard, { y: 30, opacity: 0, scale: 0.98 }, '-=0.2');
        }
        if (tableResponsive) {
            tl.from(tableResponsive, { y: 30, opacity: 0 }, '-=0.3');
            
            // Entrada gradual de cada linha da tabela (stagger)
            const rows = tableResponsive.querySelectorAll('tbody tr');
            if (rows.length > 0) {
                gsap.from(rows, {
                    opacity: 0,
                    y: 12,
                    stagger: 0.04,
                    duration: 0.5,
                    ease: 'power1.out',
                    delay: 0.2
                });
            }
        }
    }

    // ==========================================
    // 5. EFEITO MAGNETIC HOVER
    // ==========================================
    function applyMagneticEffect(selector, strength = 12) {
        const targets = document.querySelectorAll(selector);
        targets.forEach(target => {
            // Ignorar botões desabilitados ou o placeholder
            if (target.disabled || target.classList.contains('game-button--disabled') || target.classList.contains('game-card--placeholder')) return;

            target.addEventListener('mousemove', (e) => {
                const rect = target.getBoundingClientRect();
                
                // Calcula a distância do cursor em relação ao centro do elemento
                const x = e.clientX - rect.left - rect.width / 2;
                const y = e.clientY - rect.top - rect.height / 2;
                
                // Move sutilmente o elemento em direção ao cursor
                gsap.to(target, {
                    x: x * (strength / (rect.width / 2)),
                    y: y * (strength / (rect.height / 2)),
                    duration: 0.35,
                    ease: 'power2.out'
                });
            });

            target.addEventListener('mouseleave', () => {
                // Retorna suavemente à posição original com um efeito elástico
                gsap.to(target, {
                    x: 0,
                    y: 0,
                    duration: 0.6,
                    ease: 'elastic.out(1.1, 0.4)'
                });
            });
        });
    }

    // Aplicar o efeito aos botões de jogos e links de navegação
    applyMagneticEffect('.game-button', 14); // Força de deslocamento de 14px nos botões de jogos
    applyMagneticEffect('.nav-link', 8);     // Força sutil de 8px nos links de navegação

});


// ==========================================
// REMOÇÃO DE SKELETON SCREENS
// ==========================================
// Aguarda o carregamento completo de recursos (imagens, estilos) para revelar o conteúdo
window.addEventListener('load', () => {
    if (typeof gsap === 'undefined') return;

    const skeletons = document.querySelectorAll('.skeleton-overlay');
    if (skeletons.length > 0) {
        gsap.to(skeletons, {
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
            stagger: 0.1, // Remove um por um em cascata
            onComplete: () => {
                skeletons.forEach(sk => sk.remove()); // Remove do DOM após sumir
            }
        });
    }
});

