window.onload = function() {
    alert("Seja bem vindo a Vinharia Agnello");
// Pede informações do usuário
const nome = prompt("Digite o nome do vinho:");
const ano = prompt("Digite o ano do vinho:");
const tipo = prompt("Digite o tipo do vinho, Tinto, Rose ou Branco");
const quantidade = prompt("Digite a quantidade em estoque:");

// Alerta de confirmação
alert("Seu cadastro foi realizado! Veja os detalhes no console.");

// Mostra os dados no console

    console.log("===== Detalhes do Vinho =====");
    console.log("Nome:", nome);
    console.log("Ano:", ano);
    console.log("Quantidade em estoque:", quantidade);
    console.log("Tipo de vinho:",tipo);
    console.log("=============================");
};