
// ========================================
// CARTA NAVIDEÑA PARA MICHEL ❤️
// ========================================

// FECHA DE APERTURA: 25/12/2026 A LAS 00:00
// HORA DE BOLIVIA (UTC-4)

const fechaApertura = new Date("2026-12-25T04:00:00Z").getTime();

// ========================================
// 1. CONTADOR REGRESIVO
// ========================================

const days = document.getElementById("days");
const hours = document.getElementById("hours");
const minutes = document.getElementById("minutes");
const seconds = document.getElementById("seconds");

const countdownMessage = document.getElementById("countdownMessage");
const openLetterButton = document.getElementById("openLetterButton");
const envelopeMessage = document.getElementById("envelopeMessage");

let cartaDesbloqueada = false;

function actualizarContador() {

    const ahora = Date.now();
    const diferencia = fechaApertura - ahora;

    if (diferencia <= 0) {

        days.textContent = "00";
        hours.textContent = "00";
        minutes.textContent = "00";
        seconds.textContent = "00";

        countdownMessage.textContent =
            "¡Llegó Navidad! Tu regalo está listo. ❤️";

        if (!cartaDesbloqueada) {

            cartaDesbloqueada = true;

            openLetterButton.disabled = false;
            openLetterButton.textContent = "💌 Abrir mi carta";

            envelopeMessage.textContent =
                "¡Llegó el momento! Esta carta es para ti, Michel. ❤️";

        }

        return;
    }

    const dias = Math.floor(diferencia / (1000 * 60 * 60 * 24));
    const horas = Math.floor((diferencia / (1000 * 60 * 60)) % 24);
    const minutos = Math.floor((diferencia / (1000 * 60)) % 60);
    const segundos = Math.floor((diferencia / 1000) % 60);

    days.textContent = String(dias).padStart(2, "0");
    hours.textContent = String(horas).padStart(2, "0");
    minutes.textContent = String(minutos).padStart(2, "0");
    seconds.textContent = String(segundos).padStart(2, "0");
}

actualizarContador();
setInterval(actualizarContador, 1000);


// ========================================
// 2. MÚSICA DE FONDO
// ========================================

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");
const enterButton = document.getElementById("enterButton");

music.volume = 0.45;

async function reproducirMusica() {

    try {

        await music.play();

        musicButton.textContent = "Ⅱ";

        document.getElementById("Last Christmas").textContent =
            "Una canción para ti";

        document.getElementById("Wham!").textContent =
            "Especial para Michel ❤️";

    } catch (error) {

        musicButton.textContent = "▶";

        console.log("No se pudo reproducir la música:", error);

    }
}

// Se activa cuando Michel entra voluntariamente.
enterButton.addEventListener("click", async () => {

    await reproducirMusica();

    document.getElementById("sobre").scrollIntoView({
        behavior: "smooth"
    });

});

musicButton.addEventListener("click", async () => {

    if (music.paused) {

        await reproducirMusica();

    } else {

        music.pause();
        musicButton.textContent = "▶";

    }

});


// ========================================
// 3. ABRIR EL SOBRE
// ========================================

const envelope = document.getElementById("envelope");

openLetterButton.addEventListener("click", () => {

    // Comprobar nuevamente la fecha.
    if (Date.now() < fechaApertura) {

        alert("Todavía no es Navidad. ❤️");
        return;

    }

    envelope.classList.add("opened");

    openLetterButton.textContent = "¡Carta abierta! ❤️";
    openLetterButton.disabled = true;

    setTimeout(() => {

        document.getElementById("carta").classList.remove("hidden");

        document.getElementById("carta").scrollIntoView({
            behavior: "smooth"
        });

    }, 1000);

});


// ========================================
// 4. CORAZONES FLOTANTES
// ========================================

const heartsContainer = document.getElementById("hearts-container");

function crearCorazon() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.textContent = ["❤️", "💕", "💗", "💖"][
        Math.floor(Math.random() * 4)
    ];

    heart.style.left = Math.random() * 100 + "vw";

    heart.style.fontSize = (15 + Math.random() * 20) + "px";

    heart.style.animationDuration = (6 + Math.random() * 5) + "s";

    heartsContainer.appendChild(heart);

    setTimeout(() => heart.remove(), 11000);
}

setInterval(crearCorazon, 1200);


// ========================================
// 5. NIEVE ANIMADA
// ========================================

const snowContainer = document.getElementById("snow-container");

function crearNieve() {

    const snow = document.createElement("div");

    snow.classList.add("snowflake");

    snow.textContent = "❄";

    snow.style.left = Math.random() * 100 + "vw";

    snow.style.fontSize = (10 + Math.random() * 15) + "px";

    snow.style.opacity = Math.random() * 0.7 + 0.3;

    const duration = 5 + Math.random() * 6;

    snow.style.animationDuration = duration + "s";

    snowContainer.appendChild(snow);

    setTimeout(() => snow.remove(), duration * 1000);

}

setInterval(crearNieve, 250);


// ========================================
// 6. ESTRELLAS FUGACES
// ========================================

