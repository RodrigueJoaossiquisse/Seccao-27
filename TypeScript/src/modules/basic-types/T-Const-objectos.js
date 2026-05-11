const file = {
    name: `lista de funcionarios`,
    size: 3445,
};
file.size = 4000; 
export function handleFileUpload(f) {
    console.log(`Nome: ${f.name}`);
    console.log(`Tamanho: ${f.size}`);
}
handleFileUpload(file);
