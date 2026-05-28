// Esta função dispara um erro
const dispararErro = (mensagem) => {
    throw new Error(mensagem);
};

// Exemplo usando try/catch para capturar o erro
try {
    dispararErro("Ops! Algo de errado deu errado.");
} catch (erro) {
    // O programa não trava e conseguimos imprimir o erro
    console.log("Erro capturado:", erro instanceof Error ? erro.message : String(erro));
}

/* 
O seu loopInfinito() nem deve ser chamado, 
pois ele travaria a aba do navegador ou o terminal para sempre!
*/