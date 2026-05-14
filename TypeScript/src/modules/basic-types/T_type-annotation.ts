// Nesta licao aprendi sobre o Type Annotation que é a forma de definir o tipo de uma variável, 
// função ou parâmetro. Ele é usado para garantir que os dados sejam do tipo esperado, ajudando
//  a evitar erros em tempo de execução e melhorando a legibilidade do código.
type CartItem = {
  id: number;
  price: number;
};
// aqui defini o tipo do carrinho de compras, que é um array de CartItem


type Address = {
  cep: string;
  default: boolean;
};
// aqui defeni mos o tipo do endereço, que tem um cep e um booleano para indicar se é o endereço padrão


type Customer = {
  address: Address[];
};
// aqui definimos o tipo do cliente, que tem um array de endereços


type ShoppingCart = {
  cartItem: CartItem[];
};

// Aqui defini o tipo do carrinho de compras, que tem um array de itens do tipo CartItem


const cart: ShoppingCart = {
  cartItem: [
    { id: 1000, price: 200 },
    { id: 1070, price: 300 },
    { id: 3000, price: 500 },
  ],
};
// aqui defini o carrinho de compras com alguns itens, cada um com um id e um preço


const addresses: Address[] = [
  { cep: '12345-671', default: false },
  { cep: '12345-679', default: true },
  { cep: '12345-678', default: false },
];
// aqui defini um array de endereços, onde um deles é o endereço padrão (default: true)


const customer: Customer = {
  address: addresses
};

// aqui defini o cliente, associando o array de endereços ao campo address do tipo Customer


let calculateTotal: (sc: ShoppingCart) => number;

calculateTotal = function (cart: ShoppingCart): number {
  const total = cart.cartItem.reduce((acc, item) => acc + item.price, 0);
  console.log(`Total do carrinho: R$ ${total.toFixed(2)}`);
  return total;
};
// aqui defini a função calculateTotal, que recebe um ShoppingCart e retorna um número (o total do carrinho).



let getPrincipalAddress: (c: Customer) => Address | undefined;

getPrincipalAddress = function (customer: Customer): Address | undefined {
  return customer.address.find((addr) => addr.default);
};
// aqui defini o variavel getPrincipalAddress, que é uma função que recebe um Customer
//  e retorna um Address ou undefined, dependendo se encontrar um endereço padrão ou não.


calculateTotal(cart);

const principalAddress = getPrincipalAddress(customer);

if (principalAddress) {
  console.log(`Endereço principal do cliente: ${principalAddress.cep}`);
} else {
  console.log("Nenhum endereço padrão encontrado.");
}
// aqui temos algumas condicoes para testar as funções calculateTotal e
//  getPrincipalAddress, imprimindo o total do carrinho e o endereço principal do cliente, se encontrado.

export { calculateTotal, getPrincipalAddress };
// e por fim exportamos as funções para que possam ser usadas em outros módulos, como o script1.ts.