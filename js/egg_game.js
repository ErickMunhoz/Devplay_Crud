/**
 * DevPlay - Fritar Ovo (Engine Refatorada)
 * Conversão do jogo em Portugol para JS com ASCII Art Dinâmica
 */

class EggGame {
    constructor() {
        this.resetState();
        this.initUI();
        this.updateScreen();
    }

    resetState() {
        this.state = {
            localAtual: 'Centro da Cozinha',
            mao1: null,
            mao2: null,
            // Interativos
            geladeiraAberta: false,
            armarioBaixoAberto: false,
            armarioCimaAberto: false,
            gavetaAberta: false,
            fogaoLigado: false,
            // Receita
            frigideiraNoFogao: false,
            azeiteNaFrigideira: false,
            ovoNaFrigideira: false,
            salNoOvo: false,
            ovoQuebrado: false,
            pratoNaBancada: false,
            ovoNoPrato: false,
            garfoNaBancada: false,
            // Game Over / Vitória
            gameOver: false,
            vitoria: false
        };
        this.history = [];
        
        // Define onde os itens estão inicialmente
        this.locaisItens = {
            'Ovo': 'Geladeira',
            'Frigideira': 'Armário de Baixo',
            'Azeite': 'Armário de Baixo',
            'Sal': 'Armário de Cima',
            'Prato': 'Armário de Cima',
            'Garfo': 'Gaveta'
        };
    }

    initUI() {
        this.dom = {
            ascii: document.getElementById('ascii-art'),
            log: document.getElementById('terminal-log'),
            actions: document.getElementById('actions-grid'),
            loc: document.getElementById('status-location'),
            hands: document.getElementById('status-hands')
        };
        this.logMessage("> Sistema Inicializado. Ajude a Aline a fritar um ovo!", "log-success");
        this.logMessage("> Regra #1: O que você faz afeta a cozinha. Você só tem 2 mãos.");
    }

    logMessage(msg, type = "log-info") {
        const p = document.createElement('p');
        p.className = type;
        p.textContent = msg;
        this.dom.log.appendChild(p);
        this.dom.log.scrollTop = this.dom.log.scrollHeight;
    }

    // ==========================================
    // SISTEMA ASCII
    // ==========================================
    getAsciiArt() {
        if (this.state.gameOver) return this.asciiGameOver();
        if (this.state.vitoria) return this.asciiVictory();

        let art = "";
        // Renderiza cenário baseado no local atual
        switch(this.state.localAtual) {
            case 'Zona da Geladeira':
                art = this.state.geladeiraAberta ? 
`
   _________________
  |  GELADEIRA      |
  | [${this.locaisItens['Ovo'] === 'Geladeira' ? ' OVO ' : '     '}]        |
  |                 |
  |=================|
  |                 |
  |                 |
  |_________________|
` : 
`
   _________________
  |  GELADEIRA      |
  |                 |
  |                 |
  |=================|
  |                 |
  |                 |
  |_________________|
`;
                break;
            case 'Zona do Fogão':
                const fogo = this.state.fogaoLigado ? " ~~~ FOGO ~~~" : " (desligado)";
                const panela = this.state.frigideiraNoFogao ? `[Frigideira ${this.state.ovoNaFrigideira?'(Ovo)':'(Vazia)'}]` : "          ";
                art = 
`
       ( ) ( ) ( )
    _________________
   | ${panela}  |
   |                 |
   |___FOGÃO_________|
      ${fogo}
`;
                break;
            case 'Zona da Bancada':
                const prato = this.state.pratoNaBancada ? (this.state.ovoNoPrato ? "(@)" : "(_)") : "   ";
                const garfo = this.state.garfoNaBancada ? " /" : "  ";
                art = 
`
    _______________________
   /                       /|
  /   BANCADA             / |
 /      ${prato}${garfo}            /  |
/_______________________/   |
|  [Gaveta: ${this.state.gavetaAberta?'Aberta ':'Fechada'}] |   /
|_______________________|  /
`;
                break;
            case 'Zona do Armário':
                art = `
    =============
   | ARMÁRIO CIMA| ${this.state.armarioCimaAberto?'(Aberto)':'(Fechado)'}
    =============
   
    =============
   | ARMÁRIO BAIX| ${this.state.armarioBaixoAberto?'(Aberto)':'(Fechado)'}
    =============
`;
                break;
            default:
                art = `
   Aline está no centro da cozinha.
   Para onde ela deve ir?
`;
        }

        // Renderiza as mãos
        const m1 = this.state.mao1 ? `[${this.state.mao1}]` : '[Vazia]';
        const m2 = this.state.mao2 ? `[${this.state.mao2}]` : '[Vazia]';
        
        art += `\n\n      O\n     /|\\   Mãos: ${m1} | ${m2}\n     / \\ `;
        
        return art;
    }

