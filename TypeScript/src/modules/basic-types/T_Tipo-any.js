export function handleFileUpload(file) {
    console.log(`Nome: ${file.name}`);
}
const myFile = {
    name: `lista de funcionarios`,
    size: 3445,
};
handleFileUpload(myFile);
