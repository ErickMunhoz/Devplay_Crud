@echo off
setlocal
:: =====================================================================
:: GERENCIADOR GIT ETEC - MENU INTERATIVO
:: =====================================================================

:SELECIONAR_VERSAO
cls
echo =====================================================================
echo           GERENCIADOR DE PROJETO GIT - SELECAO DE VERSAO
echo =====================================================================
echo  1. DevPlay V1 (devplay_crud_usuarios - Branch: main)
echo  2. DevPlay V2 (devplaym - Branch: devplaym)
echo  3. SAIR
echo =====================================================================
set /p versao="Escolha a versao do projeto (1-3): "

if "%versao%"=="1" (
    set PASTA_PROJETO=C:\xampp\htdocs\devplay_crud_usuarios
    set PASTA_NOME=devplay_crud_usuarios
    set BRANCH=main
    goto MENU
)
if "%versao%"=="2" (
    set PASTA_PROJETO=C:\xampp\htdocs\devplaym
    set PASTA_NOME=devplaym
    set BRANCH=devplaym
    goto MENU
)
if "%versao%"=="3" exit
goto SELECIONAR_VERSAO

:MENU
cls
echo =====================================================================
echo           GERENCIADOR DE PROJETO GIT - ETEC LAB
echo =====================================================================
echo  Projeto Ativo: %PASTA_NOME% (Branch: %BRANCH%)
echo =====================================================================
echo  1. BAIXAR/ATUALIZAR (Trazer do GitHub para o PC)
echo  2. ENVIAR TUDO (Salvar do PC para o GitHub - MODO FORCADO)
echo  3. CONFIGURAR APENAS (Nome e Email)
echo  4. ALTERAR VERSAO DO PROJETO
echo  5. SAIR
echo =====================================================================
set /p opcao="Escolha uma opcao (1-5): "

:: Configurações Iniciais (Sempre executa para garantir)
git config --global user.name "ErickMunhoz"
git config --global user.email "erick@exemplo.com"
set REPO_URL=https://github.com/ErickMunhoz/Devplay_Crud.git

if "%opcao%"=="1" goto BAIXAR
if "%opcao%"=="2" goto ENVIAR
if "%opcao%"=="3" goto CONFIG
if "%opcao%"=="4" goto SELECIONAR_VERSAO
if "%opcao%"=="5" exit
goto MENU

:BAIXAR
echo.
echo [!] Iniciando Download/Atualizacao do projeto %PASTA_NOME% (%BRANCH%)...
if not exist %PASTA_PROJETO% mkdir %PASTA_PROJETO%
cd /d %PASTA_PROJETO%

if not exist .git (
    echo [!] Pasta vazia. Clonando repositorio branch %BRANCH%...
    cd ..
    git clone -b %BRANCH% %REPO_URL% %PASTA_NOME%
) else (
    echo [!] Repositorio ja existe. Puxando atualizacoes da branch %BRANCH%...
    git pull origin %BRANCH% --allow-unrelated-histories
)
echo.
echo Processo concluido!
pause
goto MENU

:ENVIAR
echo.
echo [!] Iniciando Envio (Upload) do projeto %PASTA_NOME% para a branch %BRANCH%...
cd /d %PASTA_PROJETO%

if not exist .git (
    echo [!] Inicializando Git...
    git init
    git remote add origin %REPO_URL%
    git checkout -b %BRANCH%
)

git add .
set /p msg="Digite uma mensagem para o commit (ou deixe vazio): "
if "%msg%"=="" set msg="Atualizacao automatica via script"

git commit -m "%msg%"
echo [!] Enviando arquivos (Modo Forcado para a branch %BRANCH%)...
git push -f origin %BRANCH%

echo.
echo Processo concluido!
pause
goto MENU

:CONFIG
echo.
echo [!] Configurando identidade...
git config --global user.name "ErickMunhoz"
git config --global user.email "erick@exemplo.com"
echo Nome: ErickMunhoz
echo Email: erick@exemplo.com
pause
goto MENU

