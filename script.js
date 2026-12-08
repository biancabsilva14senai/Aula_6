const btnpesquisarCEP = document.getElementById("btnpesquisar");
const btnlimpar = document.getElementById("btnlimpar");
const resultadoCEP = document.getElementById("resultadoCEP"); 

btnpesquisarCEP.addEventListener("click", event => {
    event.preventDefault();
    const inputCEP = document.getElementById("cepInput");
    const valorCEP = inputCEP.value.trim();

    if(valorCEP === ""){
        alert("Por favor, insira um CEP válido.");
    }

    const url = `https://viacep.com.br/ws/${valorCEP}/json/`;
    fetch(url) 
        .then(Response => Response.json());
        .then(data => {
            if(data.erro){
                alert("O CEP digitado está inválido");
                console.error("O CEP digitado está inválido");
            }
        })
});
