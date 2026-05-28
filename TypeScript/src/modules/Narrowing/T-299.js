// --- ANY: O compilador "desiste" de verificar ---
let valorAny = "texto";
// valorAny.algumaCoisaQueNaoExiste(); // <--- REMOVA OU COMENTE ISSO!
console.log("Any:", valorAny.toUpperCase());

// --- UNKNOWN: O compilador obriga você a verificar ---
let valorUnknown = "texto";

// Para usar, você precisa provar o tipo (Type Guard):
if (typeof valorUnknown === 'string') {
    // Aqui dentro, o TS "sabe" que é string porque você testou
    console.log("Unknown validado:", valorUnknown.toUpperCase());
} else {
    console.log("O valor não era uma string.");
}