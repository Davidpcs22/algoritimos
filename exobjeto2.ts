let aluno: {nome: string; idade: number; matriculado: boolean} = {
    nome: "João",
    idade: 20,
    matriculado: true 
};

// console.log(`O nome do aluno é ${aluno.nome}`);
console.log(`Nome: ${aluno.nome} - idade: ${aluno.idade} `)
if (aluno.matriculado) {
    console.log(`O aluno ${aluno.nome} está matriculado no sistena`)
}else {
    console.log("Inativo");
}
aluno.nome = "Pedro"
aluno.idade = 40
console.log(aluno)