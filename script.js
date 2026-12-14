let cartaEscrita = false;
let siEscrito = false;
let noEscrito = false;
let experienciaIniciada = false;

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


// INICIAR EXPERIENCIA

function iniciarExperiencia() {

  if (experienciaIniciada) return;

  experienciaIniciada = true;

  iniciarMusicaCarta();
  abrirSobre();
}


// MÚSICA DE LA CARTA

function iniciarMusicaCarta() {

  const instrumental = document.getElementById("musicaCarta");
  const comoTu = document.getElementById("musicaFinal");

  comoTu.pause();
  comoTu.currentTime = 0;

  instrumental.volume = 0.32;

  instrumental.play().catch(() => {});
}


// MÚSICA DEL FINAL

function iniciarMusicaFinal() {

  const instrumental = document.getElementById("musicaCarta");
  const comoTu = document.getElementById("musicaFinal");

  apagarAudioSuave(instrumental, () => {

    comoTu.currentTime = 0;
    comoTu.volume = 0.38;

    comoTu.play().catch(() => {});

  });
}


// ABRIR SOBRE Y MOSTRAR CARTA COMPLETA

function abrirSobre() {

  const sobre = document.querySelector(".sobre");

  sobre.classList.add("abierto");

  lanzarPetalos(30);

  setTimeout(() => {

    mostrarPantalla("carta");

    if (!cartaEscrita) {

      cartaEscrita = true;

      const texto = document.getElementById("textoCarta");

      texto.textContent = cartaCompleta;

      texto.style.whiteSpace = "pre-wrap";

      const caja = texto.closest(".texto-carta");

      if (caja) {
        caja.scrollTop = 0;
      }

      texto.animate(
        [
          { opacity: 0 },
          { opacity: 1 }
        ],
        {
          duration: 1500,
          fill: "forwards"
        }
      );

      document.getElementById("continuarFinal")
        .classList.remove("oculto");

      lanzarPetalos(30);

    }

  }, 1400);
}


// IR A LA PREGUNTA FINAL

function irAlFinal() {

  mostrarPantalla("final");

  iniciarMusicaFinal();
}


// CAMBIAR DE PANTALLA

function mostrarPantalla(id) {

  document.querySelectorAll(".pantalla").forEach(pantalla => {

    pantalla.classList.remove("activa");

  });

  document.getElementById(id).classList.add("activa");

  window.scrollTo(0, 0);
}


// RESPUESTA SÍ

function respuestaSi() {

  navigator.vibrate?.([200, 100, 200]);

  document.getElementById("overlaySi")
    .classList.remove("oculto");

  reproducirSonido("sonidoFeliz");

  document.getElementById("mensajeSi")
    .classList.remove("oculto");

  document.getElementById("mensajeNo")
    .classList.add("oculto");

  lanzarPetalos(65);

  crearFuegosArtificiales();

  if (!siEscrito) {

    siEscrito = true;

    escribirTexto(

      "textoSi",

      `No sabes lo feliz que me hace saber que tú también quieres intentarlo.

Después de ocho meses, por fin tenemos la oportunidad de escribir esa historia que tantas veces imaginé.

Hagamos las cosas bonito, mi amor. Sin prisas, con paciencia, confianza, respeto y muchísimo amor.

Quiero que esta vez podamos vivir todos esos momentos que antes solamente existían en mis pensamientos.

Gracias por darme esta oportunidad, mi Anto hermosa.

Que esta vez sea diferente.
Que esta vez sea bonito.
Que esta vez sea nuestra historia.

Te amo, mi churona favorita. ❤️`,

      30

    );

  }
}


// RESPUESTA NO

function respuestaNo() {

  document.getElementById("overlaySi")
    .classList.add("oculto");

  reproducirSonido("sonidoTriste");

  document.getElementById("mensajeNo")
    .classList.remove("oculto");

  document.getElementById("mensajeSi")
    .classList.add("oculto");

  lanzarPetalos(35);

  if (!noEscrito) {

    noEscrito = true;

    escribirTexto(

      "textoNo",

      "Gracias por tomarte el tiempo de leer todo lo que siento por ti. Hice esta carta con mucho amor y sinceridad. Respeto tu decisión y agradezco todos los momentos que hemos compartido, Anto. 🤍",

      30

    );

  }
}


// TRANSICIÓN SUAVE ENTRE CANCIONES

function apagarAudioSuave(audio, callback) {

  const fade = setInterval(() => {

    if (audio.volume > 0.05) {

      audio.volume = Math.max(0, audio.volume - 0.05);

    } else {

      audio.pause();
      audio.currentTime = 0;
      audio.volume = 0.32;

      clearInterval(fade);

      if (callback) callback();

    }

  }, 150);
}


// REPRODUCIR EFECTOS DE SONIDO

function reproducirSonido(id) {

  const sonido = document.getElementById(id);

  sonido.currentTime = 0;
  sonido.volume = 0.75;

  sonido.play().catch(() => {});
}


// EFECTO DE ESCRITURA SOLO PARA RESPUESTAS FINALES

function escribirTexto(id, texto, velocidad, callback) {

  const elemento = document.getElementById(id);

  elemento.textContent = "";

  elemento.style.whiteSpace = "pre-wrap";

  const caracteres = Array.from(texto);

  let i = 0;

  function escribir() {

    if (i < caracteres.length) {

      elemento.textContent += caracteres[i];

      i++;

      setTimeout(escribir, velocidad);

    } else {

      if (callback) callback();

    }

  }

  escribir();
}


// LANZAR PÉTALOS

function lanzarPetalos(cantidad) {

  for (let i = 0; i < cantidad; i++) {

    setTimeout(() => {

      crearPetalo();

    }, i * 90);

  }
}


// CREAR PÉTALOS

function crearPetalo() {

  const petalo = document.createElement("div");

  petalo.classList.add("petalo");

  petalo.style.left = Math.random() * 100 + "vw";

  petalo.style.animationDuration =
    Math.random() * 3 + 4 + "s";

  petalo.style.transform =
    `scale(${Math.random() * 0.6 + 0.7})`;

  document.body.appendChild(petalo);

  setTimeout(() => {

    petalo.remove();

  }, 7500);
}


// FUEGOS ARTIFICIALES

function crearFuegosArtificiales() {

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
        Math.random() * (window.innerHeight * 0.5);

      for (let i = 0; i < 80; i++) {

        const fuego = document.createElement("div");

        fuego.classList.add("fuego");

        fuego.style.left = centroX + "px";
        fuego.style.top = centroY + "px";

        const color =
          colores[Math.floor(Math.random() * colores.length)];

        fuego.style.background = color;
        fuego.style.color = color;

        const angulo = Math.random() * Math.PI * 2;

        const distancia = Math.random() * 250 + 100;

        fuego.style.setProperty(
          "--x",
          Math.cos(angulo) * distancia + "px"
        );

        fuego.style.setProperty(
          "--y",
          Math.sin(angulo) * distancia + "px"
        );

        document.body.appendChild(fuego);

        setTimeout(() => {

          fuego.remove();

        }, 1600);

      }

    }, e * 500);

  }
}


// PÉTALOS PERMANENTES DE FONDO

setInterval(() => {

  crearPetalo();

}, 1200);
