function verificarAposentadoria() {
  const idade = parseInt(document.getElementById('idade').value);
  const contribuicao = parseInt(document.getElementById('contribuicao').value);

  const resultado = document.getElementById('resultado');

  if (idade >= 65 || contribuicao >= 30) {
    document.getElementById("resultado").innerHTML = "Você pode se aposentar."
  } else {
    document.getElementById("resultado").innerHTML = "Você ainda não pode se aposentar."
  }
}