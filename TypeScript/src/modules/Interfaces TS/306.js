// Nesta secao irei apresentar o conceito de interfaces de ts e como elas podem ser usadas para definir
var DevResume = /** @class */ (function () {
    function DevResume(fullname, email) {
        this.skills = [];
        this.fullname = fullname;
        this.email = email;
    }
    // acima temos a classe devresume que tem funcao contrutora que recebe o nome completo e o email
    DevResume.prototype.addSkill = function (skill) {
        this.skills.push(skill);
        return true;
    };
    return DevResume;
}());
var rodrigues = new DevResume('Rodrigues', 'rodjoaosiquisse@gmail.com');
rodrigues.addSkill({ name: 'TypeScript', level: 'Advanced' });
console.log("--- Resumo Completo ---");
console.log(rodrigues);
console.log("Sistema de declaração ativo e pronto.");

// por fim vamos imprimir o resultado para verificar se tudo esta funcionando como esperado. 
// o console.log ira mostrar os dados do currículo, incluindo o nome completo,
//  email e a lista de skills adicionadas. alem disso, vamos imprimir o nome e o total de skills para uma visualização mais clara.
