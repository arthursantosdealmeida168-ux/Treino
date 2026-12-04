// ATIVIDADE 3 — Buscar jogo por ID
// Escreva aqui o código. Elementos da página: campo-id, btn-buscar, mensagem, resultado
const campoId = document.getElementById("campo-id");
const botao = document.getElementById("btn-buscar");
const mensagem = document.getElementById("mensagem");
const resultado = document.getElementById("resultado");

function monstrarMensagem(texto, tipo) {
    mensagem.textContent = texto;
    mensagem.className = "mensagem" + tipo;
}

botao.addEventListener("click", async function() {
    resultado.innerHTML = "";
    monstrarMensagem("", "info");

    if (campoId.value === "") {
        monstrarMensagem("Digite um ID", "erro");
        return;
    }
    try {
        const resposta = await fetch(API_URL + "/jogos/" + campoId.value);

        if (resposta.status === 404) {
            monstrarMensagem("Jogo não encontrado", "erro");
            return;
        }
        const jogo = await resposta.json();

        resultado.innerHTML = `
           <h2>${jogo.titulo}</h2>
           <p>Gênero: ${jogo.genero} || "-"</p>
           <P>Preço: R$ ${jogo.preco}</P>
           <p>Plataforma (id): ${jogo.plataforma_id}</p>
        `;
    } catch (erro) {
        monstrarMensagem("Ela está desligada", "erro")
    }
});