export const bootstrap = (): void => {
    // Imaginemos que o valor vem de uma API ou uma busca no DOM
    const nomeDoElemento: string | null = document.getElementById('meu-input')?.getAttribute('value') ?? null;

    // Se tentarmos usar o 'nomeDoElemento' sem tratar, o TS pode reclamar.
    // Com o '!', você garante ao TS que o valor existe:
    
    // O compilador vai acreditar que 'nomeDoElemento' é string, e não string | null
    const tamanhoDoNome = nomeDoElemento!.length; 
    
    console.log("Tamanho do nome:", tamanhoDoNome);
};