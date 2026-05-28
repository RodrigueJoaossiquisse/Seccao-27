// --- Declaração 1 ---
interface IResume {
    fullname: string;
    email: string;
}

// --- Declaração 2 (O Merge acontece aqui) ---
interface IResume {
    skills: Skill[];
    addSkill: (skill: Skill) => boolean;
}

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

// --- Instanciando e Imprimindo ---
const meuResume = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');

// Adicionando habilidades
meuResume.addSkill({ name: 'TypeScript', level: 'Advanced' });
meuResume.addSkill({ name: 'JavaScript', level: 'Advanced' });

// Agora sim, a prova real:
console.log("--- Dados do Currículo ---");
console.log(meuResume);

// Se quiseres ver algo mais específico:
console.log(`Nome: ${meuResume.fullname}`);
console.log(`Total de skills: ${meuResume.skills.length}`);