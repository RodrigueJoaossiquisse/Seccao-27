let shoppingCart = [200, 75, 12, `33.90`, `44`];
export function totalize(values) {
    return values
        .map(v => typeof v === 'number' ? v : parseFloat(v)) 
        .reduce((acc, cur) => acc + cur, 0); 
}
const total = totalize(shoppingCart);
console.log("--- Carrinho de Compras ---");
console.log(`Itens: ${shoppingCart}`);
console.log(`Total da Fatura: ${total} MT`); 
