let valor, taxa, tempD, prestacao: number


taxa = 0,5;
valor = 1000;
tempD = 10;

prestacao = valor + (valor * (taxa / 100) * tempD);
console.log(prestacao);