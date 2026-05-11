// Aqui apredndi sobre  o tipo de retorno de uma função, ou seja, 
// o tipo do valor que a função irá retornar.
type CartItem = {
  id: number;
  price: number;
};
// Aqui definimos um tipo para os itens do carrinho, que tem um id e um preço.


type Address = {
  cep: string;
  default: boolean;
};
// Aqui defini um tipo para os endereços, que tem um cep e uma propriedade default


type Customer = {
  address: Address[];
};
// Aqui defini um tipo para o cliente, que tem uma propriedade address que é um array de endereços.


type ShoppingCart = {
  cartItem: CartItem[];
};
// Aqui defini um tipo para o carrinho de compras, que tem uma propriedade cartItem que é um array de itens do carrinho.


const cart: ShoppingCart = {
  cartItem: [
    { id: 1000, price: 200 },
    { id: 1070, price: 300 },
    { id: 3000, price: 500 },
  ],
};
// Aqui criei um objeto cart do tipo ShoppingCart, com alguns itens no carrinho.



const addresses: Address[] = [
  { cep: '12345-671', default: false },
  { cep: '12345-679', default: true },
  { cep: '12345-678', default: false },
];
// Aqui criei um array de endereços.


const customer: Customer = {
  address: addresses
};
//  Aqui criei um objeto customer do tipo Customer, associando o array de endereços 
// criado anteriormente à propriedade address do cliente.



export function calculateTotal(cart: ShoppingCart): number {
  const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
  console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);
  return total;
}
// Aqui defini uma função calculateTotal que recebe um ShoppingCart e retorna um número,



calculateTotal(cart);
// Aqui chamei a função calculateTotal passando o objeto cart, 
// e ela irá calcular e exibir o total do carrinho.


export function getPrincipalAddress(customer: Customer): Address | undefined {
  // .find pode retornar undefined se não achar nada, é bom tratar isso!
  return customer.address.find((addr) => addr.default);
}
// Aqui defini uma função getPrincipalAddress que recebe um Customer e retorna um Address ou undefined.


const principalAddress = getPrincipalAddress(customer);
// Aqui chamei a função getPrincipalAddress passando o objeto customer.




if (principalAddress) {
  console.log(`Endereço principal do cliente: ${principalAddress.cep}`);
} else {
  console.log("Nenhum endereço padrão encontrado.");
}
// imprimi o endereço principal do cliente, verificando se ele existe antes de acessar a propriedade cep.