const file = {
    name: `lista de funcionarios`,
    size: 3445,
};
// Acima criei um objecto 'file' do tipo 'FileType' com uma propriedade 
// 'name' que é normal.
//  Já a propriedade 'size' tambem e normal. 
file.size = 4000; // Isso é permitido, pois 'size' não é readonly.
export function handleFileUpload(f) {
    // aqui expotei a funcao handleFileUpload que recebe um parametro do tipo FileType, 
    // e dentro da funcao eu imprimo o nome e o tamanho do arquivo usando console.log.
    console.log(`Nome: ${f.name}`);
    console.log(`Tamanho: ${f.size}`);
}
// Aqui usei o console para imprimir o nome e o tamanho do arquivo.
handleFileUpload(file);
// Aqui chamei a função handleFileUpload passando o objeto 'file' como argumento de modo a exibir
//  as informações do arquivo que no caso é o 'file' que criamos acima.
//# sourceMappingURL=T-Const-objectos.js.map