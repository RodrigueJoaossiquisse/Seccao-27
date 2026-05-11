// Nesta secao aprendi sobre o readonly, quando definamos os lei apenas
// a informacao não pode ser alterada depois de serem definidas. 
type MyMovie = {
    readonly title: string; // Agora o título não pode ser mudado
    readonly year: number;  // O ano também está protegido
    [key: string]: string | number | boolean | undefined;
}

const myMovie2: MyMovie = {
    title: `Matrix`,
    year: 1999,
    isFavorite: true,
    isClassic: true,
    genre: `Action`,
    director: `Gertrudes` 
}

console.log("Filme carregado com sucesso:", myMovie2);