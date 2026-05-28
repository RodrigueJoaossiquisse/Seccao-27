// Nesta secao irei criar uma classe chamada "devresume" que implementa a interface "resume" e depois 
// irei criar uma instancia da minha classe e adiciono depois habilidades usando o metodo "addskill"
var DevResume = /** @class */ (function () {
    function DevResume(fullname, email) {
        this.skills = []; 
        this.fullname = fullname;
        this.email = email;
    }
    // aqui estou a criar um metodo chamado 'addskill" que recebe um paramentro do tipo
    // "skill" e adiciona a nova habilidade ao array de habilidades do meu objecto usando o metodo"push"
    // e depois imprimo uma mensagem de sucesso no console.
    DevResume.prototype.addSkill = function (skill) {
        this.skills.push(skill);
        console.log("Habilidade ".concat(skill.name, " adicionada com sucesso!"));
        return true;
    };
    return DevResume;
}());
var rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');
rodrigues.addSkill({ name: 'JavaScript', level: 'Advanced' });
rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });
console.log(rodrigues);
// e por fim aqui estou a criar uma instancia da minha classe "devresume" e adicioanando habilidades 
// usando o metodo "addskill" e depois imprimo a minha instancia usando console.log.

// em typescript instancia e um objecto criado a partir de uma classe, acima a instancia "rodrigues"
// foi criada a partir da classe "devresume"
