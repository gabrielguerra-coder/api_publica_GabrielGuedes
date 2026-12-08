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
        .then(response => {
            if (!response.ok) {
                throw new Error("Pokémon não encontrado!");
            }
            return response.json();
        })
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
    document.querySelector("#tipo").value =
        data.types.map(tipo => tipo.type.name).join(", ");

    document.querySelector("#altura").value =
        (data.height / 10) + " metros";

    document.querySelector("#peso").value =
        (data.weight / 10) + " kg";

    document.querySelector("#poder").value =
        data.abilities
            .map(habilidade => habilidade.ability.name)
            .join(", ");

    document.querySelector("#resultado").innerHTML =
        `<img src="${data.sprites.front_default}"
        alt="${data.name}" width="150">
        <p>${data.name.toUpperCase()}</p>`;
}
btnlimparPokemon.addEventListener("click", event => {
    event.preventDefault();
    document.querySelector("#pokemonInput").value = "";
    document.querySelector("#tipo").value = "";
    document.querySelector("#altura").value = "";
    document.querySelector("#peso").value = "";
    document.querySelector("#poder").value = "";
    document.querySelector("#resultado").innerHTML = "";
});