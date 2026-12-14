let cartaEscrita = false;
let siEscrito = false;
let noEscrito = false;

const cartaCompleta = `Para mi churona favorita. ❤️

Anto, si pudieras entrar por un instante en mis pensamientos, entenderías que no existen palabras suficientes para expresar todo lo que siento por ti. Y es que hay sentimientos tan grandes que las palabras terminan quedándose pequeñas.

Han pasado ocho meses desde que te conocí, y aunque la primera vez las cosas no pudieron darse como yo hubiera querido, mis sentimientos por ti nunca desaparecieron.

Siempre estuve enamorado de ti, incluso cuando no sabía si algún día tendría la oportunidad de estar a tu lado.

No sabes cuántas veces imaginé este momento, cuántas veces deseé que la vida nos diera otra oportunidad y cuántas veces pensé en lo bonito que sería poder estar contigo.

Y ahora que la vida nos está dando otra oportunidad, quiero hacer las cosas bien contigo.

Déjame ser el hombre que te ame bonito, el que te dé los buenos días y las buenas noches, el que te recuerde lo hermosa que eres incluso cuando tú misma no puedas verlo.

Déjame ser quien escuche tus problemas, quien cuide tu corazón y quien encuentre la felicidad en verte sonreír.

Quiero estar presente en tus mejores momentos, pero, sobre todo, en aquellos días en los que sientas que nada está bien.

Quiero abrazarte cuando las palabras sobren y recordarte que no tienes que enfrentarlo todo sola.

Quiero conocer tus sueños, tus miedos, tus inseguridades, tus manías y cada pequeño detalle que te hace ser tú.

Quiero aprender a amarte de la manera en que tu corazón merece ser amado.

No quiero llenarte de promesas bonitas, quiero demostrarte con hechos que mis sentimientos son sinceros. Quiero que nunca tengas que preguntarte cuánto me importas ni dudar del amor que siento por ti.

No te prometo una historia perfecta, pero sí un corazón dispuesto a amarte, respetarte, comprenderte y aprender contigo.

Quiero compartir contigo esos pequeños momentos que hacen que la vida sea más bonita. Quiero nuestras conversaciones hasta tarde, nuestras salidas improvisadas, nuestros abrazos largos y esas risas que algún día se convertirán en nuestros mejores recuerdos.

Quiero que algún día entiendas por qué, entre tantas personas, mi corazón siempre terminó pensando en ti.

Le pido a Dios que me permita compartir muchos momentos a tu lado, que nos dé la oportunidad de construir algo bonito y que nos enseñe a cuidar lo que sentimos el uno por el otro.

Y si alguien me preguntara si valió la pena esperar tanto por ti, respondería que sí, porque incluso sin saber si algún día estaríamos juntos, mi corazón nunca dejó de elegirte.

Todavía no tenemos nuestra primera fotografía juntos, pero sueño con el día en que esa imagen que creé de nosotros deje de ser imaginaria y se convierta en el primero de tantos recuerdos a tu lado.

Ojalá algún día podamos volver a leer esta carta juntos, abrazarnos y sonreír al recordar cómo comenzó nuestra historia.

Te amo, Anto.

Y si tuviera que volver a esperar otros ocho meses para tener la oportunidad de estar contigo, lo haría, porque hay personas por las que vale la pena esperar, y para mí, tú eres esa persona.

Déjame demostrarte con el tiempo todo aquello que hoy mi corazón siente y que mis palabras no consiguen explicar.

Quiero ser tu compañero.
Quiero ser tu apoyo.
Quiero ser tu lugar seguro.
Quiero ser el motivo de muchas de tus sonrisas.
Quiero construir una historia bonita contigo.

Porque después de ocho meses, entre tantos pensamientos, tantos deseos y tantas oportunidades que imaginé, sigues siendo tú.

Tú, mi churona favorita.
Tú, la niña que tanto esperé.
Tú, la persona con la que quiero intentarlo de verdad.

Te amo muchísimo, mi Anto preciosa. ❤️

Con amor, el chico que nunca dejó de estar enamorado de ti.`;

function iniciarExperiencia() {
  iniciarMusicaCarta();
  abrirSobre();
}

function iniciarMusicaCarta() {
  const instrumental = document.getElementById("musicaCarta");
  const comoTu = document.getElementById("musicaFinal");

  comoTu.pause();
  comoTu.currentTime = 0;

  instrumental.volume = 0.32;
  instrumental.play().catch(() => {});
}

function iniciarMusicaFinal() {
  const instrumental = document.getElementById("musicaCarta");
  const comoTu = document.getElementById("musicaFinal");

  apagarAudioSuave(instrumental, () => {
    comoTu.currentTime = 0;
    comoTu.volume = 0.38;
    comoTu.play().catch(() => {});
  });
}

