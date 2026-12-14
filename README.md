# Vault

Painel com login (usuário/senha: **black** / **black**) para adicionar sites em `.zip`.
Cada `.zip` enviado recebe um código injetado que manda pra cá tudo que for
digitado e enviado em formulários/botões daquele site — mesmo que você
baixe o `.zip` modificado depois e hospede em outro servidor (desde que
esse servidor tenha acesso à internet até este aqui).

## Como rodar

1. Instale o [Node.js](https://nodejs.org) (versão 18 ou mais nova).
2. Abra o terminal nesta pasta e rode:
   ```
   npm install
   ```
3. Depois rode:
   ```
   npm start
   ```
4. Abra `http://localhost:3000` no navegador. Login/senha: `black` / `black`.

## Estrutura

- `server.js` — o servidor (Node + Express). Recebe os `.zip`, extrai,
  injeta o código espião no HTML principal, guarda os dados em `data/db.json`.
- `public/index.html` — a página do painel.
- `public/css/style.css` — o visual do painel.
- `public/js/app.js` — a lógica do painel (login, upload, lista, remover).
- `uploads/` — onde ficam guardados os `.zip` já modificados (pra poder baixar).
- `data/db.json` — "banco de dados" simples em arquivo texto, com os sites e as respostas recebidas.

## Para funcionar hospedado de verdade (fora do seu PC)

Suba esta pasta inteira (sem a pasta `node_modules`, que será recriada)
num serviço como Render, Railway ou um VPS, rode `npm install` lá e depois
`npm start`. A partir daí, qualquer `.zip` baixado daqui e hospedado em
qualquer lugar vai conseguir mandar os dados de volta pra esse servidor,
porque o código injetado chama o endereço do próprio servidor pela internet.
