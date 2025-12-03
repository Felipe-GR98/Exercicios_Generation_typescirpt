import leia = require("readline-sync")

// console.log("\t\t\t\t\t<--------Exercicios 01-------->\n");
// const listaCores : Array<string> = new Array<string>()
// let i : number, cores : string;

// for(i = 0; i<5; i++){
//   cores = leia.question("Digite A cor para adicionar a lista: ")
//   listaCores[i] = cores;
// }

// console.log(`Lista de todas as cores: ${listaCores} `)
// console.log(`lista de cores Ordenada: ${listaCores.sort()}`) 


console.log("\t\t\t\t\t<--------Exercicios 02-------->\n");

const listaNumero : Array<number> = new Array<number>(2,5,1,3,4,9,7,8,10,6)

let numero : number = 0 , posicao : number = 0

numero = leia.questionInt("Digite um numero para ver se ta na lista: ")

if(listaNumero.indexOf(numero) && listaNumero.indexOf(numero) >= 0){
  posicao = listaNumero.indexOf(numero)
  console.log(`O número ${numero} está localizado na posição: ${posicao}`)
}else{
  console.log(`O número ${numero} não foi encontrado!`)
}