# Atividade 1 — Caça ao fetch

**Nome:** Arthur santos de almeida

Abra os arquivos `frontend/js/listar_jogos.js`, `frontend/js/cadastrar_jogo.js` e `frontend/js/plataformas.js`, que já funcionam, e responda abaixo (escreva depois de cada seta).

1. Em qual arquivo e função o jogo é **excluído**? Qual é o `method`?
No arquivo listar_jogos.js e a função é **async function**. O `method` usado é o "DELETE".



2. Em qual arquivo está o `fetch` que busca a lista de jogos do catálogo? Qual é a rota?
O arquivo é o listar_jogos.js e a rota ```const resposta = await fetch(API_URL + "/jogos/");```



3. No `cadastrar_jogo.js`, qual linha decide se o fetch será POST ou PUT?
Na linha 101 uso da id para edição é PUT e cadastrar sem a id é POST.



4. Qual trecho envia os dados do formulário para a API? Quais são os três itens obrigatórios?
Method, Headers e Body,



5. Onde está definido o endereço base da API (`127.0.0.1:8000`)?
No arquivo config.js.



6. O que aparece na tela quando a API está desligada? Em qual trecho isso é decidido?
Aparece uma mesangem dizendo "Não consegui falar com a API. Ela está ligada?". O trecho usado é o const API_URL.



7. No `plataformas.js`, qual é a diferença entre o `fetch` que lista e o que cadastra?
Listar a plataformas e enviar uma nova (plataforma) para a API.
