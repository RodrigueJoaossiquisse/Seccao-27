// Nesta secao irei apresentar o conceito de interfaces de ts e como elas podem ser usadas para definir 
// a estrutura de obejctos e garantir que elas sigam um contrato especifico. 
var DevResume = /** @class */ (function () {
    function DevResume(fullname, email) {
        this.skills = [];
        this.fullname = fullname;
        this.email = email;
    }
    // acima temos a classe devresume que tem funcao contrutora que recebe o nome completo e o email
    // e depois tem um metodo addskill que recebe um objecto do tipo skill e adiciona a lista de skills 
    // do cv.
    DevResume.prototype.addSkill = function (skill) {
        this.skills.push(skill);
        console.log("Habilidade ".concat(skill.name, " adicionada!"));
        return true;
    };
    return DevResume;
}());
var rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');
rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });
console.log("--- Resumo do Dev ---");
console.log(rodrigues);

// acima temos a classe devresume que tem funcao contrutora que recebe o nome completo e o email
// e depois tem um metodo addskill que recebe um objecto do tipo skill e adiciona a lista de skills 
// do cv. depois criamos uma instancia da classe devresume e adicionamos uma habilidade, e por fim
// imprimimos o resumo do dev.
