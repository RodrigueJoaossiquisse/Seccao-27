let films: string[] = [`Madagascar`, `Zambezia` text];
let numbers: Array<number> = [10, 20];

// Corrigindo a função:
export function toUpperCaseString(arr: string[]): string[] {
    return arr.map(item => item.toUpperCase());
}

// Exemplo de uso:
const resultado = toUpperCaseString(films);
console.log(resultado); // ["MADAGASCAR", "ZAMBEZIA"]