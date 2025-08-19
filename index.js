import VariablesClase from "./ClaseUn.js";
//1º creamos a instancia da clase, a iniciamos cos datos do constructor
let datos = new VariablesClase();//1º instancia

//2º utilizamos o método
datos.pintarNumeroConsola();//2º utilização
//3º utilizamos o método estático
VariablesClase.metodoStatico();//3º utilização
// accedo o valor estático
console.log("O valor estático é: ", VariablesClase.valor);
//VariablesClase.pintarNumeroConsola() // da erro