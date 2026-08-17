// Mostrar mensaje de bienvenida al cargar la página
window.onload = function() {
  alert("¡Bienvenido al mundo de Spiderman!");
};

// Botón sorpresa: mostrar frases inspiradoras de Spiderman
const frases = [
  "Un gran poder conlleva una gran responsabilidad.",
  "Incluso los héroes cometen errores, lo importante es aprender de ellos.",
  "La esperanza es lo que nos mantiene luchando.",
  "Nunca subestimes el poder de la bondad."
];

function mostrarFrase() {
  const indice = Math.floor(Math.random() * frases.length);
  alert(frases[indice]);
}

// Crear dinámicamente un botón en la sección de aprendizaje
const seccionAprendizaje = document.getElementById("aprendizaje");
const boton = document.createElement("button");
boton.textContent = "Frase de Spiderman";
boton.style.padding = "10px 20px";
boton.style.backgroundColor = "#b30000";
boton.style.color = "white";
boton.style.border = "none";
boton.style.cursor = "pointer";
boton.style.marginTop = "20px";
boton.onclick = mostrarFrase;
seccionAprendizaje.appendChild(boton);

// Animación al hacer scroll: resaltar secciones
const secciones = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  secciones.forEach(sec => {
    const rect = sec.getBoundingClientRect();
    if (rect.top >= 0 && rect.top <= window.innerHeight / 2) {
      sec.style.transition = "transform 0.5s, box-shadow 0.5s";
      sec.style.transform = "scale(1.02)";
      sec.style.boxShadow = "0 0 20px rgba(255,0,0,0.7)";
    } else {
      sec.style.transform = "scale(1)";
      sec.style.boxShadow = "none";
    }
  });
});
