function somar() {
  let x = document.querySelector("#x").value;
  let y = document.querySelector("#y").value;
  let resultado = document.querySelector("#resultado");

  let somar = parseFloat(x) + parseFloat(y);

  resultado.innerHTML = "Resultado:" + somar;
}

function menos() {
  let x = document.querySelector("#x").value;
  let y = document.querySelector("#y").value;
  let resultado = document.querySelector("#resultado");

  let menos = parseFloat(x) - parseFloat(y);

  resultado.innerHTML = "Resultado:" + menos;
}

function div() {
  let x = document.querySelector("#x").value;
  let y = document.querySelector("#y").value;
  let resultado = document.querySelector("#resultado");

  if (y == 0) {
    resultado.innerHTML = "Resultado:" + "Não é possivel dividir por 0";
  } else {
    let div = parseFloat(x) / parseFloat(y);
    resultado.innerHTML = "Resultado:" + div;
  }
}

function m() {
  let x = document.querySelector("#x").value;
  let y = document.querySelector("#y").value;
  let resultado = document.querySelector("#resultado");

  let m = parseFloat(x) * parseFloat(y);

  resultado.innerHTML = "Resultado:" + m;
}
