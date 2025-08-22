// Recupera el carrito desde localStorage o inicializa vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
// JSON.parse convierte el string guardado en un array de objetos
// Si no hay carrito guardado, se crea un array vacío []

// Al cargar la página, sincronizamos cantidades visibles
window.onload = function () {
  // Si el carrito está vacío, aseguramos que haya un array en localStorage
  if (!carrito.length) {
    localStorage.setItem("carrito", JSON.stringify([]));
  }

  // Recorre cada producto en el carrito
  carrito.forEach(item => {
    let id = normalizarNombre(item.producto); // Normaliza el nombre para usarlo como ID
    let span = document.getElementById(id); // Busca el <span> correspondiente en el HTML
    if (span) {
      span.innerText = item.cantidad; // Actualiza la cantidad visible
    }
  });
};

// Función para aumentar o disminuir la cantidad de un producto
function cambiarCantidad(id, valor) {
  let span = document.getElementById(id); // Captura el <span> del producto
  let cantidad = parseInt(span.innerText) + valor; // Suma o resta la cantidad
  if (cantidad < 0) cantidad = 0; // Evita números negativos
  span.innerText = cantidad; // Actualiza visualmente

  // Actualiza el carrito en localStorage
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
  let producto = carrito.find(p => normalizarNombre(p.producto) === id);

  if (producto) {
    producto.cantidad = cantidad; // Si ya existe, actualiza la cantidad
  } else {
    carrito.push({ producto: id, cantidad: cantidad }); // Si no existe, lo agrega
  }

  // Limpieza: elimina productos con cantidad 0
  carrito = carrito.filter(p => p.cantidad > 0);

  // Guarda los cambios en localStorage
  localStorage.setItem("carrito", JSON.stringify(carrito));
}

// Función para finalizar la compra y mostrar el resumen
function finalizarCompra() {
  let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

  carrito = carrito.filter(p => p.cantidad > 0); // Elimina productos con 0

  if (carrito.length === 0) { // Si no hay productos
    alert("Tu carrito está vacío 🛒");
    return;
  }

  let resumen = "🧾 Factura de compra:\n\n";
  // Precios fijos en pesos colombianos (COP)
  let precios = { chips: 5500, redvelvet: 6000, mm: 5800, oreo: 6200 };
  let total = 0;

  // Recorre cada producto y calcula subtotal
  carrito.forEach(item => {
    let id = normalizarNombre(item.producto); // Normaliza el nombre para usarlo como clave
    let precioUnitario = precios[id] || 0; // Precio por unidad
    let subtotal = precioUnitario * item.cantidad; // Subtotal
    total += subtotal; // Acumula total

    resumen += `${id} x${item.cantidad} = $${subtotal.toLocaleString("es-CO")}\n`; // Añade línea al resumen
  });

  resumen += `\n💰 Total a pagar: $${total.toLocaleString("es-CO")} COP`; // Total

  alert(resumen); // Muestra la factura
}

// Función para normalizar nombres (eliminar espacios, &, caracteres especiales)
function normalizarNombre(nombre) {
  return nombre.toLowerCase()
    .replace(/\s/g, "") // Quitar espacios
    .replace("&", "")   // Quitar &
    .replace(/\W/g, ""); // Quitar caracteres no alfanuméricos
}

// Función para vaciar todo el carrito
function vaciarCarrito() {
  carrito = []; // Vacía carrito en memoria
  localStorage.setItem("carrito", JSON.stringify(carrito)); // Limpia localStorage

  // Reinicia contadores en el HTML
  document.querySelectorAll(".cantidad span").forEach(span => {
    span.innerText = 0;
  });

  alert("✅ Carrito vaciado correctamente"); // Mensaje de confirmación
}

