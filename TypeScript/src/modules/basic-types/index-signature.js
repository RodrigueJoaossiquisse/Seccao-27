"use strict";
// Aqui a ideia é criar um tipo de objeto que pode ter propriedades adicionais, além das propriedades fixas. 
// Para isso, usei a sintaxe de index signature, que permite definir um tipo para as chaves e os valores adicionais.
let movies = {
    title: `The Matrix`,
    year: 1999,
    isFavorite: true,
    director: `Lana Wachowski`,
    IsClassic: true,
    Genre: `Action`,
    Director: `Lilly Wachowski`
};
