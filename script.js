document.addEventListener('DOMContentLoaded', () => {
    const cardContainer = document.querySelector(".card-container");
    const botaoBusca = document.querySelector("#botao-busca");
    const inputBusca = document.querySelector("#input-busca");
    
    let dados = [];
    
    // Função para carregar os dados iniciais do JSON
    async function carregarDados() {
        try {
            const resposta = await fetch("Data.json");
            dados = await resposta.json();
            // Não renderiza mais os cards inicialmente, apenas carrega os dados.
            // A renderização inicial será feita apenas quando o usuário começar a digitar.
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
            cardContainer.innerHTML = "<p>Erro ao carregar informações.</p>";
        }
    }
    
    // Função para renderizar os cards na tela
    function renderizarCards(dadosParaRenderizar) {
        cardContainer.innerHTML = ""; // Limpa o container antes de adicionar novos cards
        // Mostra a mensagem "Nenhum resultado encontrado" apenas se o campo de busca não estiver vazio
        // e não houver resultados correspondentes.
        if (dadosParaRenderizar.length === 0 && inputBusca.value.trim() !== "") {
            cardContainer.innerHTML = "<p>Nenhum resultado encontrado.</p>";
        }

        for (let dado of dadosParaRenderizar) {
            let article = document.createElement("article");
            article.classList.add("card");
            // CORREÇÃO: Usando as chaves corretas do JSON: 'data_criacao' e 'descricao'
            article.innerHTML = `
                <h2>${dado.nome}</h2>
                <p><strong>Ano de criação:</strong> ${dado.data_criacao}</p>
                <p>${dado.descricao}</p>
                <a href="${dado.link}" target="_blank">Saiba mais</a>
            `;
            cardContainer.appendChild(article);
        }
    }
    
    // Função para iniciar a busca e filtrar os resultados
    function iniciarBusca() {
        const termoBusca = inputBusca.value.toLowerCase().trim(); // Pega o valor do input e converte para minúsculas

        // Se o campo de busca estiver vazio, não exibe nada.
        if (termoBusca === "") {
            cardContainer.innerHTML = ""; // Limpa o container
            return; // Sai da função para não exibir nada
        } else {
            const resultadosFiltrados = dados.filter(dado => {
                const nome = dado.nome.toLowerCase();
                // CORREÇÃO: Usando a chave correta 'descricao'
                const descricao = dado.descricao.toLowerCase();
                const tags = dado.tags.join(' ').toLowerCase(); // Permite buscar por tags também
                return nome.includes(termoBusca) || descricao.includes(termoBusca) || tags.includes(termoBusca);
            });
            renderizarCards(resultadosFiltrados); // Renderiza os cards com base nos resultados filtrados.
        }
    }
    // Adiciona eventos de busca
    botaoBusca.addEventListener('click', iniciarBusca);
    inputBusca.addEventListener("input", iniciarBusca);
    
    // Chama a função para carregar os dados iniciais quando a página carregar
    carregarDados();
});
