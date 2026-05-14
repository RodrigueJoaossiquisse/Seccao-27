// a ideia desta propriedade/aula e de mostra mostrar como criar arrays  que não
//  podem ser modificados depois de criados.
let numbers = [10, 20, 30, 40, 50];
// tenho aqui este array de números, e quero criar uma cópia dele
//  mas multiplicando cada número por 2.
let numbersCopy = numbers.map((item) => item * 2);
// Agora, numbersCopy é um novo array onde cada elemento é o dobro do correspondente em numbers.
console.log(numbers);
// aqui, numbers permanece inalterado, enquanto numbersCopy contém os valores multiplicados por 2.
console.log(numbersCopy);
export {};
// exibir console integrado:    npx tsx Readonly-em-Arrays.ts
//# sourceMappingURL=Readonly-em-Arrays.js.map