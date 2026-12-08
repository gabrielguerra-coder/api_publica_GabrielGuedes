const btnpesquisarPokemon = document.getElementById("btnpesquisar");
const btnlimparPokemon = document.getElementById("btnlimpar");
const resultadoPokemon = document.getElementById("resultado");

btnpesquisarPokemon.addEventListener("click", event => {
    event.preventDefault();//impede que o navegador recarregue a página ao clicar no botão.
    const inputPokemon = document.getElementById("pokemonInput");
    const valorPokemon = inputPokemon.value.trim().toLowerCase();//Lê o texto e remove os espaços

    if (valorPokemon === ""){
        alert("Por favor, insira um Pokemon.");
        return;
    }

    const url = `https://pokeapi.co/api/v2/pokemon/${valorPokemon}`;
    fetch(url)//Dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json()) //converte a resposta em objeto JS
        .then(data => {
            if (data.erro){
                alert("O Pokemon digitado será inválido!");
                console.error("O Pokemon digitado está inválido");
            }
            atribuirCampos(data)
        })

        .catch(erro => {
            console.error("Erro ao buscar o Pokemon");
            alert("Erro ao Buscar o Pokemon");
        })
});

function atribuirCampos(data) {
    document.querySelector("#sigla").value = data.tla || "";

    document.querySelector("#liga").value =
        data.runningCompetitions?.[0]?.name || "";

    document.querySelector("#anofundacao").value = data.founded || "";

    document.querySelector("#estadio").value = data.venue || "";

    document.querySelector("#pais").value = data.area?.name || "";
}
btnlimparClube.addEventListener(`click`, (event) => {
    event.preventDefault();
    document.querySelector("#clubeInput").value = "";
    document.querySelector("#sigla").value = "";
    document.querySelector("#liga").value = "";
    document.querySelector("#anofundacao").value = "";
    document.querySelector("#estadio").value = "";
    document.querySelector("#pais").value = "";
    
});