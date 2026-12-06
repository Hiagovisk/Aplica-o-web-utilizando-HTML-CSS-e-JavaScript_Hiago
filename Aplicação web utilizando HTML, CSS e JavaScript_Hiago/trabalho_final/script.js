
const lista = document.getElementById("lista-personagens");

async function carregarPersonagens() {
    try {
        const resposta = await fetch(
            "https://thesimpsonsapi.com/api/characters"
        );

        const dados = await resposta.json();

        dados.results.forEach(personagem => {
            const card = document.createElement("article");
            card.classList.add("card");

            const imagem = document.createElement("img");
            imagem.src = `https://cdn.thesimpsonsapi.com/500${personagem.portrait_path}`;
            imagem.alt = personagem.name;

            const nome = document.createElement("h3");
            nome.textContent = personagem.name;

            const profissao = document.createElement("p");

            profissao.textContent = traducoes[personagem.occupation] || personagem.occupation || "Profissão desconhecida";


            const botao = document.createElement("button");
            botao.textContent = "Ver detalhes";

            botao.addEventListener("click", () => {
                window.location.href = `paginaInfo/info.html?id=${personagem.id}`;
            });

            card.appendChild(imagem);
            card.appendChild(nome);
            card.appendChild(profissao);
            card.appendChild(botao);

            lista.appendChild(card);
        });

    } catch (erro) {
        lista.textContent = "Erro ao carregar os personagens.";
        console.error(erro);
    }
}

const traducoes = {
    "Nuclear Safety Inspector": "Inspetor de Segurança Nuclear",
    "Student": "Estudante",
    "Police Officer": "Policial",
    "Teacher": "Professor(a)",
    "Doctor": "Médico(a)",
    "Bartender": "Garçom",
    "Unemployed": "Desempregado(a)"
};


carregarPersonagens();
