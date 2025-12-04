import read = require("readline-sync")
import { Stack } from "./Stack"


const stack : Stack<string> = new Stack<string>()
let opcao:number, nome: string

do{
  console.log("*****************************************************************\n")
  console.log("1 - Adicionar Livro na Pilha.")
  console.log("2 - Listar todos Livros.")
  console.log("3 - Remover livro da pilha.")
  console.log("0 - Sair.")
  opcao = read.questionInt("Entre com a opcao Desejada: \n")
  console.log("***************************************************************** \n")

  switch(opcao){
    case 1:
      nome = read.question("Digite o liveo Desejado para adicionar a pilha : \n")
      stack.push(nome)
      console.log( `Pilha de livros: \n`)
      stack.printStack()
      console.log("\nLivro adicionado!")
      break;

    case 2:
      if(stack.isEmpty()){
        console.log("A Pilha de livros está vazia!")
      }else{
        console.log("Lista de Livros: \n")
      stack.printStack()
      }
      break;
    
    case 3 : 
      if(stack.isEmpty()){
        console.log("A Pilha de livros está vazia!")
      }else{
      stack.pop()
      console.log("Fila: \n")
      stack.printStack()
      } 
      break;
    
    case 0 :
      console.log("Programa Finalizado!")
      break

    default:
      console.log("Selecione uma opcao Valida!!!")
    }


}while(opcao !== 0)