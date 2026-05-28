// Usando JSDoc para tipagem em arquivo JavaScript
/**
 * @typedef {Object} Usuario
 * @property {number} id
 * @property {string} nome
 */

// Imaginemos que recebemos um objeto genérico de uma API
const respostaApi = { id: 1, nome: "Gertrudes" };

// 1. Anotação JSDoc para 'casting' em JS
/** @type {Usuario} */
const usuario = respostaApi;
console.log("Nome:", usuario.nome);

// 2. Outra forma com JSDoc (equivalente)
/** @type {Usuario} */
const outroUsuario = respostaApi;
console.log("ID:", outroUsuario.id);

// 3. Converter valor para número em JS
const valor = Number("123");
console.log("Valor convertido para número:", valor);