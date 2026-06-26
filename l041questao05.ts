let n1, n2, n3, n4, media: number;

//Informe as notas do aluno
console.log("Informe a primeira nota do akuno:");
n1 = 7.5;
console.log("Informe a segunda nota:")
n2 = 6;
console.log("Informe a terceira nota:")
n3 = 5;
console.log("Informe a quarta nota:")
n4 = 10;

media = (n1+n2+n3+n4) / 4;
if (media >= 5) {
    console.log(`A sua média é ${media.toFixed(1)} e voce está aprovado`);
}else {
    console.log("Reprovado")
}