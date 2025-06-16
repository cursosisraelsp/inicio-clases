import { Calculadora } from './Calculadora.js';
// ## Instancia da classe Calculadora
let calculadora = new Calculadora();//iniciando a instancia da classe Calculadora

// ## Métodos da classe Calculadora
let sumaValores = calculadora.suma(10, 20);
let restaValores = calculadora.resta(10, 20);
let multiplicacionValores = calculadora.multiplicacion(10, 20);
let divisionValores = calculadora.division(10, 20);

// ## Imprimindo os valores
console.log(sumaValores);
console.log(restaValores);
console.log(multiplicacionValores);
console.log(divisionValores);