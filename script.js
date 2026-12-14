let cartaEscrita = false;
let experienciaIniciada = false;

let transicionMusical = null;
let musicaActual = null;

const reducirMovimiento = window.matchMedia(
  "(prefers-reduced-motion: reduce)"
);


// CARTA COMPLETA

const cartaCompleta = `Para mi churona favorita. ❤️

Anto, si pudieras entrar por un instante en mis pensamientos, entenderías que no existen palabras suficientes para expresar todo lo que siento por ti.

Y es que hay sentimientos tan grandes que las palabras terminan quedándose pequeñas.

Han pasado ocho meses desde que te conocí, y aunque la primera vez las cosas no pudieron darse como yo hubiera querido, mis sentimientos por ti nunca desaparecieron.

Siempre estuve enamorado de ti, incluso cuando no sabía si algún día tendría la oportunidad de estar a tu lado.

Durante estos ocho meses he conocido tu manera de ser, tu forma de pensar, tus ocurrencias, tu carácter y todas esas pequeñas cosas que te hacen diferente a los demás.

Y precisamente por eso sigo enamorado de ti. Porque no solamente me enamoré de lo hermosa que eres, sino también de la persona que eres.

Me encantan tus ojitos, tu sonrisa, tus churitos y esa manera tan tuya de hacer que termine sonriendo sin darme cuenta.

No sabes cuántas veces he pensado en ti, cuántas veces imaginé estar a tu lado y cuántas veces deseé que la vida nos diera otra oportunidad.

Y ahora que existe esa posibilidad, quiero hacer las cosas bien contigo.

Déjame ser el hombre que te ame bonito, el que te dé los buenos días y las buenas noches, el que te recuerde lo hermosa que eres incluso cuando tú misma no puedas verlo.

Déjame ser el hombre que se preocupe por saber cómo estás, cómo te fue en tu día, si llegaste bien a casa y si hay algo que pueda hacer para alegrarte.

Déjame ser quien escuche tus problemas, quien cuide tu corazón y quien encuentre la felicidad en verte sonreír.

Quiero estar presente en tus mejores momentos, pero, sobre todo, en aquellos días en los que sientas que nada está bien.

Quiero abrazarte cuando las palabras sobren y acompañarte cuando necesites a alguien a tu lado.

Quiero apoyar tus sueños, celebrar tus logros y compartir contigo cada una de esas pequeñas cosas que terminan convirtiéndose en grandes recuerdos.

No quiero llenarte de promesas bonitas. Quiero demostrarte con hechos que mis sentimientos son sinceros.

Quiero que nunca tengas que preguntarte cuánto me importas ni dudar del amor que siento por ti.

No te prometo una historia perfecta, porque sé que ninguno de los dos lo es. Pero sí quiero una historia en la que exista amor, respeto, confianza, comunicación y ganas de hacer las cosas bien.

Quiero que podamos reírnos de cualquier tontería, salir juntos, compartir nuestros días, tener conversaciones hasta tarde y crear recuerdos que algún día podamos mirar con una sonrisa.

Quiero esos abrazos que duren un poquito más de lo normal, esas miradas que dicen más que mil palabras y esos momentos en los que no necesitemos nada más que estar juntos.

Qué bonito sería algún día despertar y que tus ojitos fueran lo primero que pudiera ver.

Qué bonito sería poder llamarte mi amor y demostrarte todos los días lo especial que eres para mí.

Le pido a Dios que nos permita compartir muchos momentos, que bendiga nuestros caminos y que nos dé la sabiduría necesaria para construir algo bonito juntos.

Y si alguien me preguntara si valió la pena esperar tanto por ti, respondería que sí.

Porque incluso sin saber si algún día tendríamos otra oportunidad, mi corazón nunca dejó de elegirte.

Todavía no tenemos nuestra primera fotografía juntos, pero sueño con el día en que podamos tomarla y que sea el primero de tantos recuerdos a tu lado.

Ojalá algún día podamos volver a leer esta carta, abrazarnos y sonreír al recordar cómo comenzó nuestra historia.

Anto, no quiero que esta carta sea solamente un conjunto de palabras bonitas. Quiero que sea el comienzo de todas las cosas que espero demostrarte con el tiempo.

Te amo, Anto.

Y si tuviera que volver a esperar otros ocho meses para tener la oportunidad de estar contigo, lo haría.

Porque hay personas por las que vale la pena esperar, y para mí, tú eres esa persona.

Déjame demostrarte con el tiempo todo aquello que hoy mi corazón siente y que mis palabras no consiguen explicar.

Quiero amarte.
Quiero cuidarte.
Quiero respetarte.
Quiero apoyarte.
Quiero verte cumplir tus sueños.
Quiero compartir contigo mis alegrías.
Quiero construir algo bonito contigo.

Porque después de ocho meses, entre tantos pensamientos, tantos sentimientos y tantos momentos que imaginé...

Sigues siendo tú.

Tú, mi churona favorita.
Tú, la niña de los ojitos hermosos.
Tú, la persona que tanto esperé.
Tú, la persona con la que quiero intentarlo de verdad.

Te amo muchísimo, mi Anto hermosa. ❤️

Con amor, Josué.`;



