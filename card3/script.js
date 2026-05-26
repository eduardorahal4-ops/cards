 function classificar() {

      let idade =
        Number(document.getElementById("idade").value);

      if (idade <= 12) {

        resultado.innerHTML = "Criança";

      } else if (idade <= 17) {

        resultado.innerHTML = "Adolescente";

      } else if (idade <= 59) {

        resultado.innerHTML = "Adulta";

      } else {

        resultado.innerHTML = "Idosa";

      }

    }