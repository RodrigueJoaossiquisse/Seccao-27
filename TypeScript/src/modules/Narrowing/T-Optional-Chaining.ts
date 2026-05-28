interface Usuario {
    nome: string;
    endereco?: { // O endereço é opcional
        cidade: string;
    };
}

export const bootstrap = (): void => {
    const usuario: Usuario = {
        nome: "João"
        // endereco não foi definido aqui
    };

    // --- FORMA ANTIGA (Verificação manual e verbosa) ---
    const cidadeAntiga = usuario.endereco ? usuario.endereco.cidade : "Cidade não informada";
    console.log("Antiga:", cidadeAntiga);

    // --- FORMA MODERNA (Optional Chaining) ---
    // Se 'endereco' for undefined ou null, ele para a execução e retorna undefined
    const cidadeNova = usuario.endereco?.cidade ?? "Cidade não informada";
    console.log("Moderna:", cidadeNova);

    // Também funciona com chamadas de função opcionais
    // Exemplo: se o usuário tivesse um método opcional para calcular algo
    // usuario.calcularAlgo?.(); 
};

bootstrap();