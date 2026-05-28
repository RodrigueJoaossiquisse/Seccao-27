// Nesta secao irei apresentar o conceito de interfaces de ts e como elas podem ser usadas para definir
// a estrutura de objectos e garantir que elas sigam um contrato especifico. as interfaces sao uma parte
// funcional do TypeScript que permite definir a forma de um objecto.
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
    return true;
  };
  return DevResume;
})();
var meuResume = new DevResume("Rodrigues", "rodjoaosiquisse@gmail.com");
meuResume.addSkill({ name: "TypeScript", level: "Advanced" });
meuResume.addSkill({ name: "JavaScript", level: "Advanced" });
console.log("--- Dados do Currículo ---");
console.log(meuResume);
console.log("Nome: ".concat(meuResume.fullname));
console.log("Total de skills: ".concat(meuResume.skills.length));
// acima criamos uma instancia da classe devresume e adicionamos algumas skills a ela,
// depois imprimimos os dados do currículo, incluindo o nome completo e o total de skills.
