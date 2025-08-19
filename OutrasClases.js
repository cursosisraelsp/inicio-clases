class ClasesConVariablesYMetodosPrivados {
  #variableNum1 = 3;
  variableNum2 = 4;
  static variableNum3 = 5;
  // Dentro da mesma clase podemos acceder a variables privadas
  metodo1() {
    console.log("isto é un método público no que vemos a variable privada: ", this.#variableNum1);
  }
  #metodo2Privado(){
    console.log("estou nun método privado ",this.#variableNum1,this.variableNum2)
  }

  set modificoVariablePrivada(valor){
    this.#variableNum1 = valor;
  }
}

class AccedendoAVariablePrivada extends ClasesConVariablesYMetodosPrivados{
  metodoPublico(){
    //this.metodo1()    //console.log("this.#variableNum1 ",this.#variableNum1)
    super.metodo1()
  }
  /*executoMetodoPrivadoNaHeredada(){
    super.#metodo2Privado() // ROMPE PORQUE NON PODE ACCEDER A ELA
  }*/
}

let instanciaClase = new ClasesConVariablesYMetodosPrivados();
let instanciaClaseExtends = new AccedendoAVariablePrivada();
instanciaClaseExtends.metodoPublico()
/*console.log("Variable privada en método público de clase heredada: ", instanciaClaseExtends.metodoPublico())
console.log("Devolve algo ? ", instanciaClase.metodo1());
instanciaClase.metodo1();
instanciaClaseExtends.executoMetodoPrivadoNaHeredada()
console.log("variable pública ",instanciaClase.variableNum2)

instanciaClase.modificoVariablePrivada = 34;
instanciaClase.metodo1();*/