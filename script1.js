    function verificarLogin() {
      const usuario = document.getElementById('usuario').value;
      const senha = document.getElementById('senha').value;
      const msgErro = document.getElementById('erro');

      // Usuário e senha corretos
      if (usuario === "joaov" && senha === "joao1234") {
        alert("Login realizado com sucesso")
      } else {
        document.getElementById("erro").innerHTML = "Erro: usuário ou senha incorretos."
      }
    }