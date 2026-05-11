const cart = {
    cartItem: [
        { id: 1000, price: 200 },
        { id: 1070, price: 300 },
        { id: 3000, price: 500 },
    ],
};
export function calculateTotal(cartData) {
    const total = cartData.cartItem.reduce((acc, item) => acc + item.price, 0);
    console.log(`Total calculado: R$ ${total}`);
    return total;
}
const totalFinal = calculateTotal(cart);
