let shoppingCart = [200, 75, 12, `33.90`, `44`,];
// aqui temos um array que tem dois tipos de dados, 
// number e string, isso é um exemplo de union types, ou seja, 
// podemos ter mais de um tipo de dado em uma variável ou estrutura de dados
// isso funciona do seqginte modo, quando queremos acessar um valor do array, 
// precisamos verificar o tipo de dado antes de realizar qualquer operação, para evitar erros de tipo
export function totalize(value) {
    
    return value
        .map(value => typeof value === 'number' ? value : parseFloat(value));
}
totalize(shoppingCart);
// aqui a ideia é que a função totalize recebe um array que pode conter tanto números quanto strings.
