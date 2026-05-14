// Aqui defini um tipo para o carrinho de compras, que tem uma propriedade cartItem que é um array de itens do carrinho.
const cart = {
    cartItem: [
        { id: 1000, price: 200 },
        { id: 1070, price: 300 },
        { id: 3000, price: 500 },
    ],
};
// Aqui criei um objeto cart do tipo ShoppingCart, com alguns itens no carrinho.
const addresses = [
    { cep: '12345-671', default: false },
    { cep: '12345-679', default: true },
    { cep: '12345-678', default: false },
];
// Aqui criei um array de endereços.
const customer = {
    address: addresses
};
//  Aqui criei um objeto customer do tipo Customer, associando o array de endereços 
// criado anteriormente à propriedade address do cliente.
export function calculateTotal(cart) {
    const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
    console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);
    return total;
}
// Aqui defini uma função calculateTotal que recebe um ShoppingCart e retorna um número,
calculateTotal(cart);
// Aqui chamei a função calculateTotal passando o objeto cart, 
// e ela irá calcular e exibir o total do carrinho.
export function getPrincipalAddress(customer) {
    // .find pode retornar undefined se não achar nada, é bom tratar isso!
    return customer.address.find((addr) => addr.default);
}
// Aqui defini uma função getPrincipalAddress que recebe um Customer e retorna um Address ou undefined.
const principalAddress = getPrincipalAddress(customer);
// Aqui chamei a função getPrincipalAddress passando o objeto customer.
if (principalAddress) {
    console.log(`Endereço principal do cliente: ${principalAddress.cep}`);
}
else {
    console.log("Nenhum endereço padrão encontrado.");
}
// imprimi o endereço principal do cliente, verificando se ele existe antes de acessar a propriedade cep.
//# sourceMappingURL=T_Tipo-Return.js.map