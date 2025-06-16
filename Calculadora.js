export class Calculadora{
    valor1;
    valor2;

    constructor(variable1, variable2){
        this.valor1 = variable1;
        this.valor2 = variable2;
    }
    suma(){
        return this.valor1 + this.valor2;
    }

    resta(){
        return this.valor1 - valor2;
    }

    multiplicacion(){
        return this.valor1 * this.valor2;
    }

    division(){
        return this.valor1 / this.valor2;
    }   
}