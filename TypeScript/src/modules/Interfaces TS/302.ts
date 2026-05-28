type SkillLevel = 'beginner' | 'Intermediate' | 'Advanced';

type Skill = {
    name: string;
    level: SkillLevel;
};

interface Resume {
    fullname: string;
    email: string;
    skills: Skill[];
    // Adicionamos a definição da função aqui
    addSkill: (skill: Skill) => boolean;
}

const myResume: Resume = {
    fullname: 'Rodrigues',
    email: 'rodjoaosiquisse@gmail.com',
    skills: [
        { name: 'javascript', level: 'Advanced' }, // 'advanced' estava minúsculo, o tipo exige 'Advanced'
        { name: 'typescript', level: 'Advanced' }
    ],
    // Precisamos implementar a função que prometemos na interface
    addSkill: function(newSkill: Skill) {
        this.skills.push(newSkill);
        return true;
    }
};

// Exemplo de uso:
myResume.addSkill({ name: 'React', level: 'Intermediate' });
console.log(myResume);