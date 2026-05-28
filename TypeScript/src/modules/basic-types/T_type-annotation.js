// Aqui defini o tipo do carrinho de compras, que tem um array de itens do tipo CartItem
const cart = {
    cartItem: [
        { id: 1000, price: 200 },
        { id: 1070, price: 300 },
        { id: 3000, price: 500 },
    ],
};
// aqui defini o carrinho de compras com alguns itens, cada um com um id e um preço
const addresses = [
    { cep: '12345-671', default: false },
    { cep: '12345-679', default: true },
    { cep: '12345-678', default: false },
];
// aqui defini um array de endereços, onde um deles é o endereço padrão (default: true)
const customer = {
    address: addresses
};
// aqui defini o cliente, associando o array de endereços ao campo address do tipo Customer
let calculateTotal;
calculateTotal = function (cart) {
    const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
    console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);
    return total;
};
// aqui defini a função calculateTotal, que recebe um ShoppingCart e retorna um número (o total do carrinho).
let getPrincipalAddress;
getPrincipalAddress = function (customer) {
    return customer.address.find((addr) => addr.default);
};
// aqui defini o variavel getPrincipalAddress, que é uma função que recebe um Customer
//  e retorna um Address ou undefined, dependendo se encontrar um endereço padrão ou não.
calculateTotal(cart);
const principalAddress = getPrincipalAddress(customer);
if (principalAddress) {
    console.log(`Endereço principal do cliente: ${principalAddress.cep}`);
}
else {
    console.log("Nenhum endereço padrão encontrado.");
}
// aqui temos algumas condicoes para testar as funções calculateTotal e
//  getPrincipalAddress, imprimindo o total do carrinho e o endereço principal do cliente, se encontrado.
export { calculateTotal, getPrincipalAddress };
// e por fim exportamos as funções para que possam ser usadas em outros módulos, como o script1.ts.
//# sourceMappingURL=T-type-annotation.js.map

