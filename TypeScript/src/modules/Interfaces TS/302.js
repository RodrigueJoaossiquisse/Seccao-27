// Nesta seccao irei criar uma classe chamada "devresume" que implementa a a interface "resume"
// a ideia desra secao e de mostar como posso criar uma classe que implementa uma interface e depois criar
// uma instanca da minha classe.
var myResume = {
    fullname: 'Rodrigues',
    email: 'rodjoaosiquisse@gmail.com',
    skills: [
        { name: 'javascript', level: 'Advanced' }, 
        { name: 'typescript', level: 'Advanced' }
    ],
    // acima estou a criar um objecto com as minhas informacoes pessoaias e minhas habilidades e a seguir
    // estou a criar um metodo para adicionar novas habilidades ao meu objecto usando  funcao "anonima" 
    // usando a palavra reservada "this" para acessar a propriedade "skills" do meu objecto acima.
    addSkill: function (newSkill) {
        this.skills.push(newSkill);
        return true;
    }
};
myResume.addSkill({ name: 'React', level: 'Intermediate' });
console.log(myResume);
// por fim, faco a impressao do meu objecto usando console.log
