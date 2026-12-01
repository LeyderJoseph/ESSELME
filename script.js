/* ===== CONFIGURACIÓN: edita solo este bloque para cambiar datos ===== */
const CONFIG = {
  telefono: "3202524301",                       // número sin espacios
  instagramUrl: "https://www.instagram.com/",   // ← pega aquí el link de Instagram
  instagramTexto: "@esselme",                   // ← texto que se ve del Instagram
  mensajeWhatsApp: "Hola, quiero agendar una valoración en Esselme"
};
/* cada cliente ahora tiene foto y nombre.
   Las fotos de ejemplo vienen de pravatar.cc (necesita internet). El número después de
   "img=" cambia la cara (prueba del 1 al 70). Para usar fotos reales, guárdalas en
   img/clientes/ y escribe la ruta, por ejemplo "img/clientes/natalia.jpg". */
const testimonios = [
  { texto: "Me atendieron con mucha calidez y mi piel luce increíble. Me explicaron cada paso del tratamiento.",
    autor: "Natalia Rojas · Limpieza facial profunda", foto: "https://i.pravatar.cc/200?img=5" },
  { texto: "Un espacio tranquilo y muy profesional. Salí relajada y con la piel renovada, volvería sin dudarlo.",
    autor: "Camila Duarte · Hidratación facial", foto: "https://i.pravatar.cc/200?img=47" },
  { texto: "Por fin encontré un lugar que me asesora con honestidad y no me vende de más.",
    autor: "Valentina Pérez · Tratamiento antimanchas", foto: "https://i.pravatar.cc/200?img=44" },
  { texto: "Llevo tres sesiones y ya noto el cambio. Se nota que saben lo que hacen.",
    autor: "Laura Mendoza · Plan de rejuvenecimiento", foto: "https://i.pravatar.cc/200?img=32" }
];

/* ---- Datos de contacto ---- */
document.getElementById("link-tel").href =
  `https://wa.me/57${CONFIG.telefono}?text=${encodeURIComponent(CONFIG.mensajeWhatsApp)}`;
const ig = document.getElementById("link-ig");
ig.href = CONFIG.instagramUrl; ig.textContent = CONFIG.instagramTexto;
document.getElementById("anio").textContent = new Date().getFullYear();

/* ---- Menú móvil ---- */
const toggle = document.querySelector(".nav__toggle");
const links = document.querySelector(".nav__links");
toggle.addEventListener("click", () => {
  const abierto = links.classList.toggle("abierto");
  toggle.setAttribute("aria-expanded", abierto);
});
links.addEventListener("click", () => links.classList.remove("abierto"));

/* ---- Carrusel automático de testimonios ---- */
const cita = document.querySelector(".carrusel__cita");
const txt = document.getElementById("cita-texto");
const autor = document.getElementById("cita-autor");
const foto = document.getElementById("cita-foto");   // Profesor: referencia al <img> nuevo
const puntos = document.getElementById("puntos");
let i = 0, timer;

testimonios.forEach((_, n) => {
  const b = document.createElement("button");
  b.setAttribute("aria-label", `Opinión ${n + 1}`);
  b.addEventListener("click", () => { mostrar(n); reiniciar(); });
  puntos.appendChild(b);
});

function mostrar(n) {
  i = (n + testimonios.length) % testimonios.length;
  cita.classList.add("sale");                 // desvanece
  setTimeout(() => {
    txt.textContent = `“${testimonios[i].texto}”`;
    autor.textContent = testimonios[i].autor;
        foto.src = testimonios[i].foto;                  // cambia la cara
    foto.alt = testimonios[i].autor;                 // texto alternativo (accesibilidad)
    [...puntos.children].forEach((p, k) => p.classList.toggle("activo", k === i));
    cita.classList.remove("sale");            // reaparece
  }, 300);
}
function reiniciar() { clearInterval(timer); timer = setInterval(() => mostrar(i + 1), 5000); }
document.getElementById("prev").onclick = () => { mostrar(i - 1); reiniciar(); };
document.getElementById("next").onclick = () => { mostrar(i + 1); reiniciar(); };
txt.textContent = `“${testimonios[0].texto}”`; autor.textContent = testimonios[0].autor;
foto.src = testimonios[0].foto; foto.alt = testimonios[0].autor;
puntos.children[0].classList.add("activo");
reiniciar();

/* ---- Formulario: valida y confirma, sin redirigir ---- */
const form = document.getElementById("form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", e => {
  e.preventDefault();                         // evita recargar/redirigir
  let valido = true;
  form.querySelectorAll("[required]").forEach(c => {
    const vacio = !c.value.trim();
    c.classList.toggle("error", vacio);
    if (vacio) valido = false;
  });
  const correo = form.correo.value.trim();
  if (correo && !/^\S+@\S+\.\S+$/.test(correo)) { form.correo.classList.add("error"); valido = false; }
  else form.correo.classList.remove("error");

  msg.className = "form__msg " + (valido ? "ok" : "mal");
  if (!valido) { msg.textContent = "Revisa los campos marcados en rojo."; return; }
  msg.textContent = "¡Gracias! Recibimos tu mensaje y te contactaremos pronto.";
  form.reset();
  // AQUÍ, más adelante, conectas el envío real (fetch a tu servidor, Formspree, etc.)
});