    asciiGameOver() {
        return `
    ===========================
           GAME OVER
    ===========================
       A janta foi arruinada!
        `;
    }

    asciiVictory() {
        return `
    ===========================
          PRATO SERVIDO!
    ===========================
       O ovo está perfeito!
           (@)
    ===========================
        `;
    }

    updateScreen() {
        this.dom.ascii.textContent = this.getAsciiArt();
        this.dom.loc.textContent = `Local: ${this.state.localAtual}`;
        const m1 = this.state.mao1 || 'Vazia';
        const m2 = this.state.mao2 || 'Vazia';
        this.dom.hands.textContent = `Mãos: ${m1} | ${m2}`;

        this.renderActions();
    }

    // ==========================================
    // AÇÕES E LÓGICA DO JOGO
    // ==========================================
    
    renderActions() {
        this.dom.actions.innerHTML = '';
        if (this.state.gameOver || this.state.vitoria) {
            this.createButton("Reiniciar Jogo", () => { this.resetState(); this.updateScreen(); });
            return;
        }

        // Navegação básica
        this.createButton("Mover", () => this.showMoveMenu(), "move-btn");
        this.createButton("Interagir", () => this.showInteractMenu());
        this.createButton("Pegar", () => this.showTakeMenu());
        this.createButton("Colocar/Usar", () => this.showUseMenu());
        this.createButton("Servir (Fim)", () => this.checkWinCondition());
    }

    createButton(text, onClick, className = "action-btn") {
        const btn = document.createElement('button');
        btn.className = className;
        btn.textContent = text;
        btn.onclick = onClick;
        this.dom.actions.appendChild(btn);
    }

    showMoveMenu() {
        this.dom.actions.innerHTML = '';
        const locais = ['Zona da Geladeira', 'Zona do Fogão', 'Zona da Bancada', 'Zona do Armário'];
        locais.forEach(loc => {
            this.createButton(loc, () => {
                this.state.localAtual = loc;
                this.logMessage(`Aline andou até: ${loc}`, "log-action");
                this.updateScreen();
            });
        });
        this.createButton("Voltar", () => this.updateScreen());
    }

    showInteractMenu() {
        this.dom.actions.innerHTML = '';
        
        if (this.state.localAtual === 'Zona da Geladeira') {
            this.createButton(this.state.geladeiraAberta ? "Fechar Geladeira" : "Abrir Geladeira", () => {
                this.state.geladeiraAberta = !this.state.geladeiraAberta;
                this.logMessage(`Geladeira ${this.state.geladeiraAberta ? 'aberta' : 'fechada'}.`);
                this.updateScreen();
            });
        } else if (this.state.localAtual === 'Zona do Armário') {
            this.createButton(this.state.armarioCimaAberto ? "Fechar Armário Cima" : "Abrir Armário Cima", () => {
                this.state.armarioCimaAberto = !this.state.armarioCimaAberto;
                this.logMessage(`Armário de cima ${this.state.armarioCimaAberto ? 'aberto' : 'fechado'}.`);
                this.updateScreen();
            });
            this.createButton(this.state.armarioBaixoAberto ? "Fechar Armário Baixo" : "Abrir Armário Baixo", () => {
                this.state.armarioBaixoAberto = !this.state.armarioBaixoAberto;
                this.logMessage(`Armário de baixo ${this.state.armarioBaixoAberto ? 'aberto' : 'fechado'}.`);
                this.updateScreen();
            });
        } else if (this.state.localAtual === 'Zona da Bancada') {
            this.createButton(this.state.gavetaAberta ? "Fechar Gaveta" : "Abrir Gaveta", () => {
                this.state.gavetaAberta = !this.state.gavetaAberta;
                this.logMessage(`Gaveta ${this.state.gavetaAberta ? 'aberta' : 'fechada'}.`);
                this.updateScreen();
            });
        } else if (this.state.localAtual === 'Zona do Fogão') {
            this.createButton(this.state.fogaoLigado ? "Desligar Fogão" : "Ligar Fogão", () => {
                this.state.fogaoLigado = !this.state.fogaoLigado;
                this.logMessage(`Fogão ${this.state.fogaoLigado ? 'ligado' : 'desligado'}.`);
                // Validar erro: Ligar fogão sem frigideira pode causar game over ou penalidade
                if (this.state.fogaoLigado && !this.state.frigideiraNoFogao) {
                    this.logMessage("PERIGO: Você ligou o fogão sem a frigideira! Gastando gás e risco de incêndio.", "log-error");
                }
                this.updateScreen();
            });
        } else {
            this.logMessage("Não há nada para interagir aqui.");
        }
        this.createButton("Voltar", () => this.updateScreen());
    }

