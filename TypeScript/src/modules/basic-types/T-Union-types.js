// Nesta licao apredndi sobre Union Types, que permitem que uma variável possa ser de mais de um tipo.
//  No exemplo abaixo, a função `totalize` aceita um array de valores que podem ser tanto números quanto
//  strings. A função converte todas as strings para números usando `parseFloat` e depois soma todos os 
// valores para obter o total da fatura.
let shoppingCart = [200, 75, 12, `33.90`, `44`];
export function totalize(values) {
    return values
        .map(v => typeof v === 'number' ? v : parseFloat(v)) // Converte tudo para número
        .reduce((acc, cur) => acc + cur, 0); // Soma todos os números
}
const total = totalize(shoppingCart);
console.log("--- Carrinho de Compras ---");
console.log(`Itens: ${shoppingCart}`);
console.log(`Total da Fatura: ${total} MT`);
//# sourceMappingURL=T-Union-types.js.map