   function inverter() {

      let palavra =
        document.getElementById("palavra").value;

      let invertida =
        palavra
          .split("")
          .reverse()
          .join("");

      resultado.innerHTML =
        invertida;

    }