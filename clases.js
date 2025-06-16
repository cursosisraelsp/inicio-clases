/**
 * Palabras clave: 
 * class
 * new -> serve para solicitar a instancia dunha clase
 * constructor -> serve para iniciar a instancia da classe
 * this -> serve para referenciar a instancia da classe
 */
export class Sumas{

    valor1;
    valor2;

    constructor(variable1, variable2){
        this.valor1 = variable1;
        this.valor2 = variable2;
        console.log('instancia da classe Sumas');
    }

    sumaDousNumeros(){
        return this.valor1 + this.valor2;
    }

}


