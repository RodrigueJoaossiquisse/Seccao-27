// --- Simulação de ambiente para o código rodar (apenas para teste) ---
/** @type {any} */
const document = {
    getElementById: (id) => ({ value: "Texto do Input" }),
    querySelector: (sel) => ({ src: "logo.png" })
};
// ----------------------------------------------------------------------

// 1. Usando a sintaxe 'as' (Recomendada)
const inputElement = document.getElementById('meu-input');
/** @type {HTMLInputElement} */
const input = inputElement;

if (input) {
    console.log("Valor do input:", input.value);
}

// 2. Também é possível usar a sintaxe de colchetes <T>
/** @type {HTMLImageElement} */
const imagem = document.querySelector('.logo');

if (imagem) {
    console.log("Fonte da imagem:", imagem.src);
}