$(document).ready(function () {

  let pedido = [];

  $(".item button").click(function () {
    let producto = $(this).data("product");
    pedido.push(producto);
    actualizarPedido();
  });

  function actualizarPedido() {
    $("#listaPedido").empty();
    pedido.forEach(item => {
      $("#listaPedido").append(`<li>✔ ${item}</li>`);
    });
  }

  $("#enviarWspp").click(function () {
    if (pedido.length === 0) {
      alert("Agrega productos al pedido");
      return;
    }

    let mensaje = "Hola, quiero hacer el siguiente pedido:%0A%0A";
    pedido.forEach(p => {
      mensaje += "- " + p + "%0A";
    });

    let telefono = "573014389494"; // 👈 CAMBIAR AQUÍ
    let url = `https://wa.me/${telefono}?text=${mensaje}`;

    window.open(url, "_blank");
  });

});