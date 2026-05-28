export const bootstrap = (): void => {
    const dados: unknown = [1, 2, 3];
    const objeto: unknown = { id: 1 };

    // 1. Verificação direta
    if (Array.isArray(dados)) {
        console.log("É um array! Tamanho:", dados.length);
    }

    // 2. Por que não usar typeof?
    console.log(typeof []); // Retorna "object" (não nos diz se é array)
    console.log(Array.isArray([])); // Retorna "true"
};