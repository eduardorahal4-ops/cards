 function contar() {

      let palavra =
        document.getElementById("palavra").value;

      let quantidade = 0;

      for (let letra of palavra.toLowerCase()) {

        if (
          letra === "a" ||
          letra === "e" ||
          letra === "i" ||
          letra === "o" ||
          letra === "u"
        ) {

          quantidade++;

        }

      }

      resultado.innerHTML =
        "Vogais: " + quantidade;

    }