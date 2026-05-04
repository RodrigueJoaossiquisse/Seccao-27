// aqui estamos declarando arrays de strings e números
let films: string[] = [`Madagascar`, `Zambezia`]; 
let numbers: Array<number> = [10, 20];

// aqui estamos usando a função map para converter cada nome de filme para letras maiúsculas
export function toUpperCaseString(arr: string[]): string[] {
    return arr.map(item => item.toUpperCase());
}

// aqui estamos usando a função para converter os nomes dos filmes para letras maiúsculas
const resultado = toUpperCaseString(films);
console.log(resultado);
// Nb exibir o ficheiro em ts