    showTakeMenu() {
        this.dom.actions.innerHTML = '';
        
        let itensDisponiveis = [];

        // Verifica o que está disponível no local atual
        if (this.state.localAtual === 'Zona da Geladeira' && this.state.geladeiraAberta && this.locaisItens['Ovo'] === 'Geladeira') {
            itensDisponiveis.push('Ovo');
        }
        if (this.state.localAtual === 'Zona do Armário' && this.state.armarioBaixoAberto) {
            if (this.locaisItens['Frigideira'] === 'Armário de Baixo') itensDisponiveis.push('Frigideira');
            if (this.locaisItens['Azeite'] === 'Armário de Baixo') itensDisponiveis.push('Azeite');
        }
        if (this.state.localAtual === 'Zona do Armário' && this.state.armarioCimaAberto) {
            if (this.locaisItens['Prato'] === 'Armário de Cima') itensDisponiveis.push('Prato');
            if (this.locaisItens['Sal'] === 'Armário de Cima') itensDisponiveis.push('Sal');
        }
        if (this.state.localAtual === 'Zona da Bancada' && this.state.gavetaAberta && this.locaisItens['Garfo'] === 'Gaveta') {
            itensDisponiveis.push('Garfo');
        }
        if (this.state.localAtual === 'Zona do Fogão' && this.state.frigideiraNoFogao) {
            // Permite pegar a panela de volta do fogão
            itensDisponiveis.push('Frigideira (com conteúdo)');
        }

        if (itensDisponiveis.length === 0) {
            this.logMessage("Não há itens visíveis para pegar aqui. Você abriu as portas?");
        } else {
            itensDisponiveis.forEach(item => {
                this.createButton(`Pegar ${item}`, () => {
                    if (item === 'Frigideira (com conteúdo)') {
                        this.state.frigideiraNoFogao = false;
                        this.pegarItem('Frigideira');
                    } else {
                        this.pegarItem(item);
                    }
                    this.updateScreen();
                });
            });
        }
        this.createButton("Voltar", () => this.updateScreen());
    }

    pegarItem(item) {
        if (this.state.mao1 === null) {
            this.state.mao1 = item;
        } else if (this.state.mao2 === null) {
            this.state.mao2 = item;
        } else {
            this.logMessage("Suas mãos estão cheias! Você precisa soltar algo.", "log-error");
            return;
        }
        this.locaisItens[item] = 'Mao';
        this.logMessage(`Você pegou: ${item}`, "log-action");
    }

    removerDasMaos(item) {
        if (this.state.mao1 === item) this.state.mao1 = null;
        else if (this.state.mao2 === item) this.state.mao2 = null;
    }

    temNaMao(item) {
        return this.state.mao1 === item || this.state.mao2 === item;
    }

    showUseMenu() {
        this.dom.actions.innerHTML = '';
        
        const itensNaMao = [];
        if (this.state.mao1) itensNaMao.push(this.state.mao1);
        if (this.state.mao2) itensNaMao.push(this.state.mao2);

        if (itensNaMao.length === 0) {
            this.logMessage("Você não tem nada nas mãos para usar.");
        } else {
            itensNaMao.forEach(item => {
                this.createButton(`Usar/Colocar ${item}`, () => {
                    this.usarItem(item);
                    this.updateScreen();
                });
            });
        }
        this.createButton("Voltar", () => this.updateScreen());
    }