// CONTROL DE MÚSICA

function cambiarMusica(id, volumen = 0.45) {

  const nueva = document.getElementById(id);

  if (!nueva) {
    console.error("No se encontró el audio:", id);
    return;
  }

  if (musicaActual === id && !nueva.paused) {
    return;
  }

  clearInterval(transicionMusical);

  const canciones = [
    "musicaCarta",
    "musicaOjitos",
    "musicaFinal"
  ];

  canciones.forEach(nombre => {

    const audio = document.getElementById(nombre);

    if (audio && nombre !== id) {

      audio.pause();

      audio.currentTime = 0;

    }

  });

  nueva.currentTime = 0;

  nueva.volume = 0.05;

  musicaActual = id;

  nueva.play().then(() => {

    if (musicaActual !== id) {
      nueva.pause();
      return;
    }

    transicionMusical = setInterval(() => {

      if (musicaActual !== id) {

        clearInterval(transicionMusical);

        return;

      }

      nueva.volume = Math.min(
        volumen,
        nueva.volume + 0.05
      );

      if (nueva.volume >= volumen) {

        clearInterval(transicionMusical);

      }

    }, 120);

  }).catch(error => {

    console.error(
      "Error al reproducir la música:",
      error
    );

  });
}



// DETENER MÚSICA

function detenerMusica() {

  clearInterval(transicionMusical);

  musicaActual = null;

  [
    "musicaCarta",
    "musicaOjitos",
    "musicaFinal"
  ].forEach(id => {

    const audio = document.getElementById(id);

    if (audio) {

      audio.pause();

      audio.currentTime = 0;

    }

  });
}



// INICIAR EXPERIENCIA
// AMOR DEL BUENO

function iniciarExperiencia() {

  if (experienciaIniciada) return;

  experienciaIniciada = true;

  cambiarMusica("musicaCarta", 0.45);

  abrirSobre();
}



// ABRIR SOBRE

function abrirSobre() {

  const sobre = document.querySelector(".sobre");

  sobre.classList.add("abierto");

  lanzarPetalos(30);

  setTimeout(() => {

    if (!cartaEscrita) {

      cartaEscrita = true;

      const texto =
        document.getElementById("textoCarta");

      texto.textContent = cartaCompleta;

      texto.style.whiteSpace = "pre-wrap";

      document.getElementById("continuarFinal")
        .classList.remove("oculto");

    }

    mostrarPantalla("carta");

    lanzarPetalos(25);

  }, reducirMovimiento.matches ? 0 : 1400);
}



// GALERÍA DE ANTO
// ALOH ALOH

function irAOjitos() {

  mostrarPantalla("ojitos");

  cambiarMusica("musicaOjitos", 0.45);

  lanzarPetalos(35);
}



// PREGUNTA FINAL
// COMO TÚ

function irAlFinal() {

  mostrarPantalla("final");

  cambiarMusica("musicaFinal", 0.45);

  lanzarPetalos(25);
}



// CAMBIAR DE PANTALLA

function mostrarPantalla(id) {

  const destino = document.getElementById(id);

  if (!destino) {

    console.error("No existe la pantalla:", id);

    return;

  }

  document.querySelectorAll(".pantalla")
    .forEach(pantalla => {

      pantalla.classList.remove("activa");

    });

  destino.classList.add("activa");

  window.scrollTo(0, 0);
}



// RESPUESTA SÍ