function abrirSobre() {
  const sobre = document.querySelector('.sobre');
  sobre.classList.add('abierto');

  lanzarPetalos(30);

  setTimeout(() => {
    mostrarPantalla('carta');

    if (!cartaEscrita) {
      cartaEscrita = true;
      escribirTexto("textoCarta", cartaCompleta, 25, () => {
        document.getElementById("continuarFinal").classList.remove("oculto");
        lanzarPetalos(30);
      });
    }
  }, 1400);
}

function irAlFinal() {
  mostrarPantalla("final");
  iniciarMusicaFinal();
}

function mostrarPantalla(id) {
  document.querySelectorAll('.pantalla').forEach(pantalla => {
    pantalla.classList.remove('activa');
  });

  document.getElementById(id).classList.add('activa');
  window.scrollTo(0, 0);
}

function respuestaSi() {
  navigator.vibrate?.([200, 100, 200]);

  document.getElementById("overlaySi").classList.remove("oculto");

  reproducirSonido("sonidoFeliz");

  document.getElementById('mensajeSi').classList.remove('oculto');
  document.getElementById('mensajeNo').classList.add('oculto');

  lanzarPetalos(65);
  crearFuegosArtificiales();

  if (!siEscrito) {
    siEscrito = true;
    escribirTexto(
      "textoSi",
      "Después de ocho meses, comienza una nueva historia. Gracias por darme la oportunidad de amarte bonito, mi churona favorita. Quiero que este sea el comienzo de muchos momentos hermosos juntos. Te amo, Anto. ❤️",
      55
    );
  }
}

function respuestaNo() {
  document.getElementById("overlaySi").classList.add("oculto");

  reproducirSonido("sonidoTriste");

  document.getElementById('mensajeNo').classList.remove('oculto');
  document.getElementById('mensajeSi').classList.add('oculto');

  lanzarPetalos(35);

  if (!noEscrito) {
    noEscrito = true;
    escribirTexto(
      "textoNo",
      "Gracias por leer todo lo que mi corazón quería decirte. Hice esta carta con mucho amor y sinceridad. Sea cual sea tu respuesta, respeto lo que sientes, Anto. ❤️",
      45
    );
  }
}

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

function reproducirSonido(id) {
  const sonido = document.getElementById(id);
  sonido.currentTime = 0;
  sonido.volume = 0.75;
  sonido.play().catch(() => {});
}

function escribirTexto(id, texto, velocidad, callback) {
  const elemento = document.getElementById(id);
  elemento.innerHTML = "";
  let i = 0;

  function escribir() {
    if (i < texto.length) {
      elemento.innerHTML += texto.charAt(i);
      i++;

      const caja = elemento.closest(".texto-carta");
      if (caja) {
        caja.scrollTop = caja.scrollHeight;
      }

      setTimeout(escribir, velocidad);
    } else {
      if (callback) callback();
    }
  }

  escribir();
}

function lanzarPetalos(cantidad) {
  for (let i = 0; i < cantidad; i++) {
    setTimeout(() => {
      crearPetalo();
    }, i * 90);
  }
}

function crearPetalo() {
  const petalo = document.createElement('div');
  petalo.classList.add('petalo');

  petalo.style.left = Math.random() * 100 + 'vw';
  petalo.style.animationDuration = Math.random() * 3 + 4 + 's';
  petalo.style.transform = `scale(${Math.random() * 0.6 + 0.7})`;

  document.body.appendChild(petalo);

  setTimeout(() => {
    petalo.remove();
  }, 7500);
}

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
      const centroX = Math.random() * window.innerWidth;
      const centroY = Math.random() * (window.innerHeight * 0.5);

      for (let i = 0; i < 80; i++) {
        const fuego = document.createElement("div");
        fuego.classList.add("fuego");

        fuego.style.left = centroX + "px";
        fuego.style.top = centroY + "px";

        const color = colores[Math.floor(Math.random() * colores.length)];
        fuego.style.background = color;
        fuego.style.color = color;

        const angulo = Math.random() * Math.PI * 2;
        const distancia = Math.random() * 250 + 100;

        fuego.style.setProperty("--x", Math.cos(angulo) * distancia + "px");
        fuego.style.setProperty("--y", Math.sin(angulo) * distancia + "px");

        document.body.appendChild(fuego);

        setTimeout(() => {
          fuego.remove();
        }, 1600);
      }
    }, e * 500);
  }
}

setInterval(() => {
  crearPetalo();
}, 1200);
