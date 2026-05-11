// nesta licao aprendi sobre o tipo de retorno void, que indica que a função não retorna nenhum valor.
type CartItem = {
  id: number;
  price: number;
};
// Aqui acima defini o tipo CartItem, que representa um item no carrinho de compras, com um id e um preço.

type ShoppingCart = {
  cartItem: CartItem[];
};
// Aqui defeni o tipo ShoppingCart, que representa um carrinho de compras.

const cart: ShoppingCart = {
  cartItem: [
    { id: 1000, price: 200 },
    { id: 1070, price: 300 },
    { id: 3000, price: 500 },
  ],
};
// Aqui criei um objeto cart do tipo ShoppingCart, que contém uma lista de itens no carrinho.

export function calculateTotal(cartData: ShoppingCart): number {
  const total = cartData.cartItem.reduce(
    (acc, item) => acc + item.price, 0
  );


  // Aqui a função calculateTotal recebe um ShoppingCart e calcula o total dos preços dos itens usando reduce.
  console.log(`Total calculado: R$ ${total}`);
  return total;
}
// aqui a função calculateTotal retorna o total calculado, que é do tipo number.

const totalFinal = calculateTotal(cart);
// Aqui chamei a função calculateTotal passando o cart e armazenei o resultado em totalFinal.
//  e a soma deu 1000 porque e a soma dos preços dos itens no carrinho: 200 + 300 + 500 = 1000.