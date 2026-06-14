let nome = prompt("Digite seu nome:");
let idade = Number(prompt("Digite sua idade:"));
let cidade = prompt("Digite sua cidade:");
let email = prompt("Digite seu email:");
let senha = prompt("Digite sua senha:");

let idadeValida = false;
let senhaValida = false;
let cidadeValida = false;

if (idade >= 18) {
    console.log("Cadastro permitido");
    idadeValida = true;
} else {
    console.log("Cadastro não permitido");
}

if (senha.length >= 6) {
    console.log("Senha válida");
    senhaValida = true;
} else {
    console.log("Erro: a senha deve possuir no mínimo 6 caracteres");
}

if (
    cidade.toLowerCase() === "recife" ||
    cidade.toLowerCase() === "olinda" ||
    cidade.toLowerCase() === "jaboatão" ||
    cidade.toLowerCase() === "jaboatao"
) {
    console.log("Cidade atendida");
    cidadeValida = true;
} else {
    console.log("Serviço indisponível para sua região");
}

let plano = Number(
    prompt(
        "Escolha um plano:\n1 - Básico\n2 - Profissional\n3 - Premium"
    )
);

let nomePlano = "";
let valorPlano = 0;

if (plano === 1) {
    nomePlano = "Básico";
    valorPlano = 29.90;
} else if (plano === 2) {
    nomePlano = "Profissional";
    valorPlano = 59.90;
} else if (plano === 3) {
    nomePlano = "Premium";
    valorPlano = 99.90;
} else {
    nomePlano = "Plano inválido";
}

console.log("Plano escolhido: " + nomePlano);
console.log("Valor mensal: R$ " + valorPlano);

function mostrarResumo() {
    console.log("-RESUMO DO USUÁRIO-");
    console.log("Nome: " + nome);
    console.log("Cidade: " + cidade);
    console.log("Plano: " + nomePlano);
}

mostrarResumo();

let especialidades = [
    "Ônibus",
    "Metrô",
    "Bicicleta Compartilhada",
    "Aplicativo de Transporte",
    "Integração Urbana"
];

console.log(" -ESPECIALIDADES- ");

for (let i = 0; i < especialidades.length; i++) {
    console.log(especialidades[i]);
}

if (idadeValida && cidadeValida && senhaValida) {
    console.log("Cadastro realizado com sucesso");
} else {
    console.log("Cadastro inválido");
}