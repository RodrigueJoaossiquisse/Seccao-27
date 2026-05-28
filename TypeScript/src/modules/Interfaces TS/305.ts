// 1. Interface Base (o que todo mundo tem)
interface IPerson {
    fullname: string;
    email: string;
}

// 2. Interface que herda (estende) a base
interface IResume extends IPerson {
    skills: Skill[];
    addSkill: (skill: Skill) => boolean;
}

type SkillLevel = 'beginner' | 'Intermediate' | 'Advanced';

type Skill = {
    name: string;
    level: SkillLevel;
};

// 3. Classe que implementa a interface estendida
class DevResume implements IResume {
    // Propriedades herdadas de IPerson via IResume
    fullname: string;
    email: string;
    
    // Propriedades próprias de IResume
    skills: Skill[] = [];

    constructor(fullname: string, email: string) {
        this.fullname = fullname;
        this.email = email;
    }

    addSkill(skill: Skill): boolean {
        this.skills.push(skill);
        console.log(`Habilidade ${skill.name} adicionada!`);
        return true;
    }
}

// --- Execução ---
const rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');

rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });

console.log("--- Resumo do Dev ---");
console.log(rodrigues);