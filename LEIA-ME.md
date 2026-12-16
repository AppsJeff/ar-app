# A&R App: instalação passo a passo (dá para fazer tudo pelo iPad)

Tempo estimado: 30 a 40 minutos. Faça pelo Safari do iPad.

## Arquivos deste pacote

| Arquivo | Para que serve |
|---|---|
| index.html | O app |
| config.js | **Único arquivo que você edita** (cola a configuração do Firebase) |
| dados-iniciais.json | As 24 músicas, pendências e diário do painel de teste |
| firestore.rules | Regras de segurança do banco (quem pode entrar) |
| manifest.webmanifest + ícones | Para instalar na tela inicial do celular |

---

## 1. Criar o projeto no Firebase
1. Entre em **console.firebase.google.com** com a mesma conta Google da Agenda Studio.
2. **Adicionar projeto** → nome: `A&R App` (o ID vai ficar parecido com `ar-app-xxxxx`). Pode desativar o Google Analytics.

## 2. Passar para o plano Blaze e pôr um teto de gastos
1. No projeto, toque na engrenagem → **Uso e faturamento** → **Detalhes e configurações** → **Modificar plano** → **Blaze**.
2. Escolha a **mesma conta de cobrança** que você já usa na Agenda Studio.
3. Quando ele oferecer, crie um **alerta de orçamento** de US$ 15 por mês.

## 3. Login (Authentication)
1. Menu **Authentication** → **Começar** → **E-mail/senha** → ativar → Salvar.
2. Aba **Usuários** → **Adicionar usuário**: cadastre você e o John, com uma senha provisória para cada um.
   - Depois, cada um pode trocar a senha pelo "Esqueci a senha" na tela de entrada.

## 4. Banco de dados (Firestore)
1. Menu **Firestore Database** → **Criar banco de dados** → local **southamerica-east1 (São Paulo)** → modo **produção**.
2. Aba **Regras** → apague o que estiver lá e cole o conteúdo do arquivo `firestore.rules`.
3. **Confira os e-mails** na lista. Precisam ser exatamente os cadastrados no passo 3. Deixei:
   - `jefferson.junior@mousik.com` (seu e-mail de trabalho)
   - `ojohngloria@gmail.com` (o e-mail do John que aparece como dono da planilha)
4. **Publicar**.

> Para dar acesso a mais alguém no futuro: cadastre a pessoa em Authentication **e** acrescente o e-mail dela nessa lista.

## 5. Ligar o A&R Digital (Gemini)
1. Menu **AI Logic** (às vezes aparece dentro de "Criação" ou "Build") → **Começar**.
2. Escolha **Gemini Developer API** → ativar. Como o projeto está no Blaze, ele já usa o nível pago, e o Google não usa os dados de vocês para treinar.

## 6. Pegar a configuração do app
1. Engrenagem → **Configurações do projeto** → em "Seus apps", toque no ícone **</>** (Web).
2. Apelido: `A&R App` → **Registrar app** (não precisa marcar o Hosting).
3. Ele mostra um bloco `firebaseConfig = { apiKey: ..., ... }`. **Copie esses valores.**

## 7. Publicar no GitHub Pages
1. Em **github.com** (conta AppsJeff) → **New repository** → nome: `ar-app` → **Public** → Create.
2. **Add file → Upload files** → envie todos os arquivos deste pacote. No app Arquivos, toque no .zip para descompactar e selecione os arquivos de dentro da pasta. → **Commit changes**.
3. Abra o `config.js` no GitHub → toque no lápis (editar) → troque cada `COLE_AQUI` pelo valor correspondente do passo 6 → **Commit changes**.
4. **Settings → Pages** → Source: *Deploy from a branch* → Branch: `main` / `(root)` → **Save**.
5. Em 1 ou 2 minutos o app estará em: **https://appsjeff.github.io/ar-app/**

## 8. Autorizar o endereço no Firebase
Firebase → **Authentication** → **Configurações** → **Domínios autorizados** → **Adicionar domínio** → `appsjeff.github.io`.

## 9. Primeiro acesso
1. Abra **https://appsjeff.github.io/ar-app/** e entre com seu e-mail e senha.
2. Vai aparecer **"Importar dados iniciais"**. Toque uma vez: as 24 músicas, as pendências e o diário entram no banco.
3. Toque em **Meu nome** (no topo) para escolher como você aparece no diário.

## 10. Instalar no celular do John
- **iPhone:** Safari → abrir o link → botão Compartilhar → **Adicionar à Tela de Início**.
- **Android:** Chrome → abrir o link → menu ⋮ → **Instalar app** (ou "Adicionar à tela inicial").

O app abre em tela cheia com o ícone do A&R App, como um app normal.

---

## Depois (opcional, recomendado)
- **App Check:** protege o Gemini contra uso por quem não é do app. Firebase → App Check → registrar o app Web com reCAPTCHA. Me peça que eu adapto o código quando for fazer.
- **Trocar o modelo do Gemini:** em `config.js`, linha `modelo`.
- **Novo produtor ou novo projeto:** em `config.js`, nas listas `produtores` e `projetos`.

## Se algo der errado
- **"Seu e-mail não está liberado"** → o e-mail não está na lista do passo 4 (ou está escrito diferente).
- **Tela de login não entra** → confira o passo 8 (domínio autorizado) e a senha.
- **A&R Digital não responde** → confira o passo 5 (AI Logic ativado) e se o plano Blaze está ativo.
