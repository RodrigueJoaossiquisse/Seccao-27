// --- 1. DECLARATION FILE (Simulado num bloco) ---
// Normalmente isto ficaria num ficheiro .d.ts separado, 
// mas aqui declaramos o contrato de uma biblioteca externa chamada 'lib-mapa'
// Nota: Comentado pois o módulo não existe. Em produção, isto ficaria num .d.ts
// declare module 'lib-mapa' {
//     export function getCoords(id: string): { lat: number, lng: number };
// }

// --- 2. INTERFACES (Merge & Extends) ---
// Interface Base
interface IPerson {
    fullname: string;
    email: string;
}

// Interface que Estende (Extends)
interface IResume extends IPerson {
    skills: Skill[];
}

// Merge de Declarações (Adicionando o método sem mudar a original)
interface IResume {
    addSkill: (skill: Skill) => boolean;
}

// --- 3. TIPOS E CLASSES ---
type SkillLevel = 'beginner' | 'Intermediate' | 'Advanced';

type Skill = {
    name: string;
    level: SkillLevel;
};

class DevResume implements IResume {
    fullname: string;
    email: string;
    skills: Skill[] = [];

    constructor(fullname: string, email: string) {
        this.fullname = fullname;
        this.email = email;
    }

    addSkill(skill: Skill): boolean {
        this.skills.push(skill);
        return true;
    }
}

// --- 4. EXECUÇÃO ---
const rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');

// Testando o método da classe
rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });

// Imprimindo o resultado
console.log("--- Resumo Completo ---");
console.log(rodrigues);

// Nota: Se importasses algo de 'lib-mapa', o TS já saberia que getCoords existe!
console.log("Sistema de declaração ativo e pronto.");