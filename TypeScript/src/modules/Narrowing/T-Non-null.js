// Simulando a obtenção do elemento (no ambiente Node, 'document' não existe, 
// então usamos um valor hipotético para o teste rodar)
const elemento = null;

// Usando Optional Chaining (?.) e Nullish Coalescing (??) para obter o valor
const nomeDoElemento = elemento?.getAttribute('value') ?? null;

// O Non-null assertion operator (!) não existe em arquivos JavaScript
// Use verificação de null/undefined ou Optional Chaining para acessar o valor com segurança
const tamanhoDoNome = nomeDoElemento?.length ?? 0;

console.log("Tamanho do nome:", tamanhoDoNome);