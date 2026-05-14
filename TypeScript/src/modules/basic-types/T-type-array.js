// aqui estamos declarando arrays de strings e números
let films = [`Madagascar`, `Zambezia`];
let numbers = [10, 20];
// aqui estamos usando a função map para converter cada nome de filme para letras maiúsculas
export function toUpperCaseString(arr) {
    return arr.map(item => item.toUpperCase());
}
// aqui estamos usando a função para converter os nomes dos filmes para letras maiúsculas
const resultado = toUpperCaseString(films);
console.log(resultado);
// Nb exibir o ficheiro em ts
//# sourceMappingURL=T-type-array.js.map