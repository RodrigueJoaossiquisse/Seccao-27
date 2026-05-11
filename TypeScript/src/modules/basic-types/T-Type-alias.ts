//  nesta secao  vi como criar um tipo personalizado usando type alias,

// O type alias é uma maneira de criar um nome para um tipo específico,
//  O que pode tornar o código mais legível e fácil de entender. 

type Programmer = {
        name: string;
        age: number;
        skills?: string[]
        contact: {
            email: string;
            phone: number;
        }

}
// Aqui temos estes campos nao definidos como o nome e a idade e outros.

export function showProgrammer(programmer: Programmer) {
  console.log(programmer);
}
showProgrammer({
        name: `Dulce Maria`,
        age: 19,
        skills: [`php`],
        contact: {email: `dulce@example.com`, phone: 123456789}})
        // Aqui temos estes campos definidos como o nome e a idade e outros.

        // NB posso querendo da para dar um run code no texto em JS.