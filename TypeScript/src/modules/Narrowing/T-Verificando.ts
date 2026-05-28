// usando in

interface Usuario {
    nome: string;
    idade?: number;
}

export const bootstrap = (): void => {
    const user: Usuario = { nome: "Gemini", idade: undefined };

    // Verifica se a chave 'idade' existe, independentemente do valor
    if ("idade" in user) {
        console.log("A propriedade 'idade' existe no objeto!");
    }

    // Cuidado: 'if (user.idade)' falharia se idade fosse 0 ou undefined
    // O operador 'in' é a forma mais segura para checar a existência da CHAVE
};

// Verificando índices em Arrays

export const bootstrap = (): void => {
    const lista = ["a", "b", "c"];

    // 1. Verificando via tamanho do array
    const indice = 5;
    if (indice < lista.length) {
        console.log("O índice existe.");
    } else {
        console.log("Índice fora dos limites.");
    }

    // 2. Usando o operador 'in' (verifica se o índice existe como chave)
    if (1 in lista) {
        console.log("O índice 1 existe no array:", lista[1]);
    }
};

//

