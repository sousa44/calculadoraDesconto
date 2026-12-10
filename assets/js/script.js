
// elementos DOM

const precoProduto = document.getElementById("precoProduto");
const porcentagemProduto = document.getElementById("porcentagemProduto");
const calcularDescontoBtn = document.getElementById("calcularDescontoBtn");
const precoFinalNumber = document.getElementById("precoFinalNumber");
const economizaNumber = document.getElementById("economizaNumber");
const textErro = document.querySelector(".textErro");
const limparDadosBtn = document.getElementById("limparDadosBtn");



function validarDados(preco, desconto) {

    if (preco === "" || desconto === "") {

        textErro.textContent = "Preencha os dados"

        return false
    }




    if (!Number.isFinite(Number(preco)) || !Number.isFinite(Number(desconto))) {
        textErro.textContent = "Digite valores válidos";
        return false;
    }


    if (Number(preco) <= 0) {
        textErro.textContent = "Digite um preço maior que zero";
        return false;
    }

    if (Number(desconto) < 0 || Number(desconto) > 100) {
        textErro.textContent = "O desconto deve estar entre 0 e 100%";
        return false;
    }


    textErro.textContent = "";
    return true;
}


function calcularDesconto(preco, desconto) {


    const calculoDesconto = preco * (desconto / 100);

    let precoFinal = preco - calculoDesconto;

    precoFinalNumber.textContent = precoFinal.toFixed(2);
    economizaNumber.textContent = calculoDesconto.toFixed(2);



}




calcularDescontoBtn.addEventListener('click', () => {

    const preco = precoProduto.value.trim();
    const porcentagem = porcentagemProduto.value.trim();

    if (!validarDados(preco, porcentagem)) {
        return
    }

    calcularDesconto(preco, porcentagem)





})

limparDadosBtn.addEventListener('click', () => {

    precoFinalNumber.textContent = "000,00"
    economizaNumber.textContent = "000,00"

    // limpar inputs
    precoProduto.value = ""
    porcentagemProduto.value = ""

})