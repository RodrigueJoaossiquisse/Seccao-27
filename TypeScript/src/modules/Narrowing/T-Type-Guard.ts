export const bootstrap = (): void => {
    const zipCodeMask = (value: string): string => {
        // 1. Remove tudo que não é dígito
        const cleanValue = value.replace(/\D/g, '');

        // 2. Verifica se tem o tamanho correto (8 dígitos)
        // Se não tiver, retorna o que sobrou ou trate como desejar
        if (cleanValue.length !== 8) return cleanValue;

        // 3. Aplica a máscara
        return cleanValue.replace(/(\d{5})(\d{3})/, '$1-$2');
    };

    const zipCode = zipCodeMask('12345-678');
    console.log(zipCode); // Saída: 12345-678
};