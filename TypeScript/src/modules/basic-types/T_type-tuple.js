// Aqui a ideia e a de mostar a diferença entre array e tuple.
let filmarray = [1, `Guerra dos 16 anos`, true];
// O array tem uma estrutura mais flexível eu posso colocar qualquer tipo de valor dentro do array.
let filmtuple = [1, `Conversa Gelada`, true]; // como o nome diz boolean se eu coloco uma valor
// No tuple  tenho que seguir a ordem dos tipos que eu defini no tuple. diferente de boolean.
const [idArr, titleArr, AvailableArr] = filmarray;
const [id, title, Available] = filmtuple;
export {};
// A função destas duas constantes dar nomes individuais aos itens da lista no
//  caso id titulo e outros.
//# sourceMappingURL=T_type-tuple.js.map

console.log(filmarray);