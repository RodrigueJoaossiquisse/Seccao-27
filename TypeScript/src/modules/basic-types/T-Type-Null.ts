export const bootstrap = (): void => {
    console.log(`Chegamos ate aqui!`);

    // null - Usamos 'any' ou 'null' para tipar se quisermos ser específicos
    let title: any = null;
    console.log(`Valor de title:`, title);
    // Aqui usamos ${} para a lógica dentro da string
    console.log(`title (if): ${title ? 'verdadeiro' : 'falso'}`);

    // undefined
    let subtitle: any = undefined;
    console.log(`subtitle:`, subtitle);
    console.log(`subtitle (if): ${subtitle ? 'verdadeiro' : 'falso'}`);
};