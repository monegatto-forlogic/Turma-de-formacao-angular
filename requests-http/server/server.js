// Backend fake do módulo "Requisições HTTP".
//
// Substitui os dois servidores do curso original (json-server via CLI na porta
// 8000 + um Express com connect-multiparty para upload/download) por um único
// script que usa o json-server 0.17 como módulo.
//
// Uso:
//   npm run api          → sobe a API em http://localhost:3000
//   npm run api:reset    → descarta as alterações e recomeça a partir do seed
//
// O Angular acessa tudo via /api/... (proxy.conf.json remove o prefixo /api).

const fs = require('node:fs');
const path = require('node:path');
const jsonServer = require('json-server');

const PORTA = Number(process.env.PORT) || 3000;
const ARQUIVO_SEED = path.join(__dirname, 'db.seed.json');
const ARQUIVO_DB = path.join(__dirname, 'db.json');

// Atraso artificial (ms) a cada pedaço lido no upload, para que a barra de
// progresso avance de forma visível mesmo em localhost.
const ATRASO_UPLOAD_POR_PEDACO_MS = 10;

// --- Seed -------------------------------------------------------------------
// db.seed.json é versionado no git; db.json é a cópia de trabalho (ignorada
// pelo git), alterada pelos POST/PUT/DELETE dos exercícios.
const resetar = process.argv.includes('--reset');
if (resetar || !fs.existsSync(ARQUIVO_DB)) {
  fs.copyFileSync(ARQUIVO_SEED, ARQUIVO_DB);
  console.log(`Banco ${resetar ? 'resetado' : 'criado'} a partir de ${path.basename(ARQUIVO_SEED)}`);
}

const server = jsonServer.create();
const router = jsonServer.router(ARQUIVO_DB);
// defaults(): logger, CORS, compressão, no-cache e arquivos estáticos.
// Não inclui body parser — por isso a rota /upload recebe o stream cru.
const middlewares = jsonServer.defaults();

server.use(middlewares);

// --- Rotas customizadas (registradas ANTES do router do json-server) ---------

// POST /upload — consome o corpo (multipart/form-data) sem interpretá-lo e
// devolve só quantos bytes chegaram. Nada é gravado em disco.
server.post('/upload', (req, res) => {
  let recebidos = 0;

  req.on('data', (pedaco) => {
    recebidos += pedaco.length;
    // Lê devagar de propósito: pausar o stream faz o TCP segurar o envio no
    // navegador, e o evento de progresso do upload avança aos poucos.
    req.pause();
    setTimeout(() => req.resume(), ATRASO_UPLOAD_POR_PEDACO_MS);
  });

  req.on('end', () => {
    console.log(`Upload recebido: ${recebidos} bytes`);
    res.json({ recebidos });
  });

  req.on('error', (erro) => {
    console.error('Erro no upload:', erro);
    if (!res.headersSent) {
      res.status(500).json({ erro: 'Falha ao receber o upload' });
    }
  });
});

// GET /download/relatorio.csv — gerado na hora a partir dos cursos do banco.
server.get('/download/relatorio.csv', (req, res) => {
  const cursos = router.db.get('cursos').value();
  const linhas = [
    'id;nome',
    ...cursos.map((curso) => `${curso.id};"${String(curso.nome).replace(/"/g, '""')}"`),
  ];

  res.set({
    'Content-Type': 'text/csv; charset=utf-8',
    'Content-Disposition': 'attachment; filename="relatorio.csv"',
  });
  // BOM (﻿) para o Excel reconhecer o UTF-8 (acentos).
  res.send('﻿' + linhas.join('\r\n'));
});

// GET /download/relatorio.txt — relatório simples em texto puro.
server.get('/download/relatorio.txt', (req, res) => {
  const cursos = router.db.get('cursos').value();
  const alunos = router.db.get('alunos').value();
  const conteudo = [
    'Relatório — Requisições HTTP (Angular 20)',
    `Gerado em: ${new Date().toLocaleString('pt-BR')}`,
    '',
    `Total de cursos: ${cursos.length}`,
    ...cursos.map((curso) => `  - ${curso.nome}`),
    '',
    `Total de alunos: ${alunos.length}`,
    ...alunos.map((aluno) => `  - ${aluno.nome} <${aluno.email}>`),
    '',
  ].join('\r\n');

  res.set({
    'Content-Type': 'text/plain; charset=utf-8',
    'Content-Disposition': 'attachment; filename="relatorio.txt"',
  });
  res.send(conteudo);
});

// --- API REST gerada pelo json-server (/cursos, /alunos...) ------------------
server.use(router);

server.listen(PORTA, () => {
  console.log(`Backend fake rodando em http://localhost:${PORTA}`);
  console.log('Recursos: /cursos, /alunos | Extras: POST /upload, GET /download/relatorio.csv|txt');
});
