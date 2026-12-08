const btnpesquisarClube = document.getElementById("btnpesquisar");
const btnlimparClube = document.getElementById("btnlimpar");
const resultadoClube = document.getElementById("resultado");

btnpesquisarClube.addEventListener("click", event => {
    event.preventDefault();//impede que o navegador recarregue a página ao clicar no botão.
    const inputClube = document.getElementById("clubeInput");
    const valorClube = inputClube.value.trim();//Lê o texto e remove os espaços

    if (valorClube === ""){
        alert("Por favor, insira um Clube.");
    }

    const url = `https://api.football-data.org/v4/teams/${valorClube}`;
    fetch(url)//Dispara uma requisição ao servidor pedindo dados.
        .then(response => response.json()) //converte a resposta em objeto JS
        .then(data => {
            if (data.erro){
                alert("O Clube digitado será inválido!");
                console.error("O Clube digitado está inválido");
            }
            atribuirCampos(data)
        })

        .catch(erro => {
            console.error("Erro ao buscar o Clube");
            alert("Erro ao Buscar o Clube");
        })
});

function atribuirCampos(data) {
    document.querySelector("#sigla").value = data.sigla;
    document.querySelector("#liga").value = data.liga;
    document.querySelector("#anofundacao").value = data.anoFundacao;
    document.querySelector("#estadio").value = data.localidade;
    document.querySelector("#pais").value = data.regiao;
}
btnlimpar.addEventListener(`click`, (event) => {
    event.preventDefault();
    document.querySelector("#clubeInput").value = "";
    document.querySelector("#sigla").value = "";
    document.querySelector("#liga").value = "";
    document.querySelector("#anofundacao").value = "";
    document.querySelector("#cidade").value = "";
    document.querySelector("#estado").value = "";
    document.querySelector("#pais").value = "";
    
});