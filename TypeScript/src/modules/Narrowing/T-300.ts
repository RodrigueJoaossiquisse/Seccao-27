// Esta função nunca finaliza com sucesso
const dispararErro = (mensagem: string): never => {
    throw new Error(mensagem);
};

const loopInfinito = (): never => {
    while (true) {
        // faz algo para sempre
    }
};

