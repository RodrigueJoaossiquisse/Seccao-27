// --- Verificação de Objeto ---
const user = { nome: "Gertrudes", idade: undefined };

if ("idade" in user) {
    console.log("A propriedade 'idade' existe no objeto!");
}

// --- Verificação de Array ---
const lista = ["a", "b", "c"];
const indice = 5;

if (indice < lista.length) {
    console.log("O índice existe.");
} else {
    console.log("Índice fora dos limites.");
}

if (1 in lista) {
    console.log("O índice 1 existe no array:", lista[1]);
}