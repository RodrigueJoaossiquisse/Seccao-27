const usuario = {
    nome: "João"
    // endereco não foi definido aqui
};

// --- FORMA ANTIGA (Verificação manual e verbosa) ---
const cidadeAntiga = usuario.endereco ? usuario.endereco.cidade : "Cidade não informada";
console.log("Antiga:", cidadeAntiga);

// --- FORMA MODERNA (Optional Chaining + Nullish Coalescing) ---
// O '?.' verifica se existe e o '??' fornece um valor padrão caso seja null/undefined
const cidadeNova = usuario.endereco?.cidade ?? "Cidade não informada";
console.log("Moderna:", cidadeNova);

// Também funciona com chamadas de função opcionais
// usuario.calcularAlgo?.();