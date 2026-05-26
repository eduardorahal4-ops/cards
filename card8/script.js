   function converter() {

      let reais =
        Number(document.getElementById("reais").value);

      let cotacao = 5.20;

      let dolar = reais / cotacao;

      resultado.innerHTML =
        "$ " + dolar.toFixed(2);

    }
