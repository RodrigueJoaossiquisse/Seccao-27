const cart = {
    cartItem: [
        { id: 1000, price: 200 },
        { id: 1070, price: 300 },
        { id: 3000, price: 500 },
    ],
};
const addresses = [
    { cep: '12345-671', default: false },
    { cep: '12345-679', default: true },
    { cep: '12345-678', default: false },
];
const customer = {
    address: addresses
};
export function calculateTotal(cart) {
    const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
    console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);
    return total;
}

calculateTotal(cart);
export function getPrincipalAddress(customer) {
    return customer.address.find((addr) => addr.default);
}
const principalAddress = getPrincipalAddress(customer);
if (principalAddress) {
    console.log(`Endereço principal do cliente: ${principalAddress.cep}`);
}
else {
    console.log("Nenhum endereço padrão encontrado.");
}
