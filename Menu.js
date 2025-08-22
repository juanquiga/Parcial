// Menu.js

// Inicializar carrito desde localStorage o vacío
let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
// localStorage.getItem("carrito") obtiene el carrito guardado en el navegador
// JSON.parse convierte el string guardado en un array de objetos
// Si no hay carrito guardado, se inicializa como array vacío []

// Capturar todos los botones "Agregar al carrito"
const botones = document.querySelectorAll(".add-to-cart");
// querySelectorAll selecciona todos los elementos con la clase ".add-to-cart"

botones.forEach(boton => {
  // Recorre cada botón y agrega un evento click
  boton.addEventListener("click", () => {

    // Obtener el nombre del producto desde el atributo data-product
    const producto = boton.getAttribute("data-product");

    // Obtener el precio desde el atributo data-price y convertirlo a número
    const precio = parseInt(boton.getAttribute("data-price"));

    // Buscar si el producto ya existe en el carrito
    const item = carrito.find(i => i.producto === producto);

    if (item) {
      item.cantidad++; // Si existe, aumentar la cantidad en 1
    } else {
      carrito.push({ producto, precio, cantidad: 1 }); 
      // Si no existe, agregarlo como un nuevo objeto al carrito
    }

    // Guardar carrito actualizado en localStorage
    localStorage.setItem("carrito", JSON.stringify(carrito));
    // JSON.stringify convierte el array en string para guardarlo

    // Mostrar confirmación rápida al usuario
    alert(`${producto} añadido al carrito ✅`);
  });
});