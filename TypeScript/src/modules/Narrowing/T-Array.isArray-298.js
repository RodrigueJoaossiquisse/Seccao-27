const dados = [1, 2, 3];
const objeto = { id: 1 };

// 1. Verificação direta usando Array.isArray
if (Array.isArray(dados)) {
    console.log("É um array! Tamanho:", dados.length);
}

// 2. Por que não usar typeof?
// O typeof sempre retorna "object" para arrays, por isso ele é inútil para distinguir listas
console.log("Tipo do Array via typeof:", typeof []); 

// Array.isArray é a forma correta e segura de verificar
console.log("É um Array? (via Array.isArray):", Array.isArray([]));