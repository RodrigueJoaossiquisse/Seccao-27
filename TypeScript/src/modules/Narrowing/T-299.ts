export const bootstrap = (): void => {
    // ANY: O compilador "desiste" de verificar
    const valorAny: any = "texto";
    valorAny.toUpperCase(); // Funciona, mas é perigoso (pode ser undefined em runtime)

    // UNKNOWN: O compilador obriga você a verificar
    const valorUnknown: unknown = "texto";
    
    // valorUnknown.toUpperCase(); // ERRO: O TS não permite isso
    
    // Para usar, você precisa provar o tipo (Type Guard):
    if (typeof valorUnknown === 'string') {
        console.log(valorUnknown.toUpperCase()); // Agora o TS permite!
    }
};