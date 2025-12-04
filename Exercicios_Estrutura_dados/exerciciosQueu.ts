import read = require("readline-sync")
import { Queue } from "./Queue";

const queu : Queue<string> = new Queue<string>()
let opcao:number, nome: string

do{
  console.log("*****************************************************************\n")
  console.log("1 - Adicionar cliente a fila.")
  console.log("2 - Listar todos clientes.")
  console.log("3 - Remover cliente da Fila.")
  console.log("0 - Sair.")
  opcao = read.questionInt("Entre com a opcao Desejada: \n")
  console.log("***************************************************************** \n")

  switch(opcao){
    case 1:
      nome = read.question("Digite o nome Desejado para adicionar a Fila : \n")
      queu.enqueue(nome)
      console.log( `Fila: \n`)
      queu.printQueue()
      console.log("\nCliente adicionado!")
      break;

    case 2:
      if(queu.isEmpty()){
        console.log("A Fila está vazia!")
      }else{
        console.log("Lista de clientes: \n")
      queu.printQueue()
      }
      break;
    
    case 3 : 
      if(queu.isEmpty()){
        console.log("A Fila está vazia!")
      }else{
      queu.dequeue()
      console.log("Fila: \n")
      queu.printQueue()
      }
      break;
    
    case 0 :
      console.log("Programa Finalizado!")
      break

    default:
      console.log("Selecione uma opcao Valida!!!")
    }


}while(opcao !== 0)