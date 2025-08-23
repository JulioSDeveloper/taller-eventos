// Evento del div
document.getElementById("contenedor").addEventListener("click", () => {
  alert("Hola! Soy el div");
});

// Evento del botón con stopPropagation
document.getElementById("btnSaludar").addEventListener("click", (event) => {
  event.stopPropagation(); // Evita que el click suba al div
  alert("Hola! Soy el botón");
});
