function mP() {
  let preP = document.querySelector("#preP").value;
  let parP = document.querySelector("#parP").value;
  let cadP = document.querySelector("#cadP").value;
  let proP = document.querySelector("#proP").value;


let media =( parseFloat(preP) + parseFloat(parP) +  parseFloat(cadP) + parseFloat(proP ) ) / 4
  let resP = document.querySelector("#resP");
   resP.innerHTML =media;


let sitP = document.querySelector('#sitP');



if(media >=6){

  sitP.innerHTML='aprovado'
}else if(media <=4){
  sitP.innerHTML='reprovado'
}else{
  sitP.innerHTML='recuperação'
}

}

function mM() {
  let preM = document.querySelector("#preM").value;
  let parM = document.querySelector("#parM").value;
  let cadM = document.querySelector("#cadM").value;
  let proM = document.querySelector("#proM").value;

let media =( parseFloat(preM) + parseFloat(parM) +  parseFloat(cadM) + parseFloat(proM ) ) / 4

  let resM = document.querySelector("#resM");

   resM.innerHTML =media;


if(media >=6){

  sitM.innerHTML='aprovado'
}else if(media <=4){
  sitM.innerHTML='reprovado'
}else{
  sitM.innerHTML='recuperação'
}

}

function mH() {
  let preH = document.querySelector("#preH").value;
  let parH = document.querySelector("#parH").value;
  let cadH = document.querySelector("#cadH").value;
  let proH = document.querySelector("#proH").value;


let media =( parseFloat(preH) + parseFloat(parH) +  parseFloat(cadH) + parseFloat(proH ) ) / 4

  let resH = document.querySelector("#resH");

 

   resH.innerHTML =media;


   if(media >=6){

  sitH.innerHTML='aprovado'
}else if(media <=4){
  sitH.innerHTML='reprovado'
}else{
  sitH.innerHTML='recuperação'
}
}

function mG() {
  let preG = document.querySelector("#preG").value;
  let parG = document.querySelector("#parG").value;
  let cadG = document.querySelector("#cadG").value;
  let proG = document.querySelector("#proG").value;


let media =( parseFloat(preG) + parseFloat(parG) +  parseFloat(cadG) + parseFloat(proG ) ) / 4

  let resG = document.querySelector("#resG");

 

   resG.innerHTML =media;


   if(media >=6){

  sitG.innerHTML='aprovado'
}else if(media <=4){
  sitG.innerHTML='reprovado'
}else{
  sitG.innerHTML='recuperação'
}
}

function mC() {
  let preC = document.querySelector("#preC").value;
  let parC = document.querySelector("#parC").value;
  let cadC = document.querySelector("#cadC").value;
  let proC = document.querySelector("#proC").value;


let media =( parseFloat(preC) + parseFloat(parC) +  parseFloat(cadC) + parseFloat(proC ) ) / 4

  let resC = document.querySelector("#resC");

 

   resC.innerHTML =media;

   if(media >=6){

  sitC.innerHTML='aprovado'
}else if(media <=4){
  sitC.innerHTML='reprovado'
}else{
  sitC.innerHTML='recuperação'
}
}

function mI() {
  let preI = document.querySelector("#preI").value;
  let parI = document.querySelector("#parI").value;
  let cadI = document.querySelector("#cadI").value;
  let proI = document.querySelector("#proI").value;


let media =( parseFloat(preI) + parseFloat(parI) +  parseFloat(cadI) + parseFloat(proI ) ) / 4

  let resI = document.querySelector("#resI");

 

   resI.innerHTML =media;


   if(media >=6){

  sitI.innerHTML='aprovado'
}else if(media <=4){
  sitI.innerHTML='reprovado'
}else{
  sitI.innerHTML='recuperação'
}
}

function resf() {
  let resP = document.querySelector("#resP").innerHTML;
  let resM = document.querySelector("#resM").innerHTML;
  let resH = document.querySelector("#resH").innerHTML;
  let resG = document.querySelector("#resG").innerHTML;
  let resC = document.querySelector("#resC").innerHTML;
  let resI = document.querySelector("#resI").innerHTML;
console.log(resP)
let mediaFinal =( parseFloat(resI) + parseFloat(resC) +  parseFloat(resG) + parseFloat(resH) + parseFloat(resM) + parseFloat(resP) ) / 6

  let resf = document.querySelector("#resf");

 

   resf.innerHTML =mediaFinal.toFixed(2);

let resultado = document.querySelector('#resultado')

   if(mediaFinal >=6){
    resultado.innerHTML = 'Não foi mais do que sua obrigação'
   }else if(mediaFinal <=4){
    resultado.innerHTML = 'Jegue'
   }else{
    resultado.innerHTML = 'Mula'
   }
}