const starsContainer = document.getElementById("stars-container");

function crearEstrella() {

    const star = document.createElement("div");

    star.classList.add("shooting-star");

    star.style.top = Math.random() * 55 + "vh";

    star.style.left = (35 + Math.random() * 65) + "vw";

    starsContainer.appendChild(star);

    setTimeout(() => star.remove(), 1400);

}

setInterval(crearEstrella, 4500);


// ========================================
// 7. ÁRBOL DE NAVIDAD INTERACTIVO
// ========================================

const lightsButton = document.getElementById("lightsButton");
const christmasTree = document.getElementById("christmasTree");

let lucesEncendidas = false;

lightsButton.addEventListener("click", () => {

    lucesEncendidas = !lucesEncendidas;

    christmasTree.classList.toggle("lit", lucesEncendidas);

    lightsButton.textContent = lucesEncendidas
        ? "🌙 Apagar las luces"
        : "✨ Encender las luces";

});


// ========================================
// 8. BOLA DE NIEVE
// ========================================

// =====================================
// BOLA DE NIEVE INTERACTIVA
// =====================================

const snowGlobe = document.getElementById("snowGlobe");
const globeSnow = document.getElementById("globeSnow");
const globeMessage = document.getElementById("globeMessage");

const mensajesEsfera = [
    "Ojalá pudiera guardar todos los momentos bonitos en una pequeña esfera como esta, para poder revivirlos siempre. ❤️",

    "Si pudiera pedir un deseo esta Navidad, sería seguir compartiendo momentos especiales contigo. 🎄",

    "Así como la nieve llena de magia este pequeño mundo, tú llenas de alegría muchos de mis días. ❄️",

    "No necesito una Navidad perfecta, solo momentos sinceros y personas especiales con quienes compartirla. ❤️",

    "Que nunca te falten motivos para sonreír, sueños por cumplir y alguien que te recuerde lo maravillosa que eres. ✨"
];

let contadorMensajes = 0;

if (snowGlobe && globeSnow && globeMessage) {

    snowGlobe.addEventListener("click", () => {

        // Reiniciar animación de movimiento
        snowGlobe.classList.remove("is-shaking");

        void snowGlobe.offsetWidth;

        snowGlobe.classList.add("is-shaking");

        // Crear nieve y destellos dentro de la esfera
        const simbolos = ["❄", "❄", "✦", "✨", "♥"];

        for (let i = 0; i < 35; i++) {

            const particula = document.createElement("span");

            particula.classList.add("globe-particle");

            particula.textContent =
                simbolos[Math.floor(Math.random() * simbolos.length)];

            particula.style.setProperty(
                "--left",
                Math.random() * 95 + "%"
            );

            particula.style.setProperty(
                "--size",
                (Math.random() * 10 + 7) + "px"
            );

            particula.style.setProperty(
                "--duration",
                (Math.random() * 1.5 + 1.5) + "s"
            );

            particula.style.setProperty(
                "--delay",
                (Math.random() * 0.5) + "s"
            );

            particula.style.setProperty(
                "--drift",
                (Math.random() * 70 - 35) + "px"
            );

            globeSnow.appendChild(particula);

            // Eliminar cada partícula al terminar su animación
            particula.addEventListener("animationend", () => {
                particula.remove();
            });
        }

        // Mostrar un mensaje romántico diferente
        globeMessage.classList.remove("show-message");
        globeMessage.style.opacity = "0";

        setTimeout(() => {

            globeMessage.textContent =
                mensajesEsfera[contadorMensajes];

            globeMessage.style.opacity = "1";
            globeMessage.classList.add("show-message");

            contadorMensajes++;

            // Volver al primer mensaje cuando termine la lista
            if (contadorMensajes >= mensajesEsfera.length) {
                contadorMensajes = 0;
            }

        }, 500);

    });
}


// ========================================
// 9. ABRAZO VIRTUAL
// ========================================

const hugButton = document.getElementById("hugButton");
const hugEmoji = document.getElementById("hugEmoji");
const hugMessage = document.getElementById("hugMessage");

hugButton.addEventListener("click", () => {

    hugEmoji.classList.add("hugging");

    hugEmoji.textContent = "🤗❤️";

    hugMessage.textContent =
        "¡Un abrazo enorme para ti, Michel! Aunque estemos lejos, te mando todo mi cariño. ❤️";

    setTimeout(() => {

        hugEmoji.classList.remove("hugging");

    }, 1000);

});


// ========================================
// 10. REGALO FINAL
// ========================================

const giftButton = document.getElementById("giftButton");
const giftBox = document.getElementById("giftBox");
const giftMessage = document.getElementById("giftMessage");

giftButton.addEventListener("click", () => {

    giftBox.classList.add("opened");

    giftButton.textContent = "¡Regalo descubierto! ❤️";

    giftMessage.classList.remove("hidden");

    giftButton.disabled = true;

    giftMessage.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });

});
// DESBLOQUEO COMPLETO DEL REGALO
const contenidoRegalo = document.getElementById("contenidoRegalo");

