// Nesta Licao aprendi sobre o tipo literal. o tipo literal é um tipo que representa 
// um valor específico, Ele é útil para restringir os valores que uma variável pode assumir. 
type LogLevel = 'info' | 'warn' | 'error';
// aqui estamos definindo uma variável do tipo LogLevel, que só pode assumir os valores 'info', 
// 'warn' ou 'error'.


let currentLog: LogLevel = 'info'; 
currentLog = 'warn'; 
export function logger(type: LogLevel, message: string) {
  switch (type) {
    case 'info':
      console.log(`INFO: ${message}`);
      break;
// Aqui estamos usando um switch "info" para verificar o valor do tipo LogLevel e
//  imprimir a mensagem correspondente no console.


    case 'warn':
      console.warn(`WARN: ${message}`);
      break;
// E aqui para o caso de 'warn', usei o  console.warn para destacar a mensagem de aviso.

    case 'error':
      console.error(`ERROR: ${message}`);
      break;

    default:
      console.log(`Unknown log type: ${type}`);
  }
}
// Acima temos o case 'error' para lidar com mensagens de erro, 
// usando console.error para destacar a gravidade da mensagem.
// O default é uma boa prática para lidar com casos inesperados,
//  mas como usamos o tipo LogLevel. O typeScript sabe que é
//  impossível cair aqui, então ele não vai reclamar
logger(currentLog, 'Atenção aos logs');
// Aqui usei as duas funcoes acima para imprimir mensagens de log no console,
