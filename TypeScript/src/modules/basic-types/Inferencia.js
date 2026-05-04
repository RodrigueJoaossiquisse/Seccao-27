let programmer = {
    names: `Dulce`,
    age: 18
};

programmer.names = `Dulce Maria`;
programmer.age = 19;

export function showProgrammer(programmer) {
    console.log("--- Dados do Programador ---");
    console.log(`Nome: ${programmer.names}`);
    console.log(`Idade: ${programmer.age}`);
    console.log("----------------------------");
}

showProgrammer(programmer); 
showProgrammer({ names: `Dulce Maria`, age: 19 }); 
