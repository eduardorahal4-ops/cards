  function verificar() {

      let nota =
        Number(document.getElementById("nota").value);

      if (nota >= 7) {

        resultado.innerHTML = "Aprovado";

      } else if (nota >= 5) {

        resultado.innerHTML = "Recuperação";

      } else {

        resultado.innerHTML = "Reprovado";

      }

    }