    usarItem(item) {
        // Lógica de Receita!
        if (item === 'Frigideira' && this.state.localAtual === 'Zona do Fogão') {
            this.state.frigideiraNoFogao = true;
            this.removerDasMaos('Frigideira');
            this.logMessage("Você colocou a frigideira no fogão.", "log-action");
        }
        else if (item === 'Azeite' && this.state.localAtual === 'Zona do Fogão') {
            if (this.state.frigideiraNoFogao) {
                this.state.azeiteNaFrigideira = true;
                this.logMessage("Você colocou azeite na frigideira.", "log-action");
            } else {
                this.logMessage("Você derramou azeite no fogo/fogão! Cuidado!", "log-error");
                this.state.gameOver = true;
            }
        }
        else if (item === 'Ovo' && this.state.localAtual === 'Zona do Fogão') {
            if (this.state.frigideiraNoFogao && this.state.azeiteNaFrigideira && this.state.fogaoLigado) {
                this.state.ovoNaFrigideira = true;
                this.state.ovoQuebrado = true;
                this.removerDasMaos('Ovo');
                this.logMessage("Você quebrou o ovo e ele está fritando perfeitamente!", "log-success");
            } else if (!this.state.fogaoLigado) {
                this.logMessage("Você quebrou o ovo na panela fria... Estragou a receita.", "log-error");
                this.state.gameOver = true;
            } else {
                this.logMessage("Você jogou o ovo direto no fogão ou na panela seca! Queimou tudo!", "log-error");
                this.state.gameOver = true;
            }
        }
        else if (item === 'Sal' && this.state.localAtual === 'Zona do Fogão') {
            if (this.state.ovoNaFrigideira) {
                this.state.salNoOvo = true;
                this.logMessage("Você temperou o ovo com sal.", "log-action");
            } else {
                this.logMessage("Não há nada na frigideira para salgar.");
            }
        }
        else if (item === 'Prato' && this.state.localAtual === 'Zona da Bancada') {
            this.state.pratoNaBancada = true;
            this.removerDasMaos('Prato');
            this.logMessage("Você colocou o prato na bancada.", "log-action");
        }
        else if (item === 'Garfo' && this.state.localAtual === 'Zona da Bancada') {
            this.state.garfoNaBancada = true;
            this.removerDasMaos('Garfo');
            this.logMessage("Você colocou o garfo na bancada.", "log-action");
        }
        // Servir o ovo (Transferir frigideira -> Prato)
        else if (item === 'Frigideira' && this.state.localAtual === 'Zona da Bancada') {
             if (this.state.pratoNaBancada && this.state.ovoNaFrigideira) {
                 this.state.ovoNoPrato = true;
                 this.state.ovoNaFrigideira = false;
                 this.logMessage("Você escorregou o ovo frito para o prato! Parece delicioso.", "log-success");
             } else if (!this.state.pratoNaBancada) {
                 this.logMessage("Não há prato na bancada para colocar o ovo!", "log-error");
             } else {
                 this.logMessage("A frigideira está vazia.");
             }
        }
        else {
            this.logMessage(`Não faz sentido usar ${item} aqui agora.`, "log-error");
        }
    }

    checkWinCondition() {
        // Se o ovo foi frito, colocado no prato com garfo, é vitória.
        // Como simplificação da "ação de servir":
        if (this.state.localAtual === 'Zona da Bancada') {
            if (this.state.ovoNaFrigideira && this.state.salNoOvo && this.state.fogaoLigado) {
                // O jogador não desligou o fogão antes de servir!
                this.logMessage("Você esqueceu o fogão ligado! A casa pegou fogo!", "log-error");
                this.state.gameOver = true;
            } else if (this.state.ovoNaFrigideira && this.state.pratoNaBancada && this.state.salNoOvo) {
                this.state.vitoria = true;
                this.logMessage("VITÓRIA! A Aline comeu um ovo perfeito!", "log-success");
            } else {
                this.logMessage("A refeição não está pronta ou falta colocar coisas na bancada.", "log-error");
                this.state.gameOver = true;
            }
        } else {
            this.logMessage("Você precisa servir a comida na bancada!", "log-error");
        }
        this.updateScreen();
    }
}

// Inicializa o jogo quando o DOM carregar
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('ascii-art')) {
        window.devPlayEggGame = new EggGame();
    }
});
