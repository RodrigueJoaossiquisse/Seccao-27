// Aqui defini os tipos para os itens do carrinho, o carrinho em si, os endereços e o cliente,
const cart = {
    cartItem: [{ id: 1, price: 200 }, { id: 2, price: 300 }]
};
const customer = {
    address: [{ cep: '12345-000', default: true }]
};
// Aqui defini um carrinho de compras com dois itens e um cliente com um endereço padrão
function processTotal(cart, callback) {
    const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
    callback(total);
}
// Aqui defini a função processTotal, que recebe um carrinho de compras e um callback. 
// Ela calcula o total dos itens no carrinho e chama o callback com o resultado.
processTotal(cart, (res) => {
    console.log(`O callback recebeu o total: R$ ${res.toFixed(2)}`);
});
// Aqui defini o uso do callback, passando a função que recebe o total e imprime no console.
function findAddressAsync(cust, callback) {
    const result = cust.address.find(a => a.default);
    callback(result);
}
// aqui defini a função findAddressAsync, que recebe um cliente e um callback. Ela procura o endereço padrão do cliente e chama
//  o callback com o resultado (que pode ser um endereço ou undefined).
findAddressAsync(customer, (address) => {
    if (address) {
        console.log(`Callback confirmou o CEP: ${address.cep}`);
    }
    else {
        console.log("Callback: CEP não encontrado.");
    }
});
// aqui defini o uso do callback para encontrar o endereço, passando uma função que verifica se o 
// endereço foi encontrado e imprime o resultado no console.
export { processTotal, findAddressAsync };
// por fim exportei as funções para que possam ser usadas em outros módulos, como o script1.ts.
//# sourceMappingURL=T-Type-Callbacks.js.map