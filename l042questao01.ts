let codigo: number

console.log("Menu de opções:");
console.log("código - opções -");
console.log("- 1 - incluir -");
console.log("- 2 - alterar -");
console.log("- 3 - excluir -");
console.log("- 4 - pesquisar -");
console.log("- 5 - Sair -");
console.log("Selecione o código da opção desejada");

// usuário insere o código desejado
codigo = 7;

switch(codigo) {
    case 1:
        console.log(" Opção selecionada : 1 - Incluir");
        break;
    case 2:
        console.log(" Opção selecionada : 2 - alterar");
        break;
    case 3:
        console.log(" Opção selecionada : 3 - excluir");
        break;
    case 4:
        console.log(" Opção selecionada : 4 - pesquisar");
        break;
    case 5:
        console.log(" Opção selecionada : 5 - sair");
        break;

    default:
        console.log("não tem essa opção, imbecil")
        break; 
}
