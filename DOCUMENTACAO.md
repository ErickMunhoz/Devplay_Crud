# DevPlay - Documentação de Melhorias (TCC)

Este documento descreve as principais melhorias implementadas no projeto DevPlay, detalhando as justificativas, desafios e aprendizados obtidos durante o processo de modernização e segurança.

## 1. Melhorias de UI/UX e Frontend (Modernização)

### Glassmorphism e UI Design
**Justificativa:** O design original precisava de um aspecto mais moderno e premium para aumentar o engajamento dos usuários. A adoção do Glassmorphism (fundos translúcidos com desfoque) traz uma estética contemporânea.
**Desafios e Soluções:** Integrar variáveis CSS para suportar temas claro e escuro sem duplicar código. A solução foi centralizar as propriedades (`--glass-bg`, `--glass-border`, etc.) no `:root` e sobrescrevê-las dinamicamente.

### Animações Premium com GSAP
**Justificativa:** Transições bruscas prejudicam a experiência do usuário. O GSAP foi introduzido para criar micro-animações magnéticas em botões, entrada sequencial (stagger) dos cards e efeitos de ScrollTrigger responsivos.
**Desafios e Soluções:** Conflito entre transições CSS nativas e as interpolações do GSAP, causando lentidão ou visibilidade incorreta (como no logo). Solucionado adicionando a classe global `html.gsap-active` que desativa o `transition` CSS nos elementos específicos.

### Skeleton Screens
**Justificativa:** Evitar que o usuário veja a página vazia ou quebrando enquanto as imagens dos jogos são carregadas. Melhora drasticamente a métrica de "Perceived Performance".
**Desafios e Soluções:** O PHP carrega o HTML de forma síncrona, mas as imagens não. A solução foi criar uma camada sobre o card (`.skeleton-overlay`) no HTML, que é removida suavemente pelo GSAP apenas quando o evento `window.onload` dispara.

### Integração Lenis Smooth Scroll & Otimizações de FPS no Scroll
**Justificativa:** A rolagem padrão do navegador pode parecer truncada ou inconsistente. A integração do Lenis Smooth Scroll em conjunto com o GSAP ScrollTrigger proporciona uma experiência de navegação ultrafluida (60 FPS).
**Desafios e Soluções:** 
1. *Cálculo de Desfoque e Cliques no Scroll*: Os cards com Glassmorphism (`backdrop-filter`) exigem que a GPU processe shaders complexos a cada pixel movimentado. Solucionado adicionando uma classe `.is-scrolling` que desativa o `backdrop-filter` e desabilita temporariamente os `pointer-events` (evitando disparar as micro-animações de hover durante o movimento). Para eliminar qualquer atraso perceptível nos cliques e hovers após a parada, a classe é ativada apenas em velocidades altas (acima de `1.2`) e desativada instantaneamente no momento em que o scroll desacelera ou com um tempo limite (*fallback*) de segurança de apenas `50ms`.
2. *Glows com Filtro de Blur*: Os glows decorativos de fundo usavam `filter: blur(120px)` em grandes dimensões, sobrecarregando a rasterização do navegador. Solucionado substituindo os filtros CSS por gradientes radiais nativos (`radial-gradient`), que são desenhados em uma única etapa, e aplicando aceleração 3D por hardware (`transform: translate3d(0,0,0)`).

## 2. Melhorias de Segurança e Backend

### Proteção Global de Rotas e Refatoração de Login
**Justificativa:** O sistema administrativo possuía logins "hardcoded" e algumas rotas de processamento não exigiam autenticação, permitindo acesso indevido.
**Desafios e Soluções:** Criação de um script central `admin_auth.php` incluído em todas as páginas da pasta `/admin`. O login foi refatorado para consultar a tabela `administradores` no banco de dados usando `password_hash` e `password_verify`.

### Prevenção contra CSRF (Cross-Site Request Forgery)
**Justificativa:** A exclusão de itens era feita via método `GET` (ex: `?acao=deletar&id=1`), tornando o administrador vulnerável a links maliciosos forjados.
**Desafios e Soluções:** Refatoração do `listar.php` para utilizar formulários com o método `POST`. Foi implementada a geração de um Token CSRF aleatório na sessão do administrador, que é rigorosamente validado no `processar.php`.

## 3. Antes e Depois (Evidências)

*(Adicione aqui suas capturas de tela ou vídeos para o TCC)*

- **Figura 1:** Interface original vs. Interface Glassmorphism.
- **Figura 2:** Vídeo demonstrando o Magnetic Hover e a saída do Skeleton Screen.
- **Figura 3:** Fluxograma de autenticação demonstrando o bloqueio de rotas não autorizadas e validação CSRF.

## 4. Aprendizados

- **Design System e Manutenibilidade:** Como a arquitetura de variáveis CSS facilita a manutenção de projetos grandes e temas dinâmicos.
- **Segurança Prática (OWASP):** O impacto real de falhas clássicas como CSRF e a importância de validar todas as requisições que alteram dados (usando sempre POST e Tokens Criptográficos).
- **Integração Front e Back:** Como combinar a renderização veloz de HTML via PHP com o poder do JavaScript (GSAP) para refinar a apresentação da interface no cliente.
