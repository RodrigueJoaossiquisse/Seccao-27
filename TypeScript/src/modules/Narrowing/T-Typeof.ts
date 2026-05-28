export const bootstrap = (): void => {
    const x = `teste`;
    
    console.log('String:', typeof x);
    console.log('Number:', typeof 123);
    console.log('Boolean:', typeof true);
    console.log('Symbol:', typeof Symbol('teste'));
    console.log('Undefined:', typeof undefined);
    console.log('Object:', typeof { nome: 'Exemplo' });
};

// Teste de Truthy/Falsy
// O operador ternário (condition ? expr1 : expr2)
console.log(true ? 'Truthy' : 'Falsy'); 

// Execução da função
bootstrap();