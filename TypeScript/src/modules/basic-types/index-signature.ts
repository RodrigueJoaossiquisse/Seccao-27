// Aqui a ideia é criar um tipo de objeto que tenha algumas propriedades fixas (como 'title' e 'year') mas 
// que também permita outras propriedades extras.

type Movie = {
  title: string;
  year: number;
  [key: string]: string | number | boolean;
};
// acima definimos o tipo 'Movie' com as propriedades fixas 'title' e 'year', e a index signature


const theMatrixMovie: Movie = {
  title: `The Matrix`,
  year: 1999,
  isFavorite: true,
  director: `Lana Wachowski`,
  isClassic: true,
  genre: `Action`,
  secondDirector: `Lilly Wachowski`, // Evite repetir chaves como 'Director'
};
// aqui criamos um objeto 'theMatrix' do tipo 'Movie' e adicionamos as propriedades fixas e algumas extras
// as propriedades sao todas excepto o titulo e ano.


console.log("--- Detalhes do Filme ---");
console.log(theMatrixMovie);


console.log(`O diretor é: ${theMatrixMovie.director}`);


// Mostrar o ficheiro em js 