function respuestaSi() {

  if (navigator.vibrate) {

    navigator.vibrate([200, 100, 200]);

  }

  document.getElementById("overlaySi")
    .classList.remove("oculto");

  document.getElementById("mensajeSi")
    .classList.remove("oculto");

  document.getElementById("mensajeNo")
    .classList.add("oculto");

  cambiarMusica("musicaFinal", 0.45);

  reproducirSonido("sonidoFeliz");

  document.getElementById("textoSi")
    .textContent = `No sabes lo feliz que me hace saber que tú también quieres intentarlo.

Después de ocho meses, por fin tenemos la oportunidad de escribir esa historia que tantas veces imaginé.

Hagamos las cosas bonito, mi amor. Sin prisas, con paciencia, confianza, respeto y muchísimo amor.

Quiero que esta vez podamos vivir todos esos momentos que antes solamente existían en mis pensamientos.

Gracias por darme esta oportunidad, mi Anto hermosa.

Que esta vez sea diferente.
Que esta vez sea bonito.
Que esta vez sea nuestra historia.

Te amo, mi churona favorita. ❤️`;

  lanzarPetalos(65);

  crearFuegosArtificiales();

  document.getElementById("mensajeSi")
    .scrollIntoView({

      behavior: reducirMovimiento.matches
        ? "auto"
        : "smooth",

      block: "start"

    });
}



// RESPUESTA NO

function respuestaNo() {

  document.getElementById("overlaySi")
    .classList.add("oculto");

  document.getElementById("mensajeSi")
    .classList.add("oculto");

  document.getElementById("mensajeNo")
    .classList.remove("oculto");

  detenerMusica();

  reproducirSonido("sonidoTriste");

  document.getElementById("textoNo")
    .textContent =
      "Gracias por tomarte el tiempo de leer todo lo que siento por ti. Hice esta carta con mucho amor y sinceridad. Respeto tu decisión y agradezco todos los momentos que hemos compartido, Anto. 🤍";

  document.getElementById("mensajeNo")
    .scrollIntoView({

      behavior: reducirMovimiento.matches
        ? "auto"
        : "smooth",

      block: "start"

    });
}



// EFECTOS DE SONIDO

function reproducirSonido(id) {

  const sonido = document.getElementById(id);

  if (!sonido) return;

  ["sonidoFeliz", "sonidoTriste"]
    .forEach(nombre => {

      const efecto =
        document.getElementById(nombre);

      if (efecto) {

        efecto.pause();

        efecto.currentTime = 0;

      }

    });

  sonido.volume = 0.70;

  sonido.play().catch(error => {

    console.error(
      "Error en el efecto de sonido:",
      error
    );

  });
}



// LANZAR PÉTALOS

function lanzarPetalos(cantidad) {

  if (reducirMovimiento.matches) return;

  for (let i = 0; i < cantidad; i++) {

    setTimeout(() => {

      crearPetalo();

    }, i * 90);

  }
}



// CREAR PÉTALOS

function crearPetalo() {

  if (reducirMovimiento.matches) return;

  const petalo =
    document.createElement("div");

  petalo.classList.add("petalo");

  petalo.style.left =
    Math.random() * 100 + "vw";

  petalo.style.animationDuration =
    Math.random() * 3 + 4 + "s";

  document.body.appendChild(petalo);

  setTimeout(() => {

    petalo.remove();

  }, 7500);
}



// FUEGOS ARTIFICIALES

function crearFuegosArtificiales() {

  if (reducirMovimiento.matches) return;

  const colores = [

    "#ff4f9a",
    "#ffd700",
    "#ffffff",
    "#00e1ff",
    "#ff7b00",
    "#a855f7"

  ];

  for (let e = 0; e < 8; e++) {

    setTimeout(() => {

      const centroX =
        Math.random() * window.innerWidth;

      const centroY =
        Math.random() *
        (window.innerHeight * 0.5);

      for (let i = 0; i < 60; i++) {

        const fuego =
          document.createElement("div");

        fuego.classList.add("fuego");

        fuego.style.left =
          centroX + "px";

        fuego.style.top =
          centroY + "px";

        const color =
          colores[
            Math.floor(
              Math.random() * colores.length
            )
          ];

        fuego.style.background = color;

        fuego.style.color = color;

        const angulo =
          Math.random() * Math.PI * 2;

        const distancia =
          Math.random() * 220 + 80;

        fuego.style.setProperty(

          "--x",

          Math.cos(angulo) *
          distancia + "px"

        );

        fuego.style.setProperty(

          "--y",

          Math.sin(angulo) *
          distancia + "px"

        );

        document.body.appendChild(fuego);

        setTimeout(() => {

          fuego.remove();

        }, 1600);

      }

    }, e * 500);

  }
}



// PÉTALOS PERMANENTES

setInterval(() => {

  if (!document.hidden) {

    crearPetalo();

  }

}, 1200);
