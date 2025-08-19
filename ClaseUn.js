class VariablesClase{
    static valor = 10;
  constructor(){
    this.num1 = 4;
  }
  pintarNumeroConsola(){
    console.log("O número 1 é: ", this.num1,this.valor);
  }
  utilizarMetodo(){
    // UTILIZO 'this' para executar o método interno que temos
    this.pintarNumeroConsola()
  }

  static metodoStatico(){
    console.log("Este é um método estático",this.num1,this.valor)
  }
}
export default VariablesClase;