export const bootstrap = (): void => {
    // 1. O elemento genérico (o TS não sabe se é um input, div, etc)
    const inputElement = document.getElementById('meu-input');

    // 2. Usando Type Assertion para especificar a interface
    // HTMLInputElement possui a propriedade 'value'
    const input = inputElement as HTMLInputElement;

    if (input) {
        console.log("Valor do input:", input.value);
    }

    // 3. Exemplo com uma imagem
    const imagem = document.querySelector('.logo') as HTMLImageElement;
    if (imagem) {
        console.log("Fonte da imagem:", imagem.src);
    }
};