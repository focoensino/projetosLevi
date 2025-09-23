function m() {
  let F = document.querySelector("#F").value;
  let Covercao = document.querySelector("#Covercao");

  let m =5/9 *( parseFloat(F) -32);

  Covercao.innerHTML = "Graus Celsius:" + m.toFixed(2);
}