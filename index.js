import {Sumas} from './clases.js';
//####### INSTANCIAS DAS CLASSES #######
let instanciaSumas = new Sumas(3, 5); //instancia a classe Sumas, mediante a palabra chave 'new'
//let instanciaRestas = new Restas(); //instancia a clase Restas, mediante a palabra chave 'new'

let resultadoSumaDousNumeros = instanciaSumas.sumaDousNumeros(); //chama o método sumaDousNumeros da instancia instanciaSumas
//####### MÉTODOS DAS CLASSES #######
console.log(resultadoSumaDousNumeros); //chama o método sumaDousNumeros da instancia instanciaSumas