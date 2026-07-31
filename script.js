const contenedor = document.querySelector(".contenedor");
const boton = document.getElementById("btnComenzar");

const carta = `Feliz Día de la Novia, mi amor.

Si estás leyendo esto, significa que llegaste hasta aquí... y eso me hace muy feliz.

Hoy no quería darte un regalo comprado. Quería regalarte algo que existiera solamente para ti. Por eso decidí hacer esta pequeña página con todo mi amor.

Quiero que sepas que te amo con todo mi corazón. Eres la mujer más hermosa de este mundo y cada día le doy gracias a Dios por haberte puesto en mi camino.

Extraño tus abrazos, tu olor, tu voz, tu sonrisa y todos esos momentos que compartimos juntos.

Quiero absolutamente todo contigo. Quiero caminar de tu mano, apoyarte en cada paso y construir una vida llena de amor a tu lado.

Espero que muy pronto podamos estar juntos otra vez, abrazarnos y seguir escribiendo nuestra historia.

Nunca olvides que eres el amor de mi vida.

Con todo mi amor,

Carlos.`;

boton.addEventListener("click", comenzar);

function comenzar() {

    contenedor.innerHTML = `
        <h1>🤍 Preparando tu sorpresa 🤍</h1>

        <p>
            Analizando recuerdos...
            <br><br>
            Buscando a la mujer más especial...
        </p>

        <div class="barra">
            <div class="progreso" id="progreso"></div>
        </div>

        <h2 id="porcentaje">0%</h2>
    `;

    let progreso = 0;

    const barra = document.getElementById("progreso");
    const porcentaje = document.getElementById("porcentaje");
    const intervalo = setInterval(() => {

    progreso++;

    barra.style.width = progreso + "%";
    porcentaje.textContent = progreso + "%";

    if (progreso >= 100) {

        clearInterval(intervalo);

        setTimeout(() => {

            mostrarCarta();

        }, 800);

    }

}, 35);

}

function mostrarCarta() {

    contenedor.innerHTML = `
        <h1>💌 Una carta para ti</h1>

        <div class="carta">
            <p id="textoCarta"></p>
        </div>

        <button id="btnFinal" style="display:none;">
    🤍 Para El Amor De Mi Vida 
</button>
    `;

    const destino = document.getElementById("textoCarta");

    let indice = 0;

    const escribir = setInterval(() => {

        destino.innerHTML += carta.charAt(indice);

        indice++;

        if (indice >= carta.length) {

            clearInterval(escribir);

            document.getElementById("btnFinal").style.display = "inline-block";

        }

    }, 25);

}
// Corazones flotando
setInterval(() => {

    const corazon = document.createElement("div");

    corazon.innerHTML = "🤍";

    corazon.style.position = "fixed";
    corazon.style.left = Math.random() * 100 + "vw";
    corazon.style.top = "100vh";
    corazon.style.fontSize = (20 + Math.random() * 25) + "px";
    corazon.style.opacity = "0.8";
    corazon.style.pointerEvents = "none";
    corazon.style.transition = "transform 6s linear, opacity 6s linear";
    corazon.style.zIndex = "9999";

    document.body.appendChild(corazon);

    requestAnimationFrame(() => {
        corazon.style.transform = "translateY(-120vh)";
        corazon.style.opacity = "0";
    });

    setTimeout(() => {
        corazon.remove();
    }, 6000);

}, 500);