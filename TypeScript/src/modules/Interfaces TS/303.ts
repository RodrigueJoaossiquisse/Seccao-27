// Nossos tipos permanecem iguais
type SkillLevel = 'beginner' | 'Intermediate' | 'Advanced';

type Skill = {
    name: string;
    level: SkillLevel;
};

// Interface que define o "contrato"
interface IResume {
    fullname: string;
    email: string;
    skills: Skill[];
    addSkill: (skill: Skill) => boolean;
}

// Classe que implementa a interface
class DevResume implements IResume {
    fullname: string;
    email: string;
    skills: Skill[] = []; // Inicializamos como array vazio

    constructor(fullname: string, email: string) {
        this.fullname = fullname;
        this.email = email;
    }

    addSkill(skill: Skill): boolean {
        this.skills.push(skill);
        console.log(`Habilidade ${skill.name} adicionada com sucesso!`);
        return true;
    }
}

// Criando uma nova instância da classe
const rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');

rodrigues.addSkill({ name: 'JavaScript', level: 'Advanced' });
rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });

console.log(rodrigues);