/* reproductor.js — la ejecución de un problema resuelto, como un video que se puede
   adelantar y rebobinar. Necesita codigo.js y python.js. CSS en assets/css/problemas.css.

   var r = Reproductor.crear(el, {
     entradas: [                          datos de entrada ya preparados (el alumno elige uno)
       { nombre: "Pagó 100 · costó 13", datos: { … } }, …
     ],
     codigo: function (datos) { return ["precio = 13", …]; },   el programa con esos datos
     lineasDatos: [0, 1],                 (opcional) las líneas que cambian con los datos:
                                          llevan la marca «datos» y se iluminan al cambiar
     variables: ["vuelto", "valor"],      las cajas, en orden (aparecen cuando nacen)
     ideas: [1, 1, 2, 3, …],              (opcional) el paso de la idea que resuelve cada línea:
                                          la línea lleva su color (data-idea, problemas.css)
     generar: function (datos) {          la ejecución completa: un paso por línea ejecutada
       return [{
         linea: 4,                        índice desde 0 de la línea que se ejecuta
         vars: { vuelto: 87, valor: 50 }, TODAS las variables vivas después de la línea
         salida: "1 de 50",               (opcional) lo que imprime esta línea
         nota: "…",                       qué está pasando (admite HTML)
         lee: ["vuelto"], escribe: "cantidad",   (opcional) se iluminan / el valor vuela a su caja
         capitulo: "Billete de 50",       (opcional) empieza un capítulo: marca en la barra
         pausa: true,                     (opcional) momento clave: al reproducir, se detiene aquí
         flecha: true / false,            (opcional) fuerza o evita la flecha de salto
         ejecuta: [5, 6, 7],              (opcional) un paso que agrupa varias líneas (p. ej. una
                                          llamada que vuelve enseguida): todas suman en el mapa de calor
         …                                lo que necesite la escena (su estado completo)
       }, …];
     },
     escena: {                            (opcional) el dibujo propio del problema
       crear: function (contenedor) { … },
       pintar: function (paso, opciones) { … }   paso es null antes de empezar; opciones:
     },                                   { animar: true si se avanzó un solo paso hacia adelante,
                                            datos, i, pasos }. Con animar: false, dibujar el
                                            estado de golpe (se llegó saltando o rebobinando).
     versiones: [                         (opcional) el mismo programa en dos versiones, p. ej. el primer
       { nombre: "Primer intento" },      intento que falla y el corregido: un selector sobre el código
       { nombre: "Corregido", cambia: [4] }   las cambia sin perder los datos ni el paso. `cambia`:
     ],                                   las líneas distintas (en verde). codigo, generar e ideas
                                          reciben el número de versión: codigo(datos, version).
                                          Un paso con probar: { version: 1, texto: "Probar el arreglo" }
                                          pone en su nota un botón que pasa a esa versión y la ejecuta
                                          desde la línea que cambia.
     alVersion: function (v) {}           (opcional) se eligió otra versión (el diagrama la sigue)
     formato: function (nombre, valor) {} (opcional) cómo se escribe un valor en su caja
     intervalo: 1000                      ms por paso a velocidad 1×
   });

   r.ir(i)        salta al paso i (-1 = antes de empezar)
   r.entrada(k)   elige los datos k
   r.version(v)   elige la versión v del programa (si hay versiones)
   r.probar(v, k) pasa a la versión v (con los datos k) y la ejecuta desde la línea que cambia
   r.pasos()      la ejecución actual (p. ej. para las preguntas de la página)

   Lo que muestra, además del código, la escena, las cajas y la consola:
   - una barra de tiempo con los capítulos marcados (se arrastra adelante y atrás),
   - el rastro de cada variable (sus valores anteriores, tachados),
   - el mapa de calor: cuántas veces se ejecutó cada línea hasta ahora (al final, ×0 en
     las líneas con código que no corrieron: una rama que no se tomó),
   - la nota del paso, y en los momentos clave la reproducción se pausa sola.
   Teclado (con el foco dentro): espacio reproduce o pausa, ← → paso a paso, Inicio / Fin.
   En pantallas angostas (CSS) se ve una parte a la vez, con pestañas: Dibujo, Código y
   Variables; la nota y los controles quedan siempre a la vista.
*/
(function () {
  "use strict";

  function reducir() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function nuevo(etiqueta, clase, texto) {
    var el = document.createElement(etiqueta);
    if (clase) el.className = clase;
    if (texto !== undefined) el.textContent = texto;
    return el;
  }

  function boton(clase, texto, etiqueta) {
    var b = nuevo("button", "rep__btn " + clase, texto);
    b.type = "button";
    if (etiqueta) { b.setAttribute("aria-label", etiqueta); b.title = etiqueta; }
    return b;
  }

  /* Cómo escribe Python un valor */
  function python(v) {
    if (v === null || v === undefined) return "None";
    if (v === true) return "True";
    if (v === false) return "False";
    if (typeof v === "string") return "'" + v + "'";
    if (Array.isArray(v)) return "[" + v.map(python).join(", ") + "]";
    if (typeof v === "number" && !Number.isInteger(v)) return String(Math.round(v * 1000) / 1000);
    return String(v);
  }

  var VELOCIDADES = [0.5, 1, 2, 4];

  function crear(el, o) {
    var raiz = nuevo("div", "rep");
    raiz.tabIndex = -1;

    /* ---------- Datos de entrada ---------- */
    var cabecera = nuevo("div", "rep__entradas");
    cabecera.appendChild(nuevo("span", "rep__entradas-titulo", "Datos de entrada"));
    var grupo = nuevo("div", "rep__chips");
    grupo.setAttribute("role", "radiogroup");
    grupo.setAttribute("aria-label", "Datos de entrada");
    cabecera.appendChild(grupo);
    var chips = (o.entradas || []).map(function (e, k) {
      var b = nuevo("button", "rep__chip", e.nombre);
      b.type = "button";
      b.setAttribute("role", "radio");
      b.addEventListener("click", function () { entrada(k); });
      grupo.appendChild(b);
      return b;
    });
    if (o.lineasDatos && o.lineasDatos.length) {
      cabecera.appendChild(nuevo("p", "rep__entradas-ayuda", "Las líneas con raya amarilla cambian con los datos que elijas."));
    }
    raiz.appendChild(cabecera);

    // La nota va arriba, junto a los datos: se lee sin dejar de ver el código
    var nota = nuevo("div", "rep__nota");
    nota.setAttribute("aria-live", "polite");
    raiz.appendChild(nota);

    /* ---------- Pestañas (pantallas angostas: se ve una parte a la vez) ---------- */
    var pestanas = nuevo("div", "rep__pestanas");
    pestanas.setAttribute("role", "tablist");
    pestanas.setAttribute("aria-label", "Qué mirar");
    var VISTAS = [["escena", "🎬 Dibujo"], ["codigo", "📄 Código"], ["lado", "📦 Variables"]];
    var botonesVista = {};
    VISTAS.forEach(function (v) {
      if (v[0] === "escena" && !(o.escena && o.escena.crear)) return;
      var b = nuevo("button", "rep__pestana", v[1]);
      b.type = "button";
      b.setAttribute("role", "tab");
      b.addEventListener("click", function () { vista(v[0]); });
      pestanas.appendChild(b);
      botonesVista[v[0]] = b;
    });
    raiz.appendChild(pestanas);

    /* ---------- Cuerpo: código, escena, cajas y consola ---------- */
    var cuerpo = nuevo("div", "rep__cuerpo");
    var colCodigo = nuevo("div", "rep__codigo");
    var rotCodigo = nuevo("p", "rep__rotulo rep__rotulo--codigo");
    rotCodigo.innerHTML = 'Código <span class="rep__rotulo-ayuda">la barra de cada línea: cuántas veces corrió</span>';
    colCodigo.appendChild(rotCodigo);
    // Las versiones del programa (el primer intento y el corregido), sobre el código
    var botonesVersion = [];
    if (o.versiones && o.versiones.length > 1) {
      var grupoV = nuevo("div", "rep__versiones");
      grupoV.setAttribute("role", "group");
      grupoV.setAttribute("aria-label", "Versión del programa");
      botonesVersion = o.versiones.map(function (v, n) {
        var b = nuevo("button", "rep__version", v.nombre);
        b.type = "button";
        b.addEventListener("click", function () { version(n); });
        grupoV.appendChild(b);
        return b;
      });
      // En su propia fila, que se queda arriba cuando el código se desplaza
      var filaV = nuevo("div", "rep__versiones-fila");
      filaV.appendChild(grupoV);
      colCodigo.appendChild(filaV);
    }
    var pre = nuevo("pre", "codigo");
    pre.setAttribute("aria-label", "Código del programa");
    colCodigo.appendChild(pre);
    var calores = nuevo("div", "rep__calores");
    calores.setAttribute("aria-hidden", "true");
    colCodigo.appendChild(calores);

    var colEscena = nuevo("div", "rep__escena");
    if (o.escena && o.escena.crear) o.escena.crear(colEscena);
    else colEscena.hidden = true;

    var colLado = nuevo("div", "rep__lado");
    colLado.appendChild(nuevo("p", "rep__rotulo", "Variables"));
    var cajas = nuevo("div", "rep__vars");
    colLado.appendChild(cajas);
    var consola = nuevo("div", "rep__consola");
    consola.appendChild(nuevo("p", "rep__rotulo", "Consola"));
    var salidaEl = nuevo("div", "rep__salida");
    salidaEl.setAttribute("aria-live", "polite");
    consola.appendChild(salidaEl);
    colLado.appendChild(consola);

    cuerpo.appendChild(colEscena);
    cuerpo.appendChild(colCodigo);
    cuerpo.appendChild(colLado);
    raiz.appendChild(cuerpo);

    /* ---------- Controles ---------- */
    var controles = nuevo("div", "rep__controles");
    var bInicio = boton("rep__btn--chico", "⏮", "Volver al inicio");
    var bAtras = boton("rep__btn--chico", "◀", "Paso anterior");
    var bPlay = boton("rep__btn--play", "▶", "Reproducir");
    var bAdelante = boton("rep__btn--chico", "▶", "Paso siguiente");
    bAdelante.classList.add("rep__btn--paso");
    var bCapitulo = boton("rep__btn--chico", "⏭", "Siguiente capítulo");
    var tiempo = nuevo("div", "rep__tiempo");
    var barra = document.createElement("input");
    barra.type = "range";
    barra.className = "rep__barra";
    barra.setAttribute("aria-label", "Línea de tiempo de la ejecución");
    var marcas = nuevo("div", "rep__marcas");
    tiempo.appendChild(marcas);
    tiempo.appendChild(barra);
    var contador = nuevo("span", "rep__contador");
    var bVel = boton("rep__vel", "1×", "Velocidad");
    [bInicio, bAtras, bPlay, bAdelante, bCapitulo].forEach(function (b) { controles.appendChild(b); });
    controles.appendChild(tiempo);
    controles.appendChild(contador);
    controles.appendChild(bVel);
    raiz.appendChild(controles);

    el.appendChild(raiz);

    /* ---------- Estado ---------- */
    var k = -1;           // entrada elegida
    var ver = 0;          // versión del programa (0 si hay una sola)
    var datos = null;
    var pasos = [];
    var i = -1;           // paso que se ve
    var timer = null;
    var vel = 1;
    var vistas = {};      // nombre -> elementos de su caja

    function lineas() { return pre.querySelectorAll(".linea"); }

    function formato(nombre, v) { return o.formato ? o.formato(nombre, v) : python(v); }

    /* ---------- Mapa de calor ---------- */
    // La letra del código se achica (hasta 0.66rem) si una línea llegaría a la barra del
    // mapa de calor: depende del ancho de la columna y de las líneas de los datos elegidos.
    // Si aun así no cabe, las líneas largas se parten (.rep__partir)
    function ajustarLetra() {
      // Sin transiciones: con movimiento reducido, base.css da 1 ms a todas (también a font-size)
      // y la medida leería la letra vieja (medirCalores pone y quita la clase)
      pre.style.fontSize = "";
      pre.classList.remove("rep__partir");
      if (!pre.offsetWidth) return;
      var ls = lineas();
      if (!ls.length) return;
      calores.textContent = "";
      var muestra = nuevo("span", "rep__calor");
      calores.appendChild(muestra);
      var limite = muestra.getBoundingClientRect().left - 4;
      calores.removeChild(muestra);
      var factor = 1;
      ls.forEach(function (l) {
        var rango = document.createRange();
        rango.selectNodeContents(l);
        var r = rango.getBoundingClientRect();
        if (r.width > 0 && r.right > limite) factor = Math.min(factor, (limite - r.left) / r.width);
      });
      if (factor >= 1) return;
      var base = parseFloat(getComputedStyle(pre).fontSize);
      var rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
      var letra = Math.floor(base * factor * 10) / 10;
      pre.style.fontSize = Math.max(0.66 * rem, letra) + "px";
      // Si ni con la letra más chica cabe (un teléfono angosto), la línea larga se parte en dos
      if (letra < 0.66 * rem) pre.classList.add("rep__partir");
    }

    function medirCalores() {
      pre.classList.add("codigo--midiendo");
      ajustarLetra();
      var ls = lineas();
      calores.textContent = "";
      calores.style.height = pre.offsetHeight + "px";
      ls.forEach(function (l, n) {
        var c = nuevo("span", "rep__calor");
        c.style.top = (pre.offsetTop + l.offsetTop + 4) + "px";
        c.style.height = Math.max(6, l.offsetHeight - 8) + "px";
        c.setAttribute("data-linea", String(n));
        c.appendChild(nuevo("span", "rep__calor-num"));
        calores.appendChild(c);
      });
      pre.classList.remove("codigo--midiendo");
      pintarCalores();
    }

    function pintarCalores() {
      var cuenta = {};
      var max = 1;
      for (var n = 0; n <= i; n++) {
        (pasos[n].ejecuta || [pasos[n].linea]).forEach(function (l) {
          cuenta[l] = (cuenta[l] || 0) + 1;
          if (cuenta[l] > max) max = cuenta[l];
        });
      }
      // Al final, las líneas con código que no corrieron dicen ×0 (una rama que no se tomó)
      var fin = pasos.length > 0 && i >= pasos.length - 1;
      var ls = lineas();
      calores.querySelectorAll(".rep__calor").forEach(function (c) {
        var k = Number(c.getAttribute("data-linea"));
        var veces = cuenta[k] || 0;
        var nunca = !veces && fin && ls[k] && ls[k].textContent.trim() !== "";
        c.style.setProperty("--calor", String(veces / max));
        c.classList.toggle("rep__calor--cero", !veces);
        c.classList.toggle("rep__calor--nunca", nunca);
        c.firstChild.textContent = veces ? "×" + veces : (nunca ? "×0" : "");
      });
    }

    /* ---------- Variables con su rastro ---------- */
    function caja(nombre) {
      if (vistas[nombre]) return vistas[nombre];
      var c = nuevo("div", "rep__var");
      var nom = nuevo("code", "rep__var-nombre", nombre);
      var val = nuevo("span", "rep__var-valor");
      var rastro = nuevo("span", "rep__var-rastro");
      c.appendChild(nom);
      c.appendChild(val);
      c.appendChild(rastro);
      cajas.appendChild(c);
      vistas[nombre] = { caja: c, valor: val, rastro: rastro };
      return vistas[nombre];
    }

    function historia(nombre) {
      var h = [];
      for (var n = 0; n <= i; n++) {
        var vs = pasos[n].vars || {};
        if (!(nombre in vs)) continue;
        var t = formato(nombre, vs[nombre]);
        if (h[h.length - 1] !== t) h.push(t);
      }
      return h;
    }

    function pintarVars(animar) {
      var paso = pasos[i] || null;
      var vs = paso ? paso.vars || {} : {};
      var nombres = o.variables || Object.keys(vs);
      cajas.textContent = "";
      vistas = {};
      var hay = false;
      nombres.forEach(function (nombre) {
        if (!(nombre in vs)) return;
        hay = true;
        var v = caja(nombre);
        var h = historia(nombre);
        v.valor.textContent = h[h.length - 1];
        v.valor.classList.toggle("rep__var-valor--largo", h[h.length - 1].length > 19);
        if (v.valor.textContent.length > 11) v.caja.classList.add("rep__var--largo");
        h.slice(Math.max(0, h.length - 4), -1).forEach(function (t) {
          v.rastro.appendChild(nuevo("s", null, t));
        });
        if (paso.lee && paso.lee.indexOf(nombre) !== -1) v.caja.classList.add("rep__var--lee");
        if (paso.escribe === nombre) {
          v.caja.classList.add("rep__var--escribe");
          if (animar) {
            var linea = lineas()[paso.linea];
            if (linea) Codigo.volar(Codigo.piezaEnLinea(linea, []), v.valor, v.valor.textContent, "vuelo--salida");
          }
        }
      });
      if (!hay) cajas.appendChild(nuevo("p", "rep__vacio", "Todavía no hay variables."));
    }

    /* Las cajas guardan el alto que tendrán con todas las variables: la consola, que va
       debajo, no baja cada vez que nace una (ni cuando un valor largo pasa a otro renglón).
       Se mide una copia invisible en cada paso del programa. */
    function reservarVars() {
      var ancho = cajas.getBoundingClientRect().width;
      if (!ancho || !pasos.length) return;   // oculta (otra pestaña en el móvil): se mide al mostrarla
      var real = cajas, vistasReal = vistas, iReal = i;
      var copia = nuevo("div", "rep__vars");
      copia.setAttribute("aria-hidden", "true");
      copia.style.cssText = "position:absolute;visibility:hidden;pointer-events:none;min-height:0;width:" + ancho + "px";
      real.parentNode.appendChild(copia);
      cajas = copia;
      var max = 0;
      for (i = 0; i < pasos.length; i++) {
        pintarVars(false);
        max = Math.max(max, copia.getBoundingClientRect().height);
      }
      copia.remove();
      cajas = real; vistas = vistasReal; i = iReal;
      real.style.minHeight = Math.ceil(max) + "px";
    }

    /* ---------- Consola ---------- */
    function pintarSalida(animar) {
      salidaEl.textContent = "";
      var hay = false;
      for (var n = 0; n <= i; n++) {
        if (pasos[n].salida === undefined) continue;
        hay = true;
        var l = nuevo("span", "rep__salida-linea", String(pasos[n].salida));
        salidaEl.appendChild(l);
        if (animar && n === i) {
          var linea = lineas()[pasos[n].linea];
          if (linea) Codigo.volar(Codigo.piezaEnLinea(linea, []), l, l.textContent, "vuelo--salida");
        }
      }
      if (!hay) salidaEl.appendChild(nuevo("span", "rep__vacio", "(sin salida)"));
      salidaEl.scrollTop = salidaEl.scrollHeight;
    }

    /* ---------- Un paso ---------- */
    function capituloDe(n, ps) {
      ps = ps || pasos;
      for (var m = n; m >= 0; m--) if (ps[m].capitulo) return ps[m].capitulo;
      return null;
    }

    /* ---------- La nota: siempre del mismo alto ---------- */
    var INICIO = "Toca <strong>▶</strong> para ver el programa correr, o arrastra la barra para ir a cualquier momento.";
    function contenidoNota(ps, n) {
      var paso = ps[n] || null;
      return { cap: paso ? capituloDe(n, ps) : null, pausa: !!(paso && paso.pausa), texto: paso ? paso.nota || "" : INICIO, probar: (paso && paso.probar) || null };
    }

    function ponerNota(el, c) {
      el.classList.toggle("rep__nota--clave", c.pausa);
      el.innerHTML = "";
      if (c.cap) el.appendChild(nuevo("span", "rep__nota-cap", c.cap));
      if (c.pausa) el.appendChild(nuevo("span", "rep__nota-clave", "⏸ Momento clave"));
      var texto = nuevo("span", "rep__nota-texto");
      texto.innerHTML = c.texto;
      el.appendChild(texto);
      if (c.probar) {
        var b = nuevo("button", "rep__probar", c.probar.texto);
        b.type = "button";
        b.addEventListener("click", function () { probar(c.probar.version); });
        el.appendChild(b);
      }
    }

    // Todas las notas distintas de todos los datos y versiones (se calculan una vez)
    var notasTodas = null;
    function notasDistintas() {
      if (notasTodas) return notasTodas;
      var vistas2 = {};
      notasTodas = [];
      function agregar(ps, n) {
        var c = contenidoNota(ps, n);
        var clave = c.cap + "\u0001" + c.pausa + "\u0001" + c.texto;
        if (vistas2[clave]) return;
        vistas2[clave] = true;
        notasTodas.push(c);
      }
      agregar([], -1);
      (o.versiones || [null]).forEach(function (_, v) {
        (o.entradas || []).forEach(function (e, m) {
          var ps = pasos;
          if (m !== k || v !== ver) { try { ps = o.generar(e.datos, v); } catch (err) { ps = []; } }
          for (var n = 0; n < ps.length; n++) agregar(ps, n);
        });
      });
      return notasTodas;
    }

    // La nota guarda el alto de la más larga (hasta --nota-lineas renglones; si una se pasa,
    // se desplaza dentro): así el código y la escena no saltan cuando cambia de una a dos líneas
    // Una nota que no cabe se desvanece abajo hasta que se baja hasta su final
    function marcarNotaLarga() {
      nota.classList.toggle("rep__nota--mas", nota.scrollTop + nota.clientHeight < nota.scrollHeight - 2);
    }
    nota.addEventListener("scroll", marcarNotaLarga);

    function reservarNota() {
      var ancho = nota.getBoundingClientRect().width;
      if (!ancho) return;
      var medidas = nuevo("div");
      medidas.setAttribute("aria-hidden", "true");
      medidas.style.cssText = "position:absolute;left:0;top:0;visibility:hidden;pointer-events:none;width:" + ancho + "px";
      notasDistintas().forEach(function (c) {
        var m = nuevo("div", "rep__nota");
        ponerNota(m, c);
        medidas.appendChild(m);
      });
      raiz.appendChild(medidas);
      var max = 0;
      for (var n = 0; n < medidas.children.length; n++) max = Math.max(max, medidas.children[n].getBoundingClientRect().height);
      raiz.removeChild(medidas);
      var st = getComputedStyle(nota);
      var renglones = parseFloat(st.getPropertyValue("--nota-lineas")) || 3;
      var tope = renglones * parseFloat(st.lineHeight) + parseFloat(st.paddingTop) + parseFloat(st.paddingBottom);
      nota.style.height = Math.ceil(Math.min(max, tope)) + "px";
      marcarNotaLarga();
    }

    function pintar(animar) {
      var paso = pasos[i] || null;
      var anterior = i > 0 ? pasos[i - 1] : null;
      Codigo.marcar(pre, { activas: paso ? [paso.linea] : [] });
      Codigo.quitarSalto(pre);
      if (paso && animar && anterior) {
        var salta = paso.flecha !== undefined ? paso.flecha : paso.linea < anterior.linea;
        if (salta) Codigo.salto(pre, anterior.linea, paso.linea);
      }
      // La línea activa, a la vista dentro del código (si el código se desplaza)
      var activa = paso ? lineas()[paso.linea] : null;
      if (activa && colCodigo.scrollHeight > colCodigo.clientHeight) {
        var arriba = pre.offsetTop + activa.offsetTop - colCodigo.clientHeight / 2;
        colCodigo.scrollTo({ top: arriba, behavior: animar && !reducir() ? "smooth" : "auto" });
      }
      pintarVars(animar);
      pintarSalida(animar);
      pintarCalores();
      if (o.escena && o.escena.pintar) o.escena.pintar(paso, { animar: animar && !reducir(), datos: datos, i: i, pasos: pasos, velocidad: vel, intervalo: (o.intervalo || 1000) / vel });

      ponerNota(nota, contenidoNota(pasos, i));
      nota.scrollTop = 0;
      marcarNotaLarga();

      barra.value = String(i);
      barra.setAttribute("aria-valuetext", i < 0 ? "Antes de empezar" : "Paso " + (i + 1) + " de " + pasos.length);
      contador.textContent = i < 0 ? "0 / " + pasos.length : (i + 1) + " / " + pasos.length;
      marcas.querySelectorAll(".rep__marca").forEach(function (m) {
        m.classList.toggle("rep__marca--pasada", Number(m.getAttribute("data-i")) <= i);
      });
      bInicio.disabled = bAtras.disabled = i < 0;
      bAdelante.disabled = bCapitulo.disabled = i >= pasos.length - 1;
      if (i >= pasos.length - 1) { detener(); raiz.classList.add("rep--fin"); }
      else raiz.classList.remove("rep--fin");
      bPlay.textContent = timer ? "⏸" : (i >= pasos.length - 1 ? "↺" : "▶");
      bPlay.setAttribute("aria-label", timer ? "Pausa" : (i >= pasos.length - 1 ? "Ver otra vez" : "Reproducir"));
      bPlay.title = bPlay.getAttribute("aria-label");
    }

    function ir(n, animar) {
      i = Math.max(-1, Math.min(pasos.length - 1, n));
      pintar(!!animar);
      if (o.alCambiar) o.alCambiar(i, pasos);
    }

    /* ---------- Reproducir ---------- */
    function detener() {
      if (timer) clearTimeout(timer);
      timer = null;
      raiz.classList.remove("rep--corriendo");
    }

    function tic() {
      if (i >= pasos.length - 1) { detener(); pintar(false); return; }
      // Si este paso es un momento clave (o el último), se detiene ANTES de pintarlo: así
      // el paso se anima y el botón ya muestra ▶ (pintar lee timer). Pintarlo otra vez sin
      // animar, después, borraba sus vuelos y resaltados.
      var para = pasos[i + 1].pausa || i + 1 >= pasos.length - 1;
      if (para) detener();
      ir(i + 1, true);
      if (para) return;
      timer = setTimeout(tic, (o.intervalo || 1000) / vel);
    }

    function reproducir() {
      if (timer) { detener(); pintar(false); return; }
      if (i >= pasos.length - 1) ir(-1);
      timer = setTimeout(tic, 60);
      raiz.classList.add("rep--corriendo");
      pintar(false);
    }

    /* ---------- Capítulos ---------- */
    function pintarMarcas() {
      marcas.textContent = "";
      var n = pasos.length;
      pasos.forEach(function (p, m) {
        if (!p.capitulo) return;
        var b = nuevo("button", "rep__marca");
        b.type = "button";
        b.setAttribute("data-i", String(m));
        b.style.left = (n > 1 ? ((m + 1) / n) * 100 : 0) + "%";
        b.setAttribute("aria-label", "Ir al capítulo: " + p.capitulo);
        b.title = p.capitulo;
        b.addEventListener("click", function () { detener(); ir(m); });
        marcas.appendChild(b);
      });
    }

    function siguienteCapitulo() {
      for (var m = i + 1; m < pasos.length; m++) if (pasos[m].capitulo) return m;
      return pasos.length - 1;
    }

    /* ---------- Vista (pestañas) ---------- */
    function vista(v) {
      raiz.setAttribute("data-vista", v);
      Object.keys(botonesVista).forEach(function (k2) {
        botonesVista[k2].setAttribute("aria-selected", String(k2 === v));
        botonesVista[k2].classList.toggle("rep__pestana--activa", k2 === v);
      });
      // Lo que estaba oculto se mide y se pinta de nuevo
      requestAnimationFrame(function () { medirCalores(); reservarVars(); pintar(false); });
    }

    /* ---------- Datos de entrada ---------- */
    function entrada(n) {
      detener();
      var cambia = k !== -1 && k !== n;
      k = n;
      datos = o.entradas[k].datos;
      chips.forEach(function (c, m) {
        c.setAttribute("aria-checked", String(m === k));
        c.classList.toggle("rep__chip--activo", m === k);
      });
      escribirCodigo(cambia);
      pasos = o.generar(datos, ver);
      prepararBarra();
      if (o.escena && o.escena.reiniciar) o.escena.reiniciar(datos);
      ir(-1);
      medirTodo();
    }

    function medirTodo() {
      requestAnimationFrame(function () { medirCalores(); reservarNota(); reservarVars(); });
    }

    function prepararBarra() {
      barra.min = "-1";
      barra.max = String(pasos.length - 1);
      pintarMarcas();
    }

    function escribirCodigo(cambia) {
      Python.escribir(pre, o.codigo(datos, ver));
      // Cada línea con el color del paso de la idea que resuelve
      if (o.ideas) lineas().forEach(function (l, m) {
        var n = typeof o.ideas === "function" ? o.ideas(datos, ver)[m] : o.ideas[m];
        if (n) l.setAttribute("data-idea", String(n));
      });
      (o.lineasDatos || []).forEach(function (m) {
        var l = lineas()[m];
        if (!l) return;
        l.classList.add("linea--datos");
        if (cambia && !reducir()) { void l.offsetWidth; l.classList.add("linea--datos-cambia"); }
      });
      cambiadas().forEach(function (m) { if (lineas()[m]) lineas()[m].classList.add("linea--corregida"); });
      botonesVersion.forEach(function (b, m) {
        b.setAttribute("aria-pressed", String(m === ver));
        b.classList.toggle("rep__version--activa", m === ver);
      });
    }

    /* ---------- Versiones del programa ---------- */
    function cambiadas() { return (o.versiones && o.versiones[ver] && o.versiones[ver].cambia) || []; }

    // Los mismos datos y el mismo momento: solo cambia el programa. Si las dos ejecuciones no
    // miden lo mismo, el paso i puede ser otro momento: se queda, como mucho, justo antes de
    // la primera línea distinta
    function version(v) {
      if (!o.versiones || !o.versiones[v] || v === ver) return;
      detener();
      var alFinal = i >= 0 && i >= pasos.length - 1;
      var antes = pasos, codigoAntes = o.codigo(datos, ver);
      ver = v;
      escribirCodigo(false);
      if (!reducir()) cambiadas().forEach(function (m) { if (lineas()[m]) lineas()[m].classList.add("linea--corregida-entra"); });
      pasos = o.generar(datos, ver);
      prepararBarra();
      var hasta = i;
      if (alFinal) hasta = pasos.length - 1;
      else if (antes.length !== pasos.length) {
        var codigoAhora = o.codigo(datos, ver), m = 0;
        while (m < i + 1 && m < pasos.length && codigoAntes[antes[m].linea].trim() === codigoAhora[pasos[m].linea].trim()) m++;
        hasta = m - 1;
      }
      ir(hasta);
      medirTodo();
      if (o.alVersion) o.alVersion(ver);
    }

    // Ejecuta la versión v desde justo antes de la primera línea que cambia
    function probar(v, n) {
      if (n !== undefined && n !== k) entrada(n);
      version(v);
      if (pestanas.offsetParent) vista("codigo");
      var desde = 0;
      while (desde < pasos.length && cambiadas().indexOf(pasos[desde].linea) === -1) desde++;
      detener();
      ir(desde < pasos.length ? desde - 1 : -1);
      reproducir();
      bPlay.focus({ preventScroll: true });   // el botón de la nota ya no está
    }

    /* ---------- Eventos ---------- */
    bPlay.addEventListener("click", reproducir);
    bAdelante.addEventListener("click", function () { detener(); ir(i + 1, true); });
    bAtras.addEventListener("click", function () { detener(); ir(i - 1); });
    bInicio.addEventListener("click", function () { detener(); ir(-1); });
    bCapitulo.addEventListener("click", function () { detener(); ir(siguienteCapitulo()); });
    barra.addEventListener("input", function () { detener(); ir(Number(barra.value)); });
    bVel.addEventListener("click", function () {
      vel = VELOCIDADES[(VELOCIDADES.indexOf(vel) + 1) % VELOCIDADES.length];
      bVel.textContent = String(vel).replace(".", ",") + "×";
      bVel.setAttribute("aria-label", "Velocidad " + bVel.textContent);
    });
    raiz.addEventListener("keydown", function (e) {
      if (e.target === barra || e.target.closest(".rep__chips")) return;
      if (e.key === " " && !e.target.closest("button")) { e.preventDefault(); reproducir(); }
      else if (e.key === "ArrowRight") { e.preventDefault(); detener(); ir(i + 1, true); }
      else if (e.key === "ArrowLeft") { e.preventDefault(); detener(); ir(i - 1); }
      else if (e.key === "Home") { e.preventDefault(); detener(); ir(-1); }
      else if (e.key === "End") { e.preventDefault(); detener(); ir(pasos.length - 1); }
    });
    var esperaMedir;
    window.addEventListener("resize", function () {
      clearTimeout(esperaMedir);
      esperaMedir = setTimeout(function () { medirCalores(); reservarNota(); reservarVars(); }, 150);
    });

    raiz.setAttribute("data-vista", botonesVista.escena ? "escena" : "codigo");
    (botonesVista.escena || botonesVista.codigo).classList.add("rep__pestana--activa");
    entrada(0);

    return {
      ir: function (n) { detener(); ir(n); },
      entrada: entrada,
      version: version,
      probar: probar,
      pasos: function () { return pasos; },
      datos: function () { return datos; },
      detener: detener,
      el: raiz
    };
  }

  window.Reproductor = { crear: crear, python: python };
})();
