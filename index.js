import { Calculadora } from './Calculadora.js';
// ## Instancia da classe Calculadora
let calculadora = new Calculadora(20,10);//iniciando a instancia da classe Calculadora

// ## Métodos da classe Calculadora
let sumaValores = calculadora.suma();
let restaValores = calculadora.resta();
let multiplicacionValores = calculadora.multiplicacion();
let divisionValores = calculadora.division();

// ## Imprimindo os valores
console.log(sumaValores);
console.log(restaValores);
console.log(multiplicacionValores);
console.log(divisionValores);