class Carro {
    rodas = 4;
}

class Moto {
    rodas = 2;
}

export const bootstrap = (): void => {
    const meuVeiculo: any = new Carro();

    // Verificando o tipo da instância
    if (meuVeiculo instanceof Carro) {
        console.log("É um carro! Rodas:", meuVeiculo.rodas);
    } else if (meuVeiculo instanceof Moto) {
        console.log("É uma moto! Rodas:", meuVeiculo.rodas);
    } else {
        console.log("Veículo desconhecido.");
    }
};

// Aqui usando instancias nativas

const valor: unknown = new Date();

if (valor instanceof Date) {
    // Aqui, o TS sabe que 'valor' é uma instância de Date
    console.log("Ano atual:", valor.getFullYear());
}

const lista: unknown = [1, 2, 3];
if (lista instanceof Array) {
    // Aqui, o TS sabe que é um Array
    console.log("Tamanho:", lista.length);
}