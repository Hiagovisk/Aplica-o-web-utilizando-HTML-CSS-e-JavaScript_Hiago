
const detalhes = document.getElementById("detalhes-personagem");

// Pega o ID do personagem pela URL
const parametros = new URLSearchParams(window.location.search);
const id = parametros.get("id");




function traduzirTexto(texto) {
    if (!texto) return "Não informado";

    const traducoes = {
        "Male": "Masculino",
        "Female": "Feminino",
        "Alive": "Vivo",
        "Deceased": "Falecido",
        "Unknown": "Desconhecido",
        "Nuclear Safety Inspector": "Inspetor de Segurança Nuclear",
        "Student": "Estudante",
        "Police Officer": "Policial",
        "Teacher": "Professor(a)",
        "Doctor": "Médico(a)",
        "Bartender": "Garçom",
        "Unemployed": "Desempregado(a)"
    };

    return traducoes[texto] || texto;
}



async function carregarDetalhes() {
    try {
        const resposta = await fetch(
            `https://thesimpsonsapi.com/api/characters/${id}`
        );

        if (!resposta.ok) {
            throw new Error("Personagem não encontrado");
        }

        const personagem = await resposta.json();
        console.log(personagem);
        console.log("ID recebido:", id);

        detalhes.innerHTML = "";

        const card = document.createElement("div");
        card.classList.add("detalhes");

        const imagem = document.createElement("img");
        imagem.src = `https://cdn.thesimpsonsapi.com/500${personagem.portrait_path}`;
        imagem.alt = personagem.name;

        const nome = document.createElement("h2");
        nome.textContent = personagem.name;

        const ocupacao = document.createElement("p");
        ocupacao.textContent = "Profissão: " + traduzirTexto(personagem.occupation);

        const status = document.createElement("p");
        status.textContent = "Status: " + traduzirTexto(personagem.status);

        const genero = document.createElement("p");
        genero.textContent = "Gênero: " + traduzirTexto(personagem.gender);

        const historia = document.createElement("p");
        historia.textContent = "História: " + traduzirTexto(personagem.description);


        card.appendChild(imagem);
        card.appendChild(nome);
        card.appendChild(ocupacao);
        card.appendChild(status);
        card.appendChild(genero);
        card.appendChild(historia);

        detalhes.appendChild(card);

    } catch (erro) {
        detalhes.textContent = "Não foi possível carregar os detalhes do personagem.";
        console.error(erro);
    }
}

if (id) {
    carregarDetalhes();
} else {
    detalhes.textContent = "Nenhum personagem foi selecionado.";
}
