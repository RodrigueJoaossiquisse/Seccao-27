/*
 * 1. Enum e Types para Interseção
 */

// Aqui defeni um um Enum para representar o status de um sistema, com os valores "ATIVO" e "INATIVO".
const SystemStatus = {
    Ativo: "ATIVO",
    Inativo: "INATIVO"
};
// Acima temos um objeto que simula um Enum, onde cada propriedade representa um estado possível do sistema.


export const bootstrap = () => {
    console.log(`--- Inicializando Script Completo ---`);
// Acima defini a função bootstrap, que é responsável por inicializar o sistema e 
// organizar o carregamento inicial do código.
   
    const idGrande = 9007199254740991n;
    console.log(`BigInt ID:`, idGrande);
// Acima declarei uma variável idGrande do tipo BigInt, que é usada para representar números inteiros muito grandes,
   
    const chaveUnica = Symbol("id-sistema");
    console.log(`Symbol:`, chaveUnica.toString());
// Acima declarei uma variável chaveUnica do tipo Symbol, que é usada para criar identificadores únicos e imutáveis,
  
    let statusAtual = null;
    console.log(`Status Inicial:`, statusAtual);
    statusAtual = SystemStatus.Ativo;
// Acima declarei uma variável statusAtual do tipo null, que é usada para representar o status atual do sistema.
 
    const administrador = {
        nome: "Rodrigues",
        admin: true
    };
// Acima declarei um objeto administrador, que representa um usuário com privilégios administrativos,


    console.log(`Admin logado: ${administrador.nome} (Status: ${statusAtual})`);
// Acima imprimi no console o nome do administrador logado e o status atual do sistema.


    if (typeof idGrande === "bigint") {
        console.log(`Validação: BigInt processado com sucesso.`);
    }
};
// Aqui chamei a função bootstrap para iniciar o processo de execução do código, 
// garantindo que todas as funcionalidades sejam carregadas e executadas corretamente 
// quando o script for importado e executado no ambiente do navegador ou Node.js.

bootstrap();



