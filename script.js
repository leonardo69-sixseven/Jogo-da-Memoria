var lista = ["🍔", "🍟", "🌭", "🍿", "🍔", "🍟", "🌭", "🍿"];

for (var i = 0; i < lista.length; i++) {
  var j = Math.floor(Math.random() * lista.length);
  var temp = lista[i];
  lista[i] = lista[j];
  lista[j] = temp;
}

var c1 = null;
var c2 = null;
var travar = false;

for (var i = 0; i < lista.length; i++) {
  var div = document.createElement("div");
  div.className = "carta";
  div.setAttribute("data-valor", lista[i]);

  document.getElementById("tabuleiro").appendChild(div);

  div.onclick = function () {
    if (travar) return;

    this.innerHTML = this.getAttribute("data-valor");
    this.classList.add("revelada");

    if (c1 == null) {
      c1 = this;
    } else {
      c2 = this;
      travar = true;

      if (c1.getAttribute("data-valor") != c2.getAttribute("data-valor")) {
        setTimeout(function () {
          c1.innerHTML = "";
          c2.innerHTML = "";

          c1.classList.remove("revelada");
          c2.classList.remove("revelada");

          c1 = null;
          c2 = null;
          travar = false;
        }, 1000);
      } else {
        c1 = null;
        c2 = null;
        travar = false;
      }
    }

    var abertas = document.querySelectorAll(".revelada").length;
    if (abertas == lista.length) {
      alert("Ganhou!");
    }
  };
}