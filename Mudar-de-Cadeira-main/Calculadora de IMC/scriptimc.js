function imc() {
  let A = document.querySelector("#A").value;
  let P = document.querySelector("#P").value;
  let resultado = document.querySelector("#resultado");





  let imc = parseFloat(P) / (parseFloat(A) * parseFloat(A) );
  resultado.innerHTML = " Seu Índice de Massa Corporal é de: " + imc.toFixed(2);

let resimc = document.querySelector('#resimc')

if(imc <= 18.5){
  resimc.innerHTML = 'Abaixo do Peso'
}else if(imc <= 24.9){

  resimc.innerHTML = 'Peso Normal'
}






}
