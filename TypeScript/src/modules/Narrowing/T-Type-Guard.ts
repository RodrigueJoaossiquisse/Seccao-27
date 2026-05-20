export const bootstrap = (): void => {
    const zipCodeMask =(Value: string): string => {
        Value = Value.replace(/\D/g, ``);
        Value = Value.replace(/(\d{5})(\d{3})/, `$1-$2`);
        return Value
    }
    const zipCode = zipCodeMask(`12345-678`)
    console.log(zipCode);
};