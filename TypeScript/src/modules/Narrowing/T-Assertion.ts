interface Usuario {
    id: number;
    nome: string;
}

export const bootstrap = (): void => {
    // Digamos que recebemos um objeto genérico de uma API, mas sabemos que é um Usuario
    const respostaApi: unknown = { id: 1, nome: "Gemini" };

    // 1. Usando 'as' (Recomendado)
    const usuario = respostaApi as Usuario;
    console.log("Nome:", usuario.nome);

    // 2. Usando Angle Brackets (Não funciona em arquivos .tsx)
    const outroUsuario = <Usuario>respostaApi;
    console.log("ID:", outroUsuario.id);

    // DICA: Você pode forçar tipos para qualquer coisa (mas cuidado!)
    const valor = "123" as any as number; 
    console.log("Valor forçado:", valor);
};