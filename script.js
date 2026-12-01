
/* ===== CONFIGURACIÓN: edita solo este bloque para cambiar datos ===== */
const CONFIG = {
  telefono: "573202524301",                                  // WhatsApp con indicativo de país, sin + ni espacios
  instagramUrl: "https://www.instagram.com/esselme.estetica/",
  mensajeWhatsApp: "Hola, quiero agendar una valoración en Esselme"
};
/* Fotos de ejemplo de pravatar.cc (necesita internet). Para fotos reales, guárdalas en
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
const waBase = `https://wa.me/${CONFIG.telefono}`;
document.getElementById("link-wa").href = `${waBase}?text=${encodeURIComponent(CONFIG.mensajeWhatsApp)}`;
document.getElementById("link-ig").href = CONFIG.instagramUrl;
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
const foto = document.getElementById("cita-foto");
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
  cita.classList.add("sale");
  setTimeout(() => {
    txt.textContent = `“${testimonios[i].texto}”`;
    autor.textContent = testimonios[i].autor;
    foto.src = testimonios[i].foto;
    foto.alt = testimonios[i].autor;
    [...puntos.children].forEach((p, k) => p.classList.toggle("activo", k === i));
    cita.classList.remove("sale");
  }, 300);
}
function reiniciar() { clearInterval(timer); timer = setInterval(() => mostrar(i + 1), 5000); }
document.getElementById("prev").onclick = () => { mostrar(i - 1); reiniciar(); };
document.getElementById("next").onclick = () => { mostrar(i + 1); reiniciar(); };
txt.textContent = `“${testimonios[0].texto}”`; autor.textContent = testimonios[0].autor;
foto.src = testimonios[0].foto; foto.alt = testimonios[0].autor;
puntos.children[0].classList.add("activo");
reiniciar();
 
/* ---- Agenda: calendario para escoger el día ---- */
const MESES_ADELANTE = 3;                       // cuántos meses se pueden reservar
const fmtDia = d => d.toLocaleDateString("es-CO", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
const hoy = new Date(); hoy.setHours(0, 0, 0, 0);
const mesActual = new Date(hoy.getFullYear(), hoy.getMonth(), 1);
let vista = new Date(mesActual), elegido = null;
 
const agBox = document.getElementById("ag-box");
const agMes = document.getElementById("ag-mes");
const agGrid = document.getElementById("ag-grid");
const agSel = document.getElementById("ag-sel");
const agPrev = document.getElementById("ag-prev");
const agNext = document.getElementById("ag-next");
 
function pintarAgenda() {
  agMes.textContent = vista.toLocaleDateString("es-CO", { month: "long", year: "numeric" });
  agPrev.disabled = vista <= mesActual;
  agNext.disabled = vista >= new Date(hoy.getFullYear(), hoy.getMonth() + MESES_ADELANTE, 1);
  agGrid.innerHTML = [..."LMXJVSD"].map(l => `<span class="agenda__sem">${l}</span>`).join("");
 
  const vacios = (vista.getDay() + 6) % 7;      // la semana empieza en lunes
  for (let k = 0; k < vacios; k++) agGrid.appendChild(document.createElement("span"));
 
  const total = new Date(vista.getFullYear(), vista.getMonth() + 1, 0).getDate();
  for (let d = 1; d <= total; d++) {
    const f = new Date(vista.getFullYear(), vista.getMonth(), d);
    const b = document.createElement("button");
    b.type = "button"; b.textContent = d; b.className = "agenda__dia";
    b.disabled = f < hoy || f.getDay() === 0;   // sin días pasados ni domingos
    if (+f === +hoy) b.classList.add("hoy");
    if (elegido && +f === +elegido) b.classList.add("sel");
    b.setAttribute("aria-label", fmtDia(f));
    b.addEventListener("click", () => { elegido = f; agBox.classList.remove("error"); pintarAgenda(); });
    agGrid.appendChild(b);
  }
  agSel.textContent = elegido ? `Día elegido: ${fmtDia(elegido)}` : "Elige un día de lunes a sábado.";
}
agPrev.onclick = () => { vista = new Date(vista.getFullYear(), vista.getMonth() - 1, 1); pintarAgenda(); };
agNext.onclick = () => { vista = new Date(vista.getFullYear(), vista.getMonth() + 1, 1); pintarAgenda(); };
pintarAgenda();
 
/* ---- Formulario: valida y abre WhatsApp con los datos de la cita ---- */
const form = document.getElementById("form");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", e => {
  e.preventDefault();
  let valido = true;
  form.querySelectorAll("[required]").forEach(c => {
    const vacio = !c.value.trim();
    c.classList.toggle("error", vacio);
    if (vacio) valido = false;
  });
  if (!elegido) { agBox.classList.add("error"); valido = false; }
  const correo = form.correo.value.trim();
  if (correo && !/^\S+@\S+\.\S+$/.test(correo)) { form.correo.classList.add("error"); valido = false; }
  else form.correo.classList.remove("error");
 
  msg.className = "form__msg " + (valido ? "ok" : "mal");
  if (!valido) { msg.textContent = "Revisa los campos marcados en rojo y elige un día."; return; }
 
  const partes = [
    `Hola, soy ${form.nombre.value.trim()}. Quiero agendar una valoración en Esselme.`,
    `Día: ${fmtDia(elegido)}`,
    `Franja: ${form.franja.value}`,
    `Teléfono: ${form.telefono.value.trim()}`
  ];
  if (correo) partes.push(`Correo: ${correo}`);
  if (form.mensaje.value.trim()) partes.push(`Mensaje: ${form.mensaje.value.trim()}`);
 
  window.open(`${waBase}?text=${encodeURIComponent(partes.join("\n"))}`, "_blank", "noopener");
  msg.textContent = "Abrimos WhatsApp para que confirmes tu cita. ¡Gracias!";
  form.reset(); elegido = null; pintarAgenda();
});