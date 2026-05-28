// Tipo Produto para o exemplo 
/**
 * @typedef {Object} Produto
 * @property {number} id
 * @property {string} nome
 * @property {number} [preco]
 */

// 1. Type Guard (Personalizado): Verifica se o objeto é um Produto 
function eProduto(obj) {
    return obj !== null && typeof obj === 'object' && 'id' in obj;
}

export const processarDados = (input) => {
    
    // 2. Narrowing por Type Guard (typeof)
    if (typeof input === 'string') {
        // Aqui o TS já sabe que 'input' é string
        console.log("Texto:", input.toUpperCase());
    } 
    
    // 3. Narrowing por verificação de igualdade
    else if (typeof input === 'number') {
        // Aqui o TS sabe que 'input' é number
        console.log("ID numérico:", input.toFixed(2));
    }
    
    // 288 Narrowing usando o Type Guard que criamos acima
    else if (eProduto(input)) {
        // Aqui o TS sabe que 'input' é do tipo Produto
        console.log("Produto detectado:", input.nome);
        
        // Exemplo de Optional Chaining com Narrowing
        if (input.preco) {
            console.log("Preço disponível:", input.preco);
        }
    }
    
    // 5. Narrowing de verificação contra Falsy/Null
    else {
        // Aqui o TS infere que é null (o que sobrou)
        console.log("Input inválido ou null");
    }
};

// Testes
processarDados("computador");    // Executa o primeiro bloco
processarDados(10.5);            // Executa o segundo bloco
processarDados({id: 1, nome: "Teclado"}); // Executa o terceiro bloco