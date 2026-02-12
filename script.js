const s1 = document.getElementById("screen-1");
const s2 = document.getElementById("screen-2");
const s3 = document.getElementById("screen-3");

const btnYes = document.getElementById("btn-yes");
const btnNo = document.getElementById("btn-no");

const heartsWrap = document.querySelector(".hearts");

function show(screen) {
  [s1, s2, s3].forEach((el) => el.classList.remove("screen--active"));
  screen.classList.add("screen--active");
}

function rand(min, max) {
  return Math.random() * (max - min) + min;
}

/** Corazoncitos animados */
function spawnHeart() {
  const h = document.createElement("div");
  h.className = "heart";
  h.style.left = `${rand(0, 100)}vw`;
  h.style.bottom = `-20px`;
  h.style.animationDuration = `${rand(3.5, 6.5)}s`;
  h.style.opacity = `${rand(0.35, 0.9)}`;
  h.style.transform = `rotate(45deg) scale(${rand(0.7, 1.6)})`;
  heartsWrap.appendChild(h);

  setTimeout(() => h.remove(), 7000);
}
setInterval(spawnHeart, 260);

/** Pantalla 1: tap/click para continuar */
s1.addEventListener("click", () => show(s2), { passive: true });
s1.addEventListener("touchstart", () => show(s2), { passive: true });

/** “Sí meme” -> final */
btnYes.addEventListener("click", () => show(s3));

/**
 * “No memechi” -> se mueve
 * (si quieres que sí deje avanzar a final aunque presione no, cámbialo a show(s3))
 */
function moveNoButton() {
  const parent = btnNo.parentElement;
  const rect = parent.getBoundingClientRect();

  // límites dentro del contenedor
  const pad = 8;
  const maxX = rect.width - btnNo.offsetWidth - pad;
  const maxY = rect.height - btnNo.offsetHeight - pad;

  // si no hay suficiente espacio, no hacemos nada
  if (maxX < 0 || maxY < 0) return;

  btnNo.style.position = "absolute";
  btnNo.style.left = `${rand(pad, maxX)}px`;
  btnNo.style.top = `${rand(pad, maxY)}px`;
}

btnNo.addEventListener("mouseenter", moveNoButton);
btnNo.addEventListener("touchstart", (e) => {
  e.preventDefault();
  moveNoButton();
}, { passive: false });

btnNo.addEventListener("click", (e) => {
  e.preventDefault();
  moveNoButton();
});
