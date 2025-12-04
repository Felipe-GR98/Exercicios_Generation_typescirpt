import leia = require("readline-sync")

console.log("\t\t\t\t\t<--------Exercicios 01-------->\n");

const setListaNumeros: Set<number> = new Set<number>()

let numero : number = 0 , i : number = 0

for(i = 0; i <10; i++){
  numero = leia.questionInt("Digite um  numero (Os numeros nao podem se repertir) :")
  if(setListaNumeros.has(numero)){
    numero = leia.questionInt(`O numero ${numero}, ja foi adicionado a lista. Digite outro diferente: `)
  }else{
    setListaNumeros.add(numero)
  }
}

console.log(setListaNumeros)



console.log("\t\t\t\t\t<--------Exercicios 02-------->\n");

const setListaNumeros2 : Set<number> = new Set<number>([2,5,1,3,4,9,7,8,10,6])
let numero1 : number = 0

numero = leia.questionInt("Digite um numero para verificar se esta na lista: ")

if(setListaNumeros2.has(numero1)){
  console.log(`o  numero ${numero1} está na lista!`)
}else{
  console.log(`O numero ${numero1} não está na lista!`)
}