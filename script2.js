function calcularIMC() {
  const altura = parseFloat(document.getElementById('altura').value);
  const peso = parseFloat(document.getElementById('peso').value);
  const resultado = document.getElementById('resultadoIMC');

  if (altura <= 0 || peso <= 0) {
    resultado.innerHTML = "Por favor, insira valores válidos para altura e peso.";
    return;
  }

  const imc = peso / (altura * altura);
  let classificacao = '';

  if (imc < 18.5) {
    classificacao = 'Abaixo do peso';
  } else if (imc < 25) {
    classificacao = 'Peso normal';
  } else if (imc < 30) {
    classificacao = 'Sobrepeso';
  } else if (imc < 35) {
    classificacao = 'Obesidade grau I';
  } else if (imc < 40) {
    classificacao = 'Obesidade grau II';
  } else {
    classificacao = 'Obesidade grau III (mórbida)';
  }

  resultado.innerHTML = `Seu IMC é ${imc.toFixed(2)} - ${classificacao}`;
}
