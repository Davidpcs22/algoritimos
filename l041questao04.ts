let numero: number = 20;
let div4, div5:number

div4 = numero % 4;
div5 = numero % 5;

if (div4 == 0 && div5 == 0) {
    console.log("Esse numero é divisivel por 4 e 5");
}else {
    console.log("Esse numero não é divisivel por 4 e 5");
}