function verificarDesbloqueoTotal() {
    const ahora = Date.now();

    if (ahora >= fechaApertura) {
        document.body.classList.add("regalo-desbloqueado");

        clearInterval(intervaloDesbloqueo);
    }
}

// Comprobar al entrar
verificarDesbloqueoTotal();

// Comprobar cada segundo
const intervaloDesbloqueo = setInterval(
    verificarDesbloqueoTotal,
    1000
);

/* ==================================
   MENSAJES DIARIOS PARA MICHEL
================================== */

const mensajesDiarios = {
    "2026-12-13": "Hoy arranca la cuenta regresiva a Navidad y quiero que sepas algo: sin importar cómo haya ido la semana o qué tan pesado esté todo, aquí estoy contigo. Respira profundo, vamos un día a la vez ❤️",

    "2026-12-14": "Cada día que pasa estamos más cerca de descansar un poco y disfrutar las fiestas. Hoy te mando toda mi energía buena para que el día se te haga ligero. 🥰",

    "2026-12-15": "Si hoy sientes que tienes demasiadas cosas en la cabeza, no tienes que resolverlas todas en un segundo. Haz lo que puedas hoy y déjame acompañarte en el resto. 💗",

    "2026-12-16": "Admiro mucho tu esfuerzo y lo dedicada que eres, incluso cuando estás cansada. No te exijas perfección todos los días; yo ya te veo increíble tal como eres. 🤗",

    "2026-12-17": "Hoy es mi cumpleaños, realmente quiero estar contigo el dia de hoy, tu eres el mejor regalo que podria recibir. 🎁",

    "2026-12-18": "Cerramos la semana con este viernes y quiero recordarte que estoy orgulloso de ti. Gracias por seguir adelante incluso en los días en que cuesta más. ❤️",

    "2026-12-19": "Sabado, dia de descaanso, al menos que vayas a trabjar jsjs, el dia de quiero que la pases bien si, habra dificultades lose, pero yo te conozco amor, siempre sacaras una sonrisa. ✨",

    "2026-12-20": "Si este cierre de año trae emociones mezcladas o nostalgia, no tienes que cargarlo sola. Aquí tienes un espacio seguro para sentir lo que necesites.Quiero seguir creando recuerdos contigo. 📸",

    "2026-12-21": "Gracias por ser parte de mi vida y por hacer mis días mejores. Hoy solo quería recordarte lo importante que eres para mí. 🎄",

    "2026-12-22": "Ya falta muy poquito para Navidad. Pase lo que pase en estos días, mi apoyo contigo es constante: en tus días buenos, en los grises y en los de mucho ajetreo. Por que cada día encuentro una razón más para quererte. 💕",

    "2026-12-23": "Te amo, Te amo, Te amo, Te amo, Te amo, Te amo .... no me cansare de decirlo amor jsjsj 🎁",

    "2026-12-24": "Mañana tendrás tu regalo. Pero recuerda que tú ya eres uno de los míos. Ojalá esta noche te traiga calma, alegría y momentos bonitos. Te abrazo a la distancia, y te acompaño con todo mi cariño.. ❤️",

    "2026-12-25": "¡Feliz Navidad Amor !!! ❤️ Ahora sí, llegó el momento de descubrir todo lo que preparé para ti."
};

function obtenerFechaBolivia() {
    const partes = new Intl.DateTimeFormat("en-CA", {
        timeZone: "America/La_Paz",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(new Date());

    const obtener = tipo =>
        partes.find(parte => parte.type === tipo).value;

    return `${obtener("year")}-${obtener("month")}-${obtener("day")}`;
}

function actualizarMensajeDiario() {
    const fecha = obtenerFechaBolivia();

    const seccion = document.getElementById("dailySection");
    const fechaTexto = document.getElementById("dailyDate");
    const mensajeTexto = document.getElementById("dailyMessage");
    const contador = document.getElementById("dailyCounter");

    if (!seccion || !fechaTexto || !mensajeTexto || !contador) {
        return;
    }

    const inicio = "2026-12-13";
    const final = "2026-12-25";

    if (fecha < inicio) {
        fechaTexto.textContent = "Muy pronto...";
        mensajeTexto.textContent =
            "Tengo una pequeña sorpresa preparada para ti. ❤️";
        contador.textContent = "Espera un poquito...";
        return;
    }

    if (fecha > final) {
        seccion.style.display = "none";
        return;
    }

    const mensaje = mensajesDiarios[fecha];

    const dia = Number(fecha.slice(-2));

    fechaTexto.textContent = `Día ${dia} · ${dia} de diciembre`;

    mensajeTexto.textContent = mensaje;

    if (fecha === final) {
        contador.textContent = "¡Llegó Navidad! Tu regalo está desbloqueado. 🎄";
    } else {
        contador.textContent =
            `Faltan ${25 - dia} días para Navidad. ❤️`;
    }
}

// Mostrar el mensaje correspondiente
actualizarMensajeDiario();

// Actualizar por si la página permanece abierta
setInterval(actualizarMensajeDiario, 60000);
