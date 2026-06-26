// sprint 2 - aula 14 - material 07 - página 09.
// criando um objeto

let aluno: {nome: string; idade: number; ativo: boolean} = {
    nome: "João",
    idade: 20,
    ativo: true 
};

// console.log(`O nome do aluno é ${aluno.nome}`);
console.log(`Nome: ${aluno.nome} - idade: ${aluno.idade} `)

if (aluno.ativo) {
    console.log(`O aluno ${aluno.nome} está ativo no sistena`)
}else {
    console.log("Inativo");
}
aluno.idade = 23;
console.log(aluno)

// utilizando anotação colchetes
let propriedade:string = "Nome";
