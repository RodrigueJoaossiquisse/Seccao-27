// Nesta licao fiz um objeto, mudo os dados e uso uma função para mostrar tudo.
let programmer = {
    names: `Dulce`,
    age: 18
};
// aqui tenho os dados predefinidos, mas como o LET permite mudanças, posso atualizar os dados do programador
programmer.names = `Dulce Maria`;
programmer.age = 19;
// aqui tenho os dados alterados.
export function showProgrammer(programmer) {
    console.log("--- Dados do Programador ---");
    console.log(`Nome: ${programmer.names}`);
    console.log(`Idade: ${programmer.age}`);
    console.log("----------------------------");
}
// Aqui crie uma funcao que recebe um objecto com as mesmas propriedades do programador
// e depois muda.
showProgrammer(programmer); // Usando a variável que criamos com LET
showProgrammer({ names: `Dulce Maria`, age: 19 }); // Criando um objeto na hora
// Exibir o ficheiro Js
//# sourceMappingURL=T-Inferencia.js.map