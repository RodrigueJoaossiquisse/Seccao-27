// Nesta aula aprendi sobre o tipo "any" em TypeScript, que é um tipo que pode 
// representar qualquer valor. Ele é útil quando não sabemos o tipo exato de uma variável 
// ou quando queremos permitir que uma variável possa ser de vários tipos diferentes. 
export function handleFileUpload(file) {
    console.log(`Nome: ${file.name}`);
}
// acima eu disse que o ficheiro sera de qualquer tipo.
const myFile = {
    name: `lista de funcionarios`,
    size: 3445,
};
// Aqui defini uma constante myFile que é um objeto com as propriedades name e size.
handleFileUpload(myFile);
//# sourceMappingURL=T_Tipo-any.js.map