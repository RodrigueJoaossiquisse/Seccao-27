let films = [`Madagascar`, `Zambezia`];
let numbers = [10, 20];
export function toUpperCaseString(arr) {
    return arr.map(item => item.toUpperCase());
}
const resultado = toUpperCaseString(films);
console.log(resultado);
