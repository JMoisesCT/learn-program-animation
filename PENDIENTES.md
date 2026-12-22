# Pendientes y registro de cambios

Notas para retomar el trabajo en la siguiente sesión. Lo más reciente, arriba.

## Para la siguiente sesión

Por orden de prioridad:

00000. **Revisar que cada paso quepa también después de responder** (registros del 2026-11-19 y 2026-11-20). Ya hay herramienta: `node herramientas/responder-retos.js <lección> [todas]` (prueba las opciones de cada paso con «Comprobar», mide a 1366×657, 1280×800, 1024×700 y 390×844; tarda 1–5 min por lección). Arreglados: Variables y Condicionales (a mano), todo Bucles (con la herramienta, en los dos idiomas), Funciones (registro «Los retos de Funciones caben al responder») Recursión (registro «Curso en inglés: Recursión»; quedan la parte 2 del Candado y algunos ejercicios de A practicar, ver allí) , Texto a fondo, Listas, Otras estructuras, Búsquedas, Ordenar, Errores y Matrices (registros «Curso en inglés: …» de cada tema): **ya se pasó en todo el curso**, tema por tema, antes de traducir cada uno. La herramienta no responde los pasos con `<select>` (los retos de Dígitos y bases e Imprimir combinaciones, la potencia de Recursión que devuelve valores) ni los que piden tocar una línea antes de elegir (los «Encuentra el error» de A practicar: allí se cae en e3; hay un script suelto que los responde, ver el registro). Con `todas`, en el móvil las respuestas **malas** de Decidir en cada vuelta y Recorrer un texto aún se pasan unos 200–250 px (las cuatro opciones de código siguen a la vista, el mensaje queda bajo la pantalla): no se tocó, porque el alumno necesita ver las otras opciones para elegir otra; en escritorio las malas sí caben.
0000a. **Lo que quedó de «Una consola que crece»** (registro del 2026-11-20). Probar con `node herramientas/llenar-consola.js` (escribe datos en las consolas que los piden; añadir los casos a su lista `CASOS`):
   - **Los juegos completos de los demás proyectos** con `BucleInput` (Funciones, Texto a fondo, Listas, Otras estructuras, Búsquedas, Ordenar, Errores, Matrices) y los pasos de llenar datos (Agregar y quitar, Volver a pedir un dato): no se probaron escribiendo hasta el final.
   - **El juego del proyecto de Bucles** aún baja 55–76 px a 1390×790 y ~100 a 1366×657 (el programa de 13 líneas llena la columna izquierda y el mensaje final no tiene dónde ir). Ideas: el mensaje final dentro de la consola, o misiones más cortas.
   - A 1366×657, el récord, «Contar» y `while True` bajan 2–34 px (la consola guarda al menos 3 renglones).
0000. **Curso en inglés: completo** (registros del 2026-11-19 al 2026-11-29). Las 79 lecciones están en `en/`, con las mismas claves de progreso que en español. Lo único que sigue solo en español son los **Problemas resueltos** (la tarjeta del final de `en/index.html` lleva a ellos: «Solved problems, in Spanish for now»). Quedan sin decidir: traducir los Problemas resueltos (otro formato: `problemas.css`, `flujo.js`, `reproductor.js`, que tendrían que aprender sus textos en inglés), un selector de idioma dentro de las lecciones (hoy solo en las portadas) y si los navegadores en portugués, francés, etc. deben ir al curso en español (hoy van al inglés; es una línea en `idioma.js`). **Al cambiar una lección, hacer el mismo cambio en las dos** (ver `CLAUDE.md`).

000. **Lo que quedó de «La consola no cambia de lugar»** (registros del 2026-11-11 y del 2026-11-12). Se miraron las capturas del móvil y se arregló lo que se veía roto; queda, por si el autor o los alumnos lo notan:
   - **Lienzos guardados en blanco** (se aceptan: es donde se dibuja): el árbol de Árbol de llamadas (`paso-arbol` 400 px, `paso-deshacer` 340 px), la lista que se parte en Quicksort (`paso-traza`, `paso-base`, `paso-repetidos`, 230–280 px) y Mergesort (`paso-traza`, `paso-orden`, 190–225 px). Quedan bajo la primera pantalla. Si molestan, un fondo tenue o un rótulo («aquí se dibuja el árbol») bastaría.
   - **Lugares guardados de 120–170 px entre los botones y la salida** (cajas, listas o diccionarios que nacen al ejecutar): `paso-recorrer` de Estructuras juntas, `paso-tupla`, `paso-desempaquetar` y `paso-reto` de Tuplas, `paso-sorted` y `paso-reverse` de Ordenar y buscar, `paso-textos` de Búsqueda binaria, `paso-listas` de Dos nombres, `paso-error` de Texto y números, `paso-paralelas` y `paso-del` de Diccionarios, `paso-datos` de Cada error con su nombre. No se ven rotos; el que moleste se cambia a `data-salida="arriba"` (se probó en 7 pasos y queda bien en móvil y escritorio).
   - **La consola aún se mueve en el móvil, pero porque el alumno cambia algo, no mientras corre** (se acepta): al elegir otra versión del programa (`paso-red` de try, `paso-intercambiar` de Tuplas, `paso-trampa` y `paso-atajo` de Armar una matriz, `paso-trampas` de Mergesort, `paso-peor` y `paso-desordenada` de ¿Cuál es más rápida?), al responder una pregunta (`paso-columna` y `paso-aprobados` de Sumar, que destapan el código; `paso-transpuesta` de Transformar), al armar el programa (`paso-reto` de try, `paso-append` de Agregar y quitar), al cambiar el número (`paso-contar` de Dígitos y bases) o al escribir un dato (`paso-filtros` y `paso-funcion` de Volver a pedir, por la explicación que cambia de alto).
   - **Sí se mueve al correr, poco**: `paso-repetidos` de Quicksort (25 px: la lista partida crece un piso más de lo guardado, y una línea del código se parte en dos al llevar una ficha), `paso-millon` y `paso-mitades` de ¿Cuál es más rápida? (14–28 px), `paso-total` de Sumar (17 px), `paso-codigo` de Mezclar (8 px) y los `paso-jugar` de los proyectos de Búsquedas y Otras estructuras (28 px).
   - **A 1920×950**, `paso-funcion` de Imprimir combinaciones termina con las notas bajo el código (hay que bajar unos 270 px) y `paso-baja` del Candado se pasa 38 px. Se ven ordenados; compactar las tarjetas que esperan a un renglón los haría caber.
   - Al tocar cualquier lección, pasar `node herramientas/seguir-consola.js <lección> detalle` (y `capturar` para ver el lugar guardado).
00a. **Lo que aún no cabe a 1366×657** (registro del 2026-11-12, «Pantalla baja»). Con el modo compacto, de 296 pasos que no cabían quedan 133 (84 ya al entrar). Son de tres clases:
   - **Proyectos y el Candado (45 pasos)**: programas de 26 a 48 líneas; no van a caber. Lo que importa ahí es que el código y lo que se ve se sigan a la vez (columna derecha fija).
   - **Recursión y búsqueda recursiva con pila (34 pasos)**: la consola y la pila quedan fijas al bajar; el código cabe, pero la explicación y los botones quedan 50–250 px bajo el pie (A practicar, Dígitos y bases, Imprimir combinaciones, Recursión 1 y 2). Idea: botones encima del código, o pegados al pie, en esos pasos.
   - **Sueltos (54 pasos)**, casi todos porque crecen al tocar (un mensaje de «Comprobar», otra opción): los más grandes, `paso-corre` de Errores (179 px), `paso-cinta` de Salir antes (163), `paso-preguntar` de Buscar en un texto (134), `paso-usabas` de Funciones de Python (126), `paso-leer` de Tuplas (125), `paso-poner` de Diccionarios (119), `paso-textos` de Listas (112) y tres de Volver a pedir (99–109). Unos 25 se pasan menos de 40 px.
   - Para medirlo: `node herramientas/recorrer-leccion.js <lección> tocar 1366x657` (el tamaño es una opción nueva).
   - **Mirar en una laptop de verdad** si la letra de 15 px se lee bien; si no, subir `font-size` en el bloque «Pantalla baja» de `base.css` (93.75 %).
00. **Probar con alumnos «quién llama a quién» en Recursión 1/7** (ver el registro del 2026-11-10): si el paso nuevo «Una llamada dentro de otra» (las cajas de colores, una por llamada) responde a «¿cómo pasó de abrir(0) a abrir(1)?», y si los dos tiempos de la vuelta en la traza («↩ vuelve a abrir(1)» y luego «▶ sigue») se siguen bien o alargan demasiado (la traza pasó de 24 a 28 toques). Si funciona, llevar `nombra` y `vuelve` a `cuenta_regresiva` (paso 2, donde los títulos son más largos) y a Recursión que devuelve valores. Quedaron sin hacer, de las alternativas que se propusieron: pintar cada tarjeta de la pila del color de su caja, apagar las líneas del `else` cuando termina el caso base y preguntar «¿quién sigue?» en el momento en que termina `abrir(0)`.
0. **Lo que quedó de los arreglos compartidos del 2026-11-08** (ver el registro de ese día, «Arreglos en las piezas compartidas»):
   - **Pasos con traza que aún no caben enteros a 1366×657**: con la pila compacta y `data-visual-fija` se ven juntos el código, los botones y la pila tras bajar unos 200 px una vez, pero el paso entero (enunciado, código de 8 a 14 líneas, explicación y botones) suma unos 600 px. Siguen sin caber del todo: el Candado, «el True baja» (674 px el código y los botones), y la columna fija de Recursión 1 (ida y vuelta), la búsqueda recursiva, Candado 2 y Mergesort 3 (600–700 px: la tarjeta del programa queda bajo el pie hasta bajar del todo). Los pasos de deshacer de Recursión 1 (900 px) no se midieron recorriéndolos. A 1920×1080, en Candado 2 el reparto cambia una vez a mitad de la traza.
   - **Partición reservada**: queda en blanco hasta el primer paso; en el móvil de Quicksort 3, un espacio vacío de unos 220 px. ¿Cuál ordena más rápido? aún no usa `pisos`.
   - **Problemas resueltos, en el móvil**: las notas de más de 5 renglones se desplazan dentro de su caja (con un desvanecido abajo); pasa en 2 a 35 pasos por caso. Acortarlas donde se pueda.
   - **Copias locales que ya sobran**: `.consola__linea--error` en el CSS de una docena de lecciones (ahora está en `base.css`); el `pre-wrap` propio de Quicksort y Mergesort (podría ser `.codigo--partir`); `.lista--sin-dedo` de Mezclar (podría ser `reservarPunteros`); la predicción suelta de Listas 3 con su CSS.
   - **Las trazas `repetible`** (Funciones, Condiciones anidadas) aún reservan el alto del texto inicial largo.
   - **No cabían antes y siguen igual**: Bucles anidados, paso 1 (541–597/540 al ejecutar), Funciones, paso 3 (573/540), el reto de Sumar (557/540), Dos nombres 4 tras la tercera respuesta (554/540).

1. **Matrices, completo (6/6)** (ver el registro del 2026-11-04, «Matrices»). Es el último tema publicado: su proyecto termina en «Volver a la portada».
   **Probar con alumnos** en un móvil de verdad, sobre todo:
   - si los dedos `f` y `c` que se deslizan por los bordes ayudan a seguir los dos `for` (y «`c` da toda la vuelta en cada `f`, como el minutero»);
   - la trampa de `fila = []` afuera (Armar una matriz): si los colores «cada color, una lista» se entienden;
   - si los totales al margen (en naranja) se leen como «lo que se calcula», no como parte de la matriz;
   - el proyecto en el móvil: la sala va antes que el código (31 líneas) con `order` de CSS.
   **Para unificar en `matriz.js`** (cada lección lo resolvió en su página): casillas tocables con teclado (Recorridos, Transformar y el proyecto escribieron su propio `tocable`: quitar el `aria-hidden`, `role="button"`, flechas; propuesta `m.tocable(fn, etiqueta)` que sobreviva a `valores()`), `rechazar([f, c])` (sacudir en rojo; el proyecto usa `celda--sacude`), dos filas que son la misma lista (Armar una matriz: colores por lista y `cambiar` que se reparte; propuesta `m.compartir([[0, 1]])` y `m.crecerFila(f, v, origen)`), una transformación animada con cambio de forma (Transformar, paso 8; propuesta `m.transformar(nueva, origen)`), varias marcas a la vez (vecinos, un par de asientos), un dedo en `len` con lugar debajo (`reservarFuera`), `reservarDedos: "fila" | "columna"`, que las clases de `agregarFila` sobrevivan al repintar, `m.mostrar({ indices })`, `Matriz.codigo` con comentarios por fila, y `maximo` según el alto de la pantalla (tres lecciones eligen 2.35–2.45 rem con `matchMedia` en escritorios de 720 px o menos; mejor una variable de CSS). Fuera de `matriz.js`: la consola por trozos para `print(..., end=" ")` (tres copias), `.codigo--largo` en `base.css` (también en Burbuja y Búsqueda binaria) y `opciones-codigo.js` dentro de `.elegir`.
   **No cabe a 1366×657**: el resumen de Filas y columnas (77 px), los pasos 4 y 7 y el reto de Sumar (45–60 px) y casi todo el proyecto (partes 60–250 px, el reto 300–450 px). Transformar, Recorridos y Armar caben.
   **Desvíos de las convenciones**: Filas y columnas y Recorridos ponen la consola o el mensaje de error dentro de `lab__visual` o `lab__principal` para caber; Armar una matriz pone el dibujo antes de los botones en el HTML; Sumar escribe `# notas: la libreta de al lado` en vez de la matriz completa; Recorridos parte la condición de la orilla en `dentro_f` / `dentro_c` (en una línea no cabía en el móvil).
2. **Revisar con alumnos las mejoras de animación** (ver el registro de abajo) y recoger qué ayuda y qué distrae. Lo que aún no se ha probado:
   - con `prefers-reduced-motion` activado en el sistema: no debe haber vuelos ni confeti, y la flecha y los puntos de corriente quedan quietos;
   - en un móvil de verdad (las pruebas fueron con el navegador a 390 px).
3. **Errores, completo (7/7)** (ver el registro del 2026-11-01, «Errores»). Su proyecto enlaza a Matrices.
   **Probar con alumnos** en un móvil de verdad, sobre todo:
   - si el mensaje en inglés con su línea «En español» se lee, y si los rótulos «dónde / qué línea / qué pasó» ayudan a leerlo de abajo arriba;
   - si la ficha roja del error que vuela al `except` (y rebota si no es su tipo) se entiende como «la red atrapa solo su tipo»;
   - el escáner de Errores al escribir: si se entiende que con un error de escritura no corre ni la primera línea.
   **Python 3.12 frente a 3.13**: los mensajes siguen a 3.12, como dice el plan. 3.13 cambia algunas marcas (`~~~^^^` en las llamadas, sin `^` bajo `x = int(input())`); la última línea del mensaje es igual.
   **Para unificar** (cada lección lo resolvió en su página): el subrayado con `~` (`subrayado` ya está en `mensaje-error.js`; Tipos, Traza, try y el proyecto aún reescriben ese renglón a mano), «Did you forget to import» (Leer un mensaje lo arma a mano), `romper` con un rango `[desde, hasta]` en vez del texto (cae en la primera aparición), los `^` en su propio span tocable, marcar una segunda línea que nombra el mensaje («on line 2», Errores al escribir usa `.linea--mira`), un estado «explotó aquí» en `pila.js` (Traza usa `marco--explota`), `lanzar` con una lista de `except` en orden y que se pueda cancelar, crear el mensaje reservado (invisible) para que la ficha vuele hasta él, la etiqueta «no se ejecuta» que se encima en líneas largas, el escáner de dos fases (Errores al escribir) y la consola con campo, misiones y la emulación de `int()` (Volver a pedir y el proyecto). En `bucle-input.js`: no recortar los espacios del dato (el mensaje debería decir `' veinte'`), cambiar la pregunta entre vueltas, terminar cuando el programa se corta por un error y esperar a las animaciones antes de pedir otro dato.
   **No cabe a 1366×657**: casi todos los pasos piden bajar entre 30 y 200 px tras mostrar un mensaje; el reto de Volver a pedir y el del proyecto (26 líneas), más.
   **Desvíos de las convenciones**: Leer un mensaje usa un cuarto grupo `lab__arreglo` (opciones bajo el código en escritorio, después del mensaje en el móvil).
4. **Problemas resueltos: piloto con 2 casos** (ver el registro del 2026-11-01, «Problemas resueltos» y la sección en CLAUDE.md). **Probar con alumnos** antes de escribir más casos:
   - si la página larga que se lee bajando (caso → conceptos → idea → código → ejecución → preguntas) se sigue, o si prefieren la ejecución antes;
   - si usan la barra de tiempo para rebobinar, los rombos de capítulos y los datos de entrada preparados, o solo tocan ▶;
   - si el rastro de las variables (valores tachados) y el mapa de calor de las líneas ayudan o distraen;
   - en el móvil, el escenario es largo (escena, código, variables y consola apilados) y los controles quedan fijos abajo.
   - con los casos básicos (03 y 04): si un alumno que recién vio Variables sigue el caso entero, y si «¿Siempre cierra la cuenta?» y «¿Y si sale más de 20?» se entienden como el motivo para aprender `if`.
   Siguientes casos básicos (propuestos al autor, sin condicionales ni bucles): el cronómetro de la maratón y el número al revés. Más grandes («Próximamente» en el catálogo): el torneo del salón y el mensaje secreto; también los asientos del cine, el dígito verificador del DNI y las Torres de Hanói.
   **En el móvil, el código del reproductor no se desplaza de lado**: una línea de más de unos 38 caracteres llega a las barras del mapa de calor. Los casos 03 y 04 acortaron sus líneas (y el 04 achica la letra en su página); conviene una solución en `problemas.css` (desplazar el código de lado o angostar la columna del mapa de calor).
5. **Otras estructuras, completo (7/7)** (ver el registro del 2026-10-31, «Otras estructuras»). Va entre Listas y Búsquedas: el tres en raya enlaza a Tuplas y el proyecto de la votación, a Búsquedas.
   **Probar con alumnos** en un móvil de verdad, sobre todo:
   - si la clave colgada encima del casillero (en vez del número) se entiende como «buscar por nombre»;
   - si la bolsa de fichas sueltas transmite «sin orden» y el rebote de un repetido se ve;
   - en el proyecto, el programa completo (37 líneas) con dos preguntas por vuelta.
   **Para unificar** (cada lección lo resolvió dentro de su página): una caja para textos con comillas (`.caja__valor` corta `"Luis"` a `"Lu…`; Recorrer, Contar y Tuplas usan cajas más chicas o anchas), `marcar` de `dicc.js` sin error para `.get()` (Diccionarios pinta el casillero gris a mano) e iluminar todas las claves («`in` mira las claves»), un diccionario vacío que no se vea igual que un conjunto vacío (los dos muestran `{ vacío }`), una lista de diccionarios vertical (Estructuras juntas la arma con `.ldicc*`), `indices: false` en `lista.js` que aún guarda el alto de los índices (Contar lo arregla en la página), y las zonas «Programa / Dentro de la función», las predicciones y los retos de dos espacios en blanco, copiados otra vez.
   **`pasos.js`**: decide si la salida va bajo el código solo al entrar al paso; cuando la salida crece después (al terminar una ejecución o al comprobar), varios pasos se pasan de la pantalla. Recalcularlo entonces ayudaría a todas las lecciones.
   **No cabe a 1366×657**: casi todos los pasos piden bajar entre 50 y 250 px (el programa completo del proyecto, más), como en Listas.
   **Ordenar, completo (7/7)** (ver el registro del 2026-10-31, «Ordenar»). Lo siguiente: planear **Errores** en CLAUDE.md (sus sublecciones) y escribirlo; al publicarlo, añadir «Siguiente» en el Proyecto: la tabla de posiciones y pasar su tarjeta «Próximamente» de la portada a lección.
   **Probar con alumnos** Ordenar en un móvil de verdad, sobre todo:
   - si la lista que se parte en pedazos (`particion.js`) se sigue en quicksort y mergesort, y si las rayas y los estados (trabaja ahora / espera / ya ordenada) ayudan;
   - el código de burbuja en móvil va a 0,68rem para que el segundo `for` quepa: ver si se lee;
   - en ¿Cuál ordena más rápido?, si «un millón de comparaciones por segundo» (burbuja con un millón: unos 6 días; mergesort: unos 19 segundos) convence, y si el paso de `sorted()` (tramos ya ordenados que se mezclan, un modelo simplificado de Timsort) se entiende o sobra.
   **Desvíos de las convenciones**: en Mergesort, pasos 1 a 3, el dibujo va antes de los botones en el móvil con `order` de CSS (`lab--visual-primero`), no por el orden del HTML. En el proyecto, la condición del empate se partió en `menor` y `empate`, y el programa admite como mucho 8 alumnos.
   **No cabe a 1366×657**: las trazas largas (Quicksort 3 a 6, Mergesort 4 y 5, Mezclar 3 a 6), el paso 4 y el reto del proyecto, y algunos retos tras «Comprobar».
   **Para unificar (Ordenar suma más copias)**: las siete lecciones traen su propio contador en pastilla, y varias un coloreador de Python (el código se escribe tal cual y se convierte en `.linea`), una tabla vertical con filas que se intercambian (proyecto) y la ayuda para tocar casilleros con el teclado. Ideas para `lista.js`: `marcar([a, b])` para el par que se compara, y reservar el lugar de los punteros aunque estén ocultos. Para `traza.js`: pausar en un paso y esperar la respuesta del alumno (Mezclar lo hace a mano). Para `opciones-codigo.js`: no atenuar lo común cuando lo que cambia es el orden de las líneas (Intercambiar vecinos, paso 7). `Pasos.feedback` solo acepta texto plano.
   **Revisar** (aviso del agente del proyecto, sin comprobar): en `lecciones/busquedas/proyecto/`, las opciones de varias líneas podrían salir con sangría doble en el espacio en blanco (el `.hueco` es `inline-block` y además se le suma la sangría).
   **Búsquedas, completo (7/7)** (ver el registro del 2026-10-31).
   **Probar con alumnos** Búsquedas en un móvil de verdad, sobre todo:
   - si los punteros `inicio`, `medio` y `fin` bajo la lista se siguen al deslizarse, y si los casilleros tapados se entienden como «la PC no ve hasta comparar»;
   - en ¿Cuál es más rápida?, si el costo de `sorted` (contado con el `sort` de JavaScript, «unas N comparaciones») convence o confunde;
   - en el proyecto, que `preguntas += 1` va antes del `input`: una respuesta inválida también cuenta como pregunta.
   **Para unificar** (cada lección lo resolvió dentro de su página): el contador de comparaciones (pastilla con salto), un coloreador de Python para escribir el código en JS en vez de los `<span>` a mano, la tabla de seguimiento (Búsqueda binaria y Recursión que devuelve valores), la regla 1–N que se encoge (Partir a la mitad y el proyecto, copiada de Bucles) y tocar casilleros con el teclado (Buscar uno por uno y Partir a la mitad; `lista.js` pone `aria-hidden` en la lista). Pasarlos a `assets/` cuando una lección más los necesite.
   **No cabe a 1366×657**: los pasos con el código completo de la binaria (14 líneas) más la tabla, la pila de la recursiva (13 líneas) y el reto del proyecto (20 líneas y consola) piden bajar entre 100 y 300 px, como las lecciones de Recursión.
   **Listas, completo (8/8).**
   **Probar con alumnos** las lecciones de Listas en un móvil de verdad, sobre todo:
   - si los casilleros que se corren al insertar y quitar (Agregar y quitar) se siguen con la vista;
   - si «dos etiquetas, una lista» (Dos nombres, una lista) se entiende o hace falta otra imagen (p. ej. flechas);
   - el tres en raya: tocar el tablero y escribir fila y columna en la consola (el programa del reto tiene 48 líneas).
   **Detalles vistos**: en móvil, las cintas de frases largas (De texto a lista) usan casillas de 1.3rem y se leen pequeñas; en la cuadrícula, el casillero marcado sube 4 px (en las pruebas parece una lista partida en dos filas).
   **Texto a fondo, completo (5/5).**
   **Probar con alumnos** el ahorcado en un móvil de verdad (en el reto, el tablero y las misiones van antes que el programa, que tiene 31 líneas) y si se entiende que repetir una letra que no está quita otra vida (el programa no lo revisa; podría ser una mejora con `if nueva in dichas:` y `continue`).
   **Probar con alumnos** si se entiende el `-1` de `.find()` (paso «Antes y después de la @»: sin @, `correo[:-1]` corta la última letra sin dar error).
   **Probar con alumnos** las tijeras de Rebanadas en un móvil de verdad (arrastrar y tocar la cinta; usan `touch-action: none`, así que sobre la cinta la página no se desplaza) y si «los números van en los cortes» se entiende.
   **Detalle visto**: en móvil, las líneas largas se desplazan en vez de caber (la de `print(▢)` en el reto de Métodos, con la cadena elegida dentro; las opciones sí se parten en dos líneas).
   **Recursión, completa (7/7).** Se añadieron Dígitos y bases, Imprimir combinaciones, A practicar y Proyecto: el candado (ver el registro del 2026-10-28). Para afinar con el autor y con alumnos:
   - **Dígitos y bases** tiene 10 pasos; si se hace larga, el paso de las luces (3) se puede quitar o juntar con el 4. El control de la base llega a 10 para ver que `a_base(n, 10)` devuelve el mismo número.
   - **Imprimir combinaciones**: los emojis del árbol de piedra, papel o tijera miden unos 11 px a 390 px; ver si se leen en un móvil de verdad. En móvil, la flecha de salto tapa el final de las líneas largas de la poda y del reto (el detalle de abajo).
   - **A practicar**: si los 12 ejercicios son demasiados o pocos, y si el balance «¿Cómo te fue?» ayuda. Guarda los resultados en `lpa:progreso` (`resultados` dentro de `recursion-practica`).
   - **El candado** lee `secreta`, una variable de afuera de la función (`return clave == secreta`); Variables locales no lo cuenta. Ver si se entiende o si conviene pasarla como parámetro.
   **Probar con alumnos** el paso «Una función que se llama dos veces» (Árbol de llamadas) tras la mejora del 2026-10-28: si la fila de valores bajo la línea 5, las fichas bajo cada llamada y la llamada con «↑» en las tarjetas ayudan a seguir quién llama a quién, o si hay demasiado bajo la línea 5. Si funciona, llevar `espera` a Recursión que devuelve valores y a Funciones que usan funciones.
   **Probar con alumnos** si la vuelta se entiende ahora (tarjeta «pausada/sigue», fichas bajo la línea y rótulo «Ahora corre»), y si las fichas o el rótulo distraen.
   **Torres de Hanói, guardada**: ya no es el proyecto de Recursión (lo es el candado). Sigue en `lecciones/recursion/proyecto/`, intacta y con su clave `recursion-proyecto`, pero no está en la portada ni la enlaza ninguna lección; queda para otro ejemplo (un extra o un reto). Su etiqueta aún dice «Recursión 4/4 · Proyecto»: cambiarla cuando se le dé su nuevo lugar.
3. **Probar con alumnos las mejoras de la vuelta en Recursión** (ver el registro del 2026-10-27):
   - si los colores de ida (naranja, punteado) y de vuelta (azul) se distinguen y se entienden, también con daltonismo (la raya de la consola cambia de forma, no solo de color);
   - si la cuenta que crece y se encoge (Recursión 2/4) se lee bien en el móvil cuando ocupa dos líneas (con `factorial(5)`);
   - si la tabla de seguimiento se usa luego para trazar en papel (se podría pedir que la llenen ellos en un reto);
   - si «Ahora la vuelta la haces tú» en el Árbol de llamadas es demasiado largo (4 vueltas) o demasiado fácil (las hojas vuelven solas).
4. **Pila con «pausada en la línea N» en Funciones que usan funciones**: hoy sus tarjetas dicen «esperando a suma()». Podría usar `linea`, `falta`, `recibe` y `codigo`/`rotulo` como la Recursión (`total = ▢` → `total = 31`).
5. **Flecha de vuelta en las otras lecciones de Funciones.** Solo Funciones 1/7 marca `flecha: true` al volver de una función. Variables locales ya también. En Varios parámetros, Funciones que deciden y Funciones que usan funciones, la flecha sale al llamar (sube al `def`), pero no al volver con `return` (baja a la llamada). Basta con añadir `flecha: true` al paso de la traza que vuelve a la línea de la llamada.
6. **Proyectos: armar el programa en vez de elegirlo.** Ideas que quedaron de la revisión, sin hacer:
   - arrastrar y soltar líneas para ordenarlas (CLAUDE.md lo pide en Pedagogía; hoy solo arrastran «Texto y números» y los discos de las Torres de Hanói);
   - un panel «Tu programa» que crece con cada parte resuelta y que al final se ejecuta.
7. **Escritorio en una pantalla** (ver el registro del 2026-10-29): revisar en una PC de verdad si el nuevo reparto se entiende (enunciado arriba a la izquierda, animación a la derecha) y seguir con lo que aún no cabe a 1366×657.
8. **Detalles menores vistos al probar:**
   - en móvil, si una línea es más ancha que la pantalla, la flecha de salto pasa por encima del texto de esa línea;
   - la copia que vuela a la consola es pequeña (tamaño de código, escalada); podría salir algo más grande;
   - la portada no tiene animación (p. ej. el camino de sublecciones se podría ir rellenando).

9. **Español neutro: casos dudosos que quedaron sin tocar** (decidir con alumnos o con otra persona de Perú):
   - «bombilla» en Combinar condiciones (circuitos de `and`/`or`) → ¿«foco»? (es lo habitual en Perú y México, pero «foco» también significa otra cosa);
   - «Entradas del zoo» en Condiciones anidadas → ¿«zoológico»?;
   - «Ojo:» (6 veces, en Bucles, Salir antes, Recorrer un texto y Condicionales) → ¿«Cuidado:»?;
   - «meter» («Si metes un if…», «Metemos caramelos», «lo que quieras meter en el texto») → ¿«poner»?;
   - «slider» en Funciones que usan funciones («Mueve el slider…»): en el resto de lecciones se dice «control».

### Cómo se probó

Con Playwright, que ya está en el entorno de la nube (`/opt/node-tools/node_modules/playwright`, Chromium en `/opt/pw-browsers`), sin instalar nada en el repo. Para los casos de Problemas resueltos, la prueba ya está en el repositorio: `node herramientas/probar-caso.js <caso>` (y `catalogo`). Para las lecciones, unos scripts sueltos (no guardados) recorren cada lección: marcan todo el progreso en `localStorage` (`lpa:progreso`), pulsan «Ejecutar línea» en cada paso, comprueban que no haya errores de JavaScript ni restos de animaciones, y sacan capturas en escritorio (1280 px) y móvil (390 px) en `capturas/`.

## Registro de cambios

### 2026-12-22 · ¿Es año bisiesto?: Python «agrupa» el `and` antes que el `or`

Decía «hace», que suena a orden de evaluación. La precedencia dice cómo se agrupa la expresión; Python evalúa de izquierda a derecha y para cuando ya sabe el resultado.

### 2026-12-22 · Las mejoras de cinco casos se ejecutan, y el diagrama cambia con ellas

Lo pidió el autor después del reloj: que la mejora del bloque 6 no quede en unas líneas sueltas, y que el diagrama de flujo muestre la misma versión.
- **Versiones nuevas** (selector sobre el código, líneas nuevas en verde, botón en la nota final y «Ejecutarlo con … ↑» en el bloque 6): La cuenta «Al céntimo» (100 entre 3: uno paga 33.34), Buses «Parejo» (49 alumnos: 9 o 10 por bus), El triángulo «Con tolerancia» (dato nuevo: 0.5, 1.2 y 1.3), El día de mañana «Con la revisión» (dato nuevo: 31/4, «Esa fecha no existe») y ¿Es primo? «Hasta la raíz» (97 con 8 pruebas en vez de 95). Salidas comprobadas con python3.
- **Diagrama por versión** en esos cinco y en el reloj (`Flujo.versiones`): lo que cambia, en verde; diagrama y reproductor cambian juntos.
- **Reproductor**: el selector de versión queda a la vista cuando el código se desplaza; al cambiar a un programa más largo o más corto, se queda antes de la primera línea que cambia.
- `probar-caso.js` prueba los tres tamaños a la vez.

### 2026-12-22 · El reloj que da la vuelta: el programa corregido se puede ejecutar

Lo notó el autor: con 9 + 3 el programa decía «Serán las 0» y el arreglo era una línea suelta en los detalles.
- **`reproductor.js`: versiones de un programa** (`versiones`, `rep.version(v)`, `rep.probar(v, k)` y `probar` en un paso). Selector «Primer intento / Corregido» sobre el código, la línea que cambia en verde y un botón «Probar el arreglo ▸» en la nota del fallo. Los casos sin `versiones` no cambian. `probar-caso.js` ejecuta cada dato con cada versión.
- **Enunciado del reloj**: el segundo ejemplo es 9 + 3 → «Serán las 12», y «Vueltas» son las veces que la aguja marca las 12, contando salida y llegada (antes, «vueltas completas», que con 9 + 5 o saliendo a las 12 no cuadraba con `total // 12`). Comprobado contando hora por hora con python3 (1 a 12, hasta 399 horas).
- **Detalles**: «Mil horas» y «¿Y hacia atrás?» también daban 0 en vez de 12; ahora usan el arreglo.

### 2026-12-21 · Sliders que saltaban al moverlos

El autor lo vio en «¿Cuánto necesito en el final?», bloque 5: el slider de 0.5 en 0.5 no se sentía fluido. No era el paso: la barra comparte fila con su etiqueta y, al pasar de «Final: 13» a «Final: 6.5» o «Final: 0», cambiaba de ancho (hasta 23 px) y se corría bajo el mouse. Pasaba en los 15 casos con sliders y, en escritorio, en Condiciones anidadas (la traza de la edad) y Funciones que deciden (el slider de nota), en los dos idiomas.
- **El número guarda el ancho de su valor más largo**: `data-ancho="00.0"` (`base.css`). En El papel hasta la Luna, la etiqueta larga va en su propio renglón (`etiqueta-larga`).
- **La barra tampoco sube ni baja**: en 12 casos (casi siempre en el móvil), un texto que pasaba a dos renglones movía el bloque, que va centrado; ahora guarda su alto. Lo mismo en el móvil en Fórmulas (los caramelos) y ¿Cuál es más rápida?, en los dos idiomas.
- Herramienta nueva: `node herramientas/medir-sliders.js` (las 76 páginas con sliders a 1366×657 y 390×844, menos de un minuto): de 107 avisos a 0.

### 2026-12-21 · Marcadores de progreso para probar rápido

Para no tener que hacer las lecciones al probar: `herramientas/marcador-progreso.html` trae tres marcadores del navegador (se arrastran a la barra de marcadores, o se copian): «✓ Completar todo» (todas las lecciones de la página abierta: la portada, el catálogo de casos o la lección), «✓ Completar hasta…» (en la portada, lista los temas numerados: `6` marca del 1 al 6, `9-11` solo esos) y «↺ Borrar progreso». Escriben en `lpa:progreso` con `completada: true` y `maximo: 999`, que además desbloquea todos los pasos de la lección. Probado con Playwright en la portada en español y en inglés (18 lecciones hasta el tema 3, 79 con todo, 0 al borrar). No toca ninguna página del sitio.

### 2026-11-23 · Listas dentro de listas: la franja verde del tablero

El autor notó que en «¿Qué da cada una?» (paso 4, con los números escondidos) la franja verde de las filas contadas no quedaba encuadrada: los números de fila y de columna, escondidos, guardan su lugar, y la franja pintaba la fila entera (corrida a la izquierda y más alta en la primera fila). Ahora pinta solo los casilleros de cada fila, con un `::before` que no ocupa lugar (así tampoco salta nada cuando aparecen los números al acertar las tres). En español e inglés. Segundo arreglo (el autor aún veía los casilleros cortados): la franja de una fila tapaba el borde de abajo de la de arriba y subía más de lo que bajaba. Ahora todas las franjas van detrás de todos los casilleros (`isolation` en la fila de filas), su alto es el de un casillero (`--alto-casillero`, que mide la lección con un `ResizeObserver`) y las filas de ese tablero se separan 0.8rem: el mismo margen arriba, abajo y a los lados.

### 2026-11-29 · Curso en inglés: Matrices (y el curso completo)

- **Las 6 lecciones de Matrices en inglés** (`en/lessons/matrices/`, `build/`, `sums/`, `walks/`, `transform/`, `project/`), con su tarjeta en `en/index.html`; la calculadora de Errores termina en «Next: Matrices →» y la sala de cine en «Back to the course →». Con esto **todo el curso está en inglés** (79 lecciones). La tarjeta de aviso del final de `en/index.html` dice ahora «Solved problems, in Spanish for now» y lleva a `problemas/index.html`.
- **`matriz.js` en inglés** (con `lang="en"`): los dedos por defecto son `r` y `c` (en español, `f` y `c`) y una matriz vacía dice «[ ]  empty».
- **`recorrer-leccion.js`**: la flecha (`::after`) de las fichas `.matriz__dedo` asoma a propósito por fuera de la ficha; ya no cuenta como «texto que se sale» (era un aviso falso en todas las lecciones de Matrices).
- Nombres: `grades` (la libreta), la fila `r` en vez de `f` (`grades[r][c]`, `t[c][r] = m[r][c]`, `return r, c`), `row`, `matrix`, `table`, `identity`, `average`, `highest`, `best_r` / `best_c`, `lowest_subject`, `passed`, `total` (la suma de una columna y la matriz suma de Transformar), `raised` y `midterm` (mismo largo que `nuevas` y `parcial`), `mirror`, `transpose`, `heights`, `peaks`, `inside_r` / `inside_c`, `up` / `down` / `left` / `right`; los cursos, `Math` / `Eng` / `Art` (y `Hist`). La sala de cine: `theater`, `book`, `free_seats`, `side_by_side`; el asiento libre es `"-"` (en español `"L"`; no `"O"`, que se confunde con un cero) y el ocupado `"X"`; se termina con `"done"`.
- **Arreglos en los dos idiomas**: en Filas y columnas, la consola del paso 4 solo dejaba lugar a una línea (la primera quedaba tapada por el título «Salida»): ahora guarda el alto de las dos; el código del reto se salía por la derecha en el móvil: ahora se parte (`codigo--partir`) y guarda desde el principio el alto de la opción más larga. En Diagonales y vecinos, el código del paso 4 se salía 10 px en el móvil: letra un poco más chica.
- **Retos** (bloque `RETO-LAB` en cada lección, los dos idiomas): ahora caben al acertar a 1366×657, 1280×800 y 1024×700 los de Filas y columnas (era +28 a +110), Armar una matriz (+101 a +135), Sumar (+167 a +231), Diagonales y vecinos (+122 a +214), Transformar (+82 a +188) y las 5 partes del proyecto (+51 a +193). En el móvil, al acertar se esconden las opciones (la respuesta se lee en los espacios en blanco) y lo importante queda junto; en Armar una matriz, solo cuando los **dos** espacios en blanco están bien (con uno solo, el alumno no podía arreglar el otro).
- **`responder-retos.js`** no responde los retos con grupos de botones (Filas y columnas): se midieron a mano.
- Siguen sin caber (igual en los dos idiomas): el paso 6 de Transformar (+5 a 1366); la consola baja 44 px en el móvil en el paso 7 de Transformar y hasta 59 px en el paso 4 de Armar una matriz al cambiar de versión; en el proyecto, algunas respuestas malas (+50 en la parte 3) y, en el móvil, la línea de la respuesta queda sobre la sala, lejos del mensaje; el reto completo y el resumen del proyecto a 1366×657; en un móvil de 360 px, una línea del reto de Diagonales y vecinos en inglés se pasa 20 px con la opción más larga. En Sumar, al acertar las opciones se esconden sin botón «Probar otra opción» (vuelven al repetir la lección).
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y medidas de los retos dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (la sala de cine jugada entera y llenada hasta los 40 asientos), sin errores ni texto en español a la vista; un solo `<style>` por página. `en/portada` sin errores.

### 2026-11-27 · Botones del resumen descentrados en Leer un mensaje de error (inglés)

- **Causa**: `en/lessons/errors/index.html` tenía `<style>` escrito dos veces seguidas. El segundo queda como texto dentro del CSS y anula la primera regla que le sigue, que era `.fila-botones` (sin `display: flex` ni `justify-content: center`): los botones del resumen quedaban pegados a la izquierda. Se quitó el repetido.
- **Lo mismo en el tres en raya en inglés** (`en/lessons/lists/project/`): `<style>` y `</style>` repetidos; la regla anulada era la de `:root` con `--color-o` (la ficha O se veía sin su color). Arreglado.
- **Revisión de todo el sitio**: un script abre el resumen de cada lección (español e inglés) a 2000×640 y compara el centro de los botones con el de la tarjeta: solo estaba descentrada esa. Otro revisa que ningún `<style>` tenga una etiqueta HTML adentro y que `<style>` y `</style>` estén parejos: ya no queda ninguno (el `<module>` de Cada error con su nombre es un comentario de CSS).
- La guía de traducción (`herramientas/TRADUCIR-UNA-LECCION.md`) pide ahora revisar que el archivo tenga un solo `<style>` y un solo `</style>`.

### 2026-11-27 · Curso en inglés: Errores

- **Las 7 lecciones de Errores en inglés** (`en/lessons/errors/`, `syntax/`, `types/`, `traceback/`, `try/`, `ask/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Matrices and the solved problems are being translated»); la tabla de posiciones termina en «Next: Errors →» y la calculadora en «Back to the course →». Mismas claves de progreso, mismos pasos y mismos ids.
- **`mensaje-error.js` en inglés** (con `lang="en"`): los rótulos «where», «which line», «what happened», el archivo por defecto `program.py`, las etiquetas para lectores de pantalla y, en vez de «En español», **«In plain words»**: en inglés el mensaje de Python ya se entiende como texto, así que `traduccion` es una explicación sencilla para principiante («Python knows nothing called `nme`. You probably meant `name`.»), del mismo largo que la traducción española para que nada cambie de alto.
- **`base.css`**: con `partir-codigo` (móvil), los espacios en blanco (`.hueco`) heredaban la sangría negativa y tapaban el código (Volver a pedir un dato, en los dos idiomas): `.partir-codigo .codigo .hueco, .codigo--partir .hueco { text-indent: 0; }`.
- **Mensajes de Python 3.12** (`python3.12` está instalado; `python3` es 3.13 y cambia algunas marcas): todos los mensajes, marcas `^^^` / `~~~^^^`, números de línea y sugerencias se sacaron ejecutando los programas en inglés. Ojo con las sugerencias: para `nmae` Python no sugiere nada (intercambiar dos letras le cuesta demasiado), así que el nombre mal escrito es `nme` (`Did you mean: 'name'?`), y `puntos` pasó a `score` (con `points` sugiere `'print'`). Errores al escribir genera sus mensajes con un script que corre cada programa con 3.12 (reproduce exactamente los del español).
- Nombres: `name`, `grade` / `grades`, `age`, `average(grades)`, `report`, `room_a` / `room_b`, `final_grade(exam, extra)`, `total`, `count`, `text`, `ask_grade(prompt)`, `line`, `errors`, `greet`; datos «fifteen», «twenty», «eight»; la palabra para terminar es `"done"`; el archivo de la calculadora, `calculator.py`. El glosario de Cada error con su nombre («Inglés de errores») pasó a «Programmer words».
- **Retos y pasos** (arreglados en los dos idiomas con un bloque `RETO-LAB` en cada lección): ahora caben al acertar a 1366×657, 1280×800 y 1024×700 el paso 1 de Leer un mensaje (era +172 a 1366 al ejecutar todo), el reto de Errores al escribir (+52 a +118), el detective de Cada error (+11 a +82; el caso 2 queda +3 a 1366), el de El error viene de una función (+9), el de try y except (+150 a +225), el de Volver a pedir (+80 a +126; a 1366 queda +5) y las 5 partes del proyecto (hasta +336). En el móvil: El error viene de una función ganó un botón «↺ Probar otra opción» (al acertar queda solo la elegida); en Errores al escribir la página baja sola al mensaje tras una ejecución fallida y a los arreglos al tocar la línea correcta; en Leer un mensaje se quitó el «Ejecutar otra vez» repetido.
- **`responder-retos.js` no responde ningún reto de Errores** (se prueban con botones propios, tocando una línea o con datos): los agentes los midieron con scripts sueltos (en la carpeta temporal de la sesión). Convendría que la herramienta sepa tocar «▶ Probar el arreglo» y los interruptores de línea.
- Siguen sin caber (igual en los dos idiomas): en el móvil, el reto de Leer un mensaje entero (código, consola, mensaje, pista y opciones), 4 de las 5 partes del proyecto (el mensaje largo), las respuestas malas de casi todos; en escritorio, el reto de Volver a pedir al entrar (14 líneas y tres grupos de espacios en blanco) y tras un espacio en blanco malo (aparece el mensaje), y algunas respuestas malas (try y except +22 en inglés a 1024, El error viene de una función +20 en español a 1366, el proyecto hasta +53); el paso 0 de Cada error (+35 a 1366) y el de «¿Qué imprime?» de try y except tras respuestas malas.
- **Detalles que no se tocaron en español**: al mensaje del paso 1 de try y except y a los de Volver a pedir un dato les faltan los `^^^` que Python 3.12 imprime (en inglés también faltan en Volver a pedir, para que sigan iguales; en try y except el inglés sí los tiene); `reprPy` de Volver a pedir no duplica una barra invertida.
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y medidas a mano de los retos dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (la calculadora jugada entera con sus 6 misiones), sin errores ni texto en español a la vista. `en/portada` sin errores.

### 2026-11-24 · Curso en inglés: Ordenar

- **Las 7 lecciones de Ordenar en inglés** (`en/lessons/sorting/`, `bubble/`, `quicksort/`, `merge/`, `mergesort/`, `compare/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Errors, matrices and the rest…»); la PC que adivina termina en «Next: Sorting →» y la tabla de posiciones en «Back to the course →». Mismas claves de progreso, mismos pasos y mismos ids. **`particion.js`**: su etiqueta para lectores de pantalla por defecto ahora sale en inglés con `lang="en"`.
- Nombres: `items`, `grades`, `names`, `temp` (el `aux`), `bubble(items)`, `swapped` (`hubo_cambio`), `ordered`, `pivot`, `smaller` / `larger`, `merge(a, b)`, `result`, `mid`, `left` / `right`, `sort_table(names, grades)`, `lower`, `tie`, `parts`, `line`; la palabra para terminar es `"done"`. Los números y los nombres de personas no cambian, así que los conteos de comparaciones e intercambios y los desempates alfabéticos dan lo mismo. En ¿Cuál ordena más rápido?, coma de miles y punto decimal en el texto («1,000,000», «×4.1», «500 billion»); los literales de Python, sin separador.
- **Español**: el contador del reto del proyecto decía «1 comparaciones» / «1 intercambios»; ahora usa el singular. En Intercambiar vecinos, «El orden importa» ganó un botón «↺ Probar otra opción» en el móvil (al acertar queda solo la elegida).
- **Los retos al responder** (arreglados en los dos idiomas con un bloque `RETO-LAB` en cada lección): ahora caben al acertar a 1366×657, 1280×800 y 1024×700 el paso «El orden importa» de Intercambiar vecinos (era +86 a 1024), el reto de Burbuja (+162 a +226), los dos pasos con `<select>` de Quicksort (hasta +144; a 1024 quedan a 2–5 px del borde), el de Mezclar (+5 a +53), el de Mergesort (+33 a +50), el de ¿Cuál ordena más rápido? (+34 a +76) y las 5 partes del proyecto (hasta +433). En el móvil, al acertar se esconden las opciones si la respuesta se lee en el espacio en blanco y lo importante queda junto (Burbuja en español se pasa 4 px; la parte 3 del proyecto, 693/695).
- **`responder-retos.js` no responde** Quicksort y Mergesort (`<select>`) ni ¿Cuál ordena más rápido? (fichas y campos de número): se midieron con scripts sueltos (en la carpeta temporal de la sesión).
- Siguen sin caber (igual en los dos idiomas, ya estaba así): en el móvil, «Una línea cambiada» de Quicksort (+87 en español, +111 en inglés: tres versiones con su explicación) y el reto de ¿Cuál ordena más rápido? (cinco preguntas que ya no cabían antes de responder); las respuestas **malas** del proyecto en escritorio (hasta +177 a 1366) y de ¿Cuál ordena más rápido? (si las cinco están mal, +70 a +176); los pasos con código de 15 líneas de Quicksort y dos de Mergesort a 1366×657; el reto y el resumen del proyecto. La consola se mueve en el móvil en «Dos notas iguales» de Quicksort (hasta 25 px), en las trampas de Mergesort (hasta 48 px; una vez más en inglés) y en el paso 2 de Mezclar (8 px, con la consola vacía).
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` (o un script a mano) dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (el proyecto jugado entero, con empates, datos mal escritos, «Done», el tope de 8 alumnos y las misiones), sin errores ni texto en español a la vista. `en/portada` sin errores.

### 2026-11-24 · Curso en inglés: Búsquedas

- **Las 7 lecciones de Búsquedas en inglés** (`en/lessons/searching/`, `conditions/`, `half/`, `binary/`, `recursive/`, `compare/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Sorting, errors and the rest…»); la votación termina en «Next: Searching →» y la PC que adivina en «Back to the course →». Mismas claves de progreso, mismos pasos y mismos ids.
- Nombres: `search(items, x)`, `low` / `mid` / `high` (no `end`: los alumnos lo conocen de `print(..., end="")`), `grades`, `names`, `positions`, `first_failing`, `grade_of`, `failing`, `last_failing`, `first_with_20`, `seats` con `r` y `c`, `linear_search` / `binary_search` en ¿Cuál es más rápida? (no `binary`, que nombra la función de Recursión), `questions`, `answer`. **Las fichas de los punteros muestran su clave** (`l.punteros({ low: 0, … })`): en Búsqueda binaria un mapa `PUNTERO` traduce las claves internas (`inicio`, `medio`, `fin`). El juego del proyecto responde `"higher"`, `"lower"` o `"yes"`; el caso especial de «sí» con tilde pasó a `"y"` (para Python, `"y"` no es `"yes"`). Los nombres de personas no cambian, así que las listas de nombres siguen igual de ordenadas.
- Partir a la mitad: el diccionario de papel tiene 43 palabras en inglés (ant, apple, bear … zebra) con las buscadas (mango, sun, ant, zebra) en los mismos lugares que en español (24, 35, 0, 42): las mismas páginas abiertas (4, 6, 6, 6). En el móvil, dos explicaciones del paso 9 se acortaron en inglés (pasaban a 3 renglones y la consola bajaba 28 px). ¿Cuál es más rápida?: los números grandes con coma de miles en el texto («1,000,000»), sin separador en el código Python.
- Buscar uno por uno: la tabla de mejor y peor caso sacaba su clase partiendo el texto en español («mejor caso» → `--mejor`); ahora usa un mapa. Búsqueda binaria: `mover()` leía una letra de la opción por su posición (`charAt(6)` → `charAt(4)`). El proyecto: el espacio en blanco elegido se ve en línea (antes sus líneas 2 a 4 salían con sangría de más, en los dos idiomas).
- **Español**: ¿Cuál es más rápida?, paso 1, decía «1 comparaciones»; ahora «1 comparación».
- **Los retos al responder** (medidos en español antes de traducir; arreglados en los dos idiomas con un bloque `RETO-LAB` en cada lección): Buscar uno por uno (+111 a +144 px), Buscar con condiciones (+315 a +321), Búsqueda binaria (+162 a +211), con recursión (+55 a +61), ¿Cuál es más rápida? (+40 a 1024, +160 con respuestas malas) y las 4 partes del proyecto (+187 a +665) ahora caben al acertar a 1366×657, 1280×800 y 1024×700; Partir a la mitad ya cabía. En el móvil, al acertar se esconden las opciones si la respuesta se lee en el espacio en blanco, y la línea del código, las pruebas, el mensaje y el botón quedan juntos (Buscar uno por uno se pasa 2 px). ¿Cuál es más rápida?, en el móvil, sigue más alto que la pantalla (cuatro preguntas que ya no cabían antes de responder; cada pista va junto a su pregunta).
- **`responder-retos.js` no responde varios retos del tema**: el de Buscar uno por uno (se prueba con un botón propio, no con «Comprobar»), el de Búsqueda binaria (dos grupos de botones, no radios), el de con recursión (dos `<select>`) y el de ¿Cuál es más rápida? (fichas y campos de número). Los agentes los midieron con scripts sueltos (en la carpeta temporal de la sesión). Convendría enseñarle a la herramienta los botones de los espacios en blanco y los `<select>`.
- Siguen sin caber (igual en los dos idiomas, ya estaba así): respuestas **malas** de Búsqueda binaria (la peor, +40 en español y +13 en inglés a 1024; +8 en español a 1366) y del proyecto (+41 a +518), y en el móvil las malas de casi todos (las opciones siguen a la vista); el paso 1 de Búsqueda binaria a 1366×657 (+33) y los pasos con código largo de Búsqueda binaria con recursión. La consola se mueve en el móvil en ¿Cuál es más rápida? (pasos 2, 4, 5 y 6: 148, 14, 28 y 74 px) y en el proyecto (paso 5, 28 px, cuando las fichas `low` y `high` de la recta chocan y bajan un piso).
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` (o un script a mano) dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (el juego del proyecto jugado entero: una partida normal, la 7.ª pregunta, hacer trampa, respuestas inválidas y el reto de 1 a 1000 en 10 preguntas), sin errores ni texto en español a la vista. `en/portada` sin errores.

### 2026-11-24 · Curso en inglés: Otras estructuras

- **Las 7 lecciones de Otras estructuras en inglés** (`en/lessons/structures/`, `dictionaries/`, `loop/`, `count/`, `sets/`, `together/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Searching, sorting and the rest…»); el tres en raya termina en «Next: Other structures →» y la votación en «Back to the course →». Mismas claves de progreso y mismos pasos. Las piezas compartidas (`lista.js`, `dicc.js`, `conjunto.js`) no tenían más texto visible en español.
- Nombres: `grades`, `names`, `students`, `passed`, `best`, `highest` / `lowest`, `extremes(values)` (no `lista`: `list` es una función de Python), `date` y `day, month, year`, `temp` (el `aux`), `to_hours(total)` en el reto de Tuplas, `prices` y `cart` (bread, cheese, milk, juice; el total sigue en 13), `counts`, `votes`, `voted`, `candidates`, `winner(votes)`, `classroom`, `missing`, `colors` (red, blue, green, black), `soccer` / `chess`, `seen`, `common`, `distinct`; en Estructuras juntas las claves `"name"` / `"grade"` y `scores` para la lista de cada alumno. En el proyecto, «fin» es `"done"` y el programa compara con `"Done"` (por el `.title()`).
- Textos que cambiaron guardando lo que el ejercicio necesita: la frase de Contar «el sol y el mar y el cielo» → «a cat and a dog and a cow» (8 palabras, una ×3 y otra ×2 en los mismos lugares; «the sun and the sea and the sky» pasaba el `maxlength` de 30); «si no si si no» → «yes no yes yes no»; el reto de Conjuntos «pera» / «perro» → `"bear"` / `"berry"` (3 letras en común, `-` deja solo la «a», la segunda repite la «r»). En Conjuntos, paso 3, `{"red", "blue", "green"}` salía en el mismo orden en que se escribió (el orden lo da el hash de `conjunto.js`): se escribe `{"green", "blue", "red"}`, que sale `{'red', 'blue', 'green'}`.
- **Los retos al responder** (medidos en español antes de traducir: no cabía ninguno; +77 a +366 px en escritorio y las 6 partes del proyecto, +155 a +385). Cada agente los arregló en su lección **en los dos idiomas** (bloque `RETO-LAB` del CSS; en el proyecto, las pruebas pasan al HTML bajo el código). Ahora todos caben al acertar a 1366×657, 1280×800 y 1024×700; en el móvil, la línea del código, las pruebas, el mensaje y el botón quedan juntos (la parte 2 del proyecto, 700/695). Recetas: el panel de la derecha no se estira; al acertar se esconden las opciones si la respuesta se lee en el espacio en blanco; en escritorio el mensaje y el botón bajo el código y las pruebas bajo lo que se ve (Recorrer, Contar) o bajo el código (proyecto); en el móvil, lo que se ve pasa después del botón (Diccionarios, Contar, Recorrer, proyecto) o se esconde (el diccionario en Estructuras juntas). En el móvil `responder-retos.js` da números altos donde se esconden todas las opciones: se midió a mano.
- **`responder-retos.js` no acierta el reto de Tuplas**: espera 2,2 s tras «Comprobar» y ese reto muestra el mensaje a los 2,7 s (después de la animación). Se midió con un script aparte; convendría que la herramienta espere a que termine la animación.
- Siguen sin caber (igual en los dos idiomas, ya estaba así): respuestas **malas** en escritorio de Recorrer (+80 a +155), Estructuras juntas (`KeyError`, +12 a 1366) y Contar (+9 a 1366), y en el móvil las malas de casi todos (+62 a +147: las opciones siguen a la vista); antes de responder, el reto de Diccionarios (+8 a 1366, +17 en español a 1024); Tuplas pasos 2 y 8, Recorrer paso 6 y Estructuras juntas paso 2 a 1366×657; el `paso-jugar` del proyecto y su consola, que en el móvil se mueve 28 px con el primer voto.
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (la votación jugada hasta un empate, un ganador y «done» sin votos), sin errores ni texto en español a la vista. `en/portada` sin errores.

### 2026-11-23 · Curso en inglés: Listas

- **Las 8 lecciones de Listas en inglés** (`en/lessons/lists/`, `change/`, `loop/`, `sort/`, `text/`, `references/`, `nested/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Other structures, searching, sorting and the rest…»); el ahorcado termina en «Next: Lists →» y el tres en raya en «Back to the course →». Mismas claves de progreso y mismos pasos.
- **Piezas compartidas**: `lista.js`, `dicc.js` y `conjunto.js` dicen «empty» con `lang="en"`; la leyenda en inglés de `opciones-codigo.js` se acortó («In gray, what every option shares. Look at the lines with a bar: that is what changes.»): se partía en dos renglones a 1280 px.
- Nombres: `grades`, `names`, `students`, `passed`, `highest`, `average`, `best`, `in_order`, `podium`, `shopping` (bread, milk, rice, eggs, cheese), `line` / `served` (la fila del cine), `grade_list` y `add_grade`, `add_one`, `board`, `row` / `cell`, la fila del tablero es `r` (no `f`), `turn`, `mark`, `won(t, mark)`, `three(a, b, c, mark)`, `full(t)`, `read(prompt)`; la palabra para terminar de escribir datos es `"done"`. Las notas y los nombres de personas (con tildes: Sofía, Iván) no cambian.
- Frases de De texto a lista y de vuelta: `"it is sunny"` (3 palabras), `"  I agree "`, `"hello to all"` (12 caracteres, 3 palabras, 2 espacios), `list("sun")`, `"jam, tea, pie"` y `"jam , tea,pie "`; la fecha `"21/10/2026"` igual.
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` dan en inglés lo mismo que en español o menos; Playwright por cada paso con respuestas buenas y malas (el tres en raya jugado hasta ganar X, ganar O y empatar), sin errores ni texto en español a la vista.
- **Los retos al responder** (en español no cabían 6 de 7 retos, +27 a +246 px en escritorio, y las 4 partes del proyecto, hasta +684). Arreglos en los dos idiomas, en un bloque `RETO-LAB` del CSS de cada lección:
  - En todos: el panel de lo que se ve ya no se estira en el reto (`min-height: 0 !important` en escritorio) y en el móvil, al acertar, queda solo la opción elegida.
  - **Ordenar y buscar** y **Dos nombres**: además, al acertar se esconden las opciones (la respuesta se lee en el espacio en blanco) y las pruebas y el mensaje van bajo el código. Caben en escritorio.
  - **Recorrer y acumular**: el mensaje va bajo el código y las pruebas, en tres columnas bajo la lista. Cabe (en inglés, +15 a 1024).
  - **Agregar y quitar**: opciones de dos en dos ya desde 1024 px. Cabe en los cuatro tamaños.
  - **De texto a lista** (+1 a +39) y **Listas dentro de listas** (+5 a +19, en inglés menos) quedan cerca.
  - **Proyecto, partes 1 a 4**: como en el ahorcado (`.respuesta` y el programa a la izquierda con el tablero de la parte 1 debajo). Caben salvo la parte 4 (programa de turnos) a 1366×657 (+17 a +43) y a 1024 (+26).
  - En el móvil, `responder-retos.js` da números altos donde ahora se esconden todas las opciones (mide desde la primera visible): se miró con `medir` que el código, las pruebas y el mensaje queden juntos.
- **Para continuar en otra sesión**: `herramientas/TRADUCIR-UNA-LECCION.md` guarda los pasos y las instrucciones para los agentes traductores (antes estaban solo en la carpeta temporal de la sesión); `CLAUDE.md` lo enlaza y describe el bloque `RETO-LAB`.

### 2026-11-23 · Curso en inglés: Texto a fondo

- **Las 5 lecciones de Texto a fondo en inglés** (`en/lessons/text/`, `slices/`, `methods/`, `search/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Lists and the rest…»); el Candado termina en «Next: Text in depth →» y el ahorcado en «Back to the course →». Mismas claves de progreso y mismos pasos.
- **`cinta.js`**: el texto vacío dice `"" (empty)` con `lang="en"`.
- Palabras: se quedaron las que existen en inglés (`"mango"`, `"papaya"`, `"banana"`, `"Cusco"`, `"ana@web.pe"`, `"radar"`, la fecha `"21/10/2026"`, que la lección presenta como día/mes/año). Cambiaron, guardando lo que cada ejercicio necesita: `"luna"` → `"star"` (4 letras distintas), los palíndromos del reto `"oso"` / `"sol"` → `"eye"` / `"sun"`, `"girasol"` → `"rainbow"` (dos palabras que se parten en el corte 4) y el reto `"programa"` → `"program"` (respuesta `"grampro"`), los archivos `"logo.png"`, `"notes.pdf"`, `"lullaby.mp3"` (mismos largos), `"hola Mundo"` → `"good Night"` (10 caracteres, minúsculas y una mayúscula en el mismo lugar), `"me gusta el té"` → `"she likes tea"` (con `"I like tea"` la cinta cambiaba de alto en el móvil y la consola se movía), el reto `"  hola mundo  "` → `"  good night  "`, `"playa.jpg"` → `"beach.jpg"`, `"cereza"` → `"orange"` (tiene una «a» y ninguna «w», como pide la pista). Rebanadas: las etiquetas de las tijeras usaban las claves internas `inicio`/`fin` como texto: ahora un mapa las muestra «start»/«end».
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` dan en inglés lo mismo que en español o menos; un recorrido en Playwright por cada paso con respuestas buenas y malas (el ahorcado, jugado hasta ganar y perder), sin errores ni texto en español a la vista. `llenar-consola.js` no tiene casos de Texto a fondo.
- **Los retos al responder** (medidos en español antes de traducir; arreglados en los dos idiomas):
  - **Cada letra en su lugar y Métodos que transforman, reto** (+114 a +242 px): el panel de la derecha (la cinta, «sale / queremos») se estiraba hasta el final del código y lo que aparece al responder quedaba bajo el pie. En esos retos el panel ya no se estira (`min-height: 0 !important` sobre el que pone `pasos.js`); en el móvil, al acertar queda solo la opción elegida. Caben en los cuatro tamaños.
  - **Buscar en un texto, reto** (+9 en escritorio, +344 en el móvil): al acertar queda solo la elegida; en el móvil se esconde también (la respuesta se lee en el espacio en blanco del código) y las cuatro pruebas van de dos en dos. Cabe en escritorio; en el móvil las pruebas, el mensaje y el botón caben juntos (con la línea del código, unos 50 px más).
  - **Proyecto: el ahorcado, partes 1 a 4** (hasta +1019): al acertar queda solo la elegida y, si el programa tiene un espacio en blanco, también se esconde; en escritorio, el programa a la izquierda (con «Así se arma» debajo en la parte 1) y la respuesta a la derecha (pruebas, mensaje y botón, ahora dentro de `.respuesta`). Caben salvo la parte 1 a 1366×657 (+27). En el móvil `responder-retos.js` da números altos porque mide desde la primera opción visible, que ahora se esconde: mirar las capturas, no el número.
  - Rebanadas ya cabía.

### 2026-11-23 · Curso en inglés: Recursión

- **Las 7 lecciones de Recursión en inglés** (`en/lessons/recursion/`, `values/`, `bases/`, `tree/`, `combinations/`, `practice/`, `lock/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Text in depth, lists and the rest…»); el proyecto de Funciones termina en «Next: Recursion →» y el Candado en «Back to the course →». Mismas claves de progreso y mismos pasos. El Hanói escondido (`recursion/proyecto/`) no se tradujo.
- **`arbol.js`**: la etiqueta del dibujo por defecto dice «Call tree» con `lang="en"` (cada lección pasa además la suya).
- Nombres en el código: `countdown`, `open_box` («I open box 3», «A candy!», «I close box 3»), `count_up`, `power(b, e)`, `sum_digits`, `count_digits`, `binary`, `to_base(n, b)`, `branches(n)` (era `ramas`), `flip(n, tosses)` con `"H"` / `"T"` (cara / sello) y `last`, `play(n, moves)` con rock / paper / scissors, `stairs(left, path)`; en A practicar `reverse_digits`, `count`, `liftoff`, `echo`, `first_digit`, `add_up` (no `sum`), `mult`, `gcd`, `how_many(n, d)`; en el Candado `try_code(n, code, left)`, `secret` y «Open!». Botones nuevos: «Next call ▸» y «Next jump ▸▸». La ficha del programa bajo el código dice «program».
- Adaptaciones: en Recursión 1 la fila de valores bajo la línea 6 se escribe `open_box(1-1) → open_box(0)` (con espacios no cabía en el móvil); en Árbol de llamadas los miles van con coma (21,891) y el orden de las llamadas con «1st … 5th»; en Imprimir combinaciones la fila de valores bajo la llamada pasó de la columna 13 a la 11 (`tosses + "H"`); se acortaron algunas explicaciones que en inglés ocupaban un renglón más (Recursión 1 paso 5 y el reto, Dígitos y bases paso 5, el reto de Árbol de llamadas, la parte 2 del Candado).
- Pruebas (cada lección): `recorrer-leccion.js … tocar`, `seguir-consola.js … detalle` y `responder-retos.js` dan en inglés lo mismo que en español (o menos alto); un recorrido en Playwright por cada paso, con respuestas buenas y malas, sin errores de página ni texto en español a la vista.
- **Los retos de Recursión al responder** (`responder-retos.js` sobre el tema en español, antes de arreglar; los arreglos, en los dos idiomas y solo con CSS salvo mover dos mensajes en el HTML del Candado):
  - **Recursión 1 y Recursión que devuelve valores, reto** (+51 a +417 px): la receta de Funciones que usan funciones: al acertar queda solo la opción elegida (las otras vuelven con «Probar otra opción») y, en escritorio, las pruebas, la nota, el mensaje y el botón a su derecha. Caben en los cuatro tamaños.
  - **Árbol de llamadas, reto** (+120 a +290): al acertar, en escritorio el árbol va a la derecha del código, las opciones (en una fila) y el mensaje; en el móvil se esconden la nota y las opciones que no eligió. Caben en los cuatro tamaños.
  - **Candado, partes 1 y 2** (+93 a +359): el mensaje va bajo las opciones (en la columna del código) y, al acertar, las opciones y la nota se esconden, porque la respuesta ya se lee en el espacio en blanco del código. La parte 1 cabe en escritorio; la parte 2 aún se pasa 29–61 px (el programa de 13 líneas ya no cabía al entrar), pero el código, el mensaje, el candado y la salida se ven juntos. En el móvil el mensaje queda justo bajo el código, antes del candado (la herramienta mide desde la primera opción, que ahora se esconde, y da números más altos que antes: no hacerle caso ahí). La parte 3 cabe en escritorio; en el móvil, +259 como antes.
  - **A practicar**: al resolver un «¿Qué imprime?» o un «Encuentra el error» se esconden la pregunta, la leyenda, las opciones y la fila vacía de «Ver la respuesta» (el mensaje dice la respuesta y el código arreglado se ve arriba). En e1 y e5 los botones de ejecutar quedan a la vista al bajar (antes, bajo el pie); e9 aún los deja a medias (el código guarda lugar para las fichas de la pila). Los «Encuentra el error» bajan de 882/845/714 a 747/747/544 px a 1366×657 (e11 cabe; en e3 y e7 manda la pila de 5 tarjetas, que queda fija al bajar). `responder-retos.js` se cae en e3 (las opciones aparecen después de tocar la línea); se midió con un script suelto que toca cada línea hasta que aparecen.
  - **Sin medir con la herramienta** (usan `<select>`): los retos de Dígitos y bases e Imprimir combinaciones y la potencia de Recursión que devuelve valores; los traductores los respondieron a mano y caben.

### 2026-11-20 · Arreglos que vio el autor al probar Funciones

En español e inglés:
- **El vuelo hacia una caja** (`codigo.js`, `Codigo.volar`): la copia que vuela tomaba la letra de `.caja__valor` de `base.css`, pero 45 lecciones achican la caja con su CSS; la copia medía lo mismo que la caja pequeña con la letra grande (26 px contra 17 en Varios parámetros) y «se achicaba» al llegar. Ahora la copia toma la letra del destino y, si es la misma pieza, su relleno. Vale para todas las lecciones.
- **Funciones que usan funciones, reto, al acertar**: la leyenda de las opciones («En gris…») ocupaba la primera celda de la rejilla y desordenaba todo; ahora se esconde al acertar y la opción y la respuesta van fijas en la primera fila.
- **Proyecto: piedra, papel o tijera, el juego completo** (paso 6): la consola iba bajo el programa de 17 líneas y el campo de escribir empujaba la página: el duelo (las manos) quedaba arriba, fuera de la pantalla. Ahora la consola va bajo el duelo (en la columna derecha en escritorio) y las variables bajo el código; en escritorio las misiones van en una fila y el registro mide 9rem. Jugando, la página ya no baja a 1366×657 ni a 1920×1000 y se ven juntos las manos, la consola y el campo; al escribir «salir» baja un poco para mostrar las misiones y el mensaje. En el móvil, las manos quedan justo encima de la consola.

### 2026-11-20 · Los retos de Funciones caben al responder

El autor pidió arreglar, en los dos idiomas, lo que no cabía al responder (medido con `responder-retos.js` al traducir Funciones). Solo CSS de cada lección y una envoltura `.respuesta` en el HTML:
- **Funciones que usan funciones, reto** (+100 a +477 px): al acertar queda solo la opción elegida (las otras vuelven con «Probar otra opción») y, en escritorio, las pruebas, el mensaje y el botón a su derecha. Con una mala, las cuatro opciones van de dos en dos ya desde 1024 px y las tres pruebas en una fila (la llamada arriba, el resultado debajo).
- **Proyecto: piedra, papel o tijera, partes 1, 2 y 4** (hasta +634 px): la receta del proyecto de Bucles (al acertar, solo la elegida y la respuesta a su lado). En la parte 4 la opción elegida ya se lee en el espacio en blanco del programa: en escritorio se esconde y quedan el programa a la izquierda (letra algo más chica) y la respuesta a la derecha.
- **Variables locales, reto** (+4 px a 1366×657): el mensaje junto a «Probar otra opción».
- Resultado: las buenas caben a 1366×657, 1280×800, 1024×700 y 390×844 en los dos idiomas; en Funciones que usan funciones también las malas en escritorio. **Quedan** (como en el proyecto de Bucles): las malas del proyecto en escritorio (las opciones de 7 líneas siguen a la vista) y las malas en el móvil (Funciones que usan funciones +287, Funciones de Python +111, el proyecto +77 a +433).

### 2026-11-20 · Curso en inglés: Funciones

- **Las 7 lecciones de Funciones en inglés** (`en/lessons/functions/`, `python/`, `parameters/`, `return/`, `scope/`, `compose/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Recursion, text, lists and the rest…»); el proyecto de Bucles termina en «Next: Functions →» y el de Funciones en «Back to the course →». Mismas claves de progreso y mismos pasos.
- **`pila.js`** cambia sus textos con `lang="en"` («Call stack · 2 cards», «Program», «waiting for average()», «↩ returns 6», «▶ continues on line 4», «Now running:»…). Sirve ya para Recursión.
- Nombres en el código: `greet`, `double`, `area(base, height)`; `name`, `letters`, `roll`, `number`/`digits`; `introduce(name, age)`, `subtract`, `greet(name, greeting="Hello")`; `rate(grade)` (para `calificar`) y `passed(grade)`, `show_double`; `total(price, quantity)` con `cost` y `bill` (no `sum`, que es de Python), `change(x)`, `boost(points)` (no `raise`, palabra reservada); `add` y `average`, `quadruple`, `count_vowels(text)`, `ways`; `number_to_text`, `pc_move()`, `who_wins(you, pc)` con `"tie"` / `"you"` / `"pc"`, `your_score` / `pc_score`.
- Adaptaciones: `len("hello")` da 5 (era `len("hola")`, 4); las palabras de prueba del reto de vocales son «sun», «banana» e «idea» (mismo patrón de aciertos y fallos que «sol», «banana», «aire»; la entrada acepta solo a–z); en Varios parámetros `greet("Eva", greeting="Hey")` (con «Welcome» la burbuja del argumento se cortaba en el móvil); en Funciones de Python, las explicaciones de la traza se acortaron a 2 renglones en el móvil (el texto inicial en inglés es más corto y reservaba menos alto: la consola se movía 28 px); en el proyecto, `"rock"` / `"paper"` / `"scissors"` / `"quit"`, el campo admite 8 letras («scissors») y las clases `res--tu` / `res--empate` se mantienen con un mapa desde los resultados en inglés.
- Pruebas: `recorrer-leccion.js … tocar` y `seguir-consola.js … detalle` dan en inglés lo mismo que en español (sin avisos nuevos; la consola no se mueve), cada reto y el juego del proyecto se respondieron en Playwright con respuestas buenas y malas, sin errores de página ni texto en español a la vista.
- **`responder-retos.js` sobre Funciones**: ver el registro siguiente (ya arreglado).

### 2026-11-20 · Una consola que crece no saca el paso de la pantalla

El autor mandó capturas de cuatro pasos de Bucles donde la página bajaba mientras la consola crecía: el récord (Decidir en cada vuelta), `while True` hasta escribir «salir» (break y continue), «Fila por fila» (Bucles anidados) y el juego completo del proyecto. Se arregló en las piezas compartidas, así que sirve para todo el curso:
- **`pasos.js`, «Una consola que crece»**: al entrar al paso (en escritorio), la consola recibe un tope (`consola--tope`) que deja lugar a lo que aparece debajo al terminar (se mide mostrándolo un instante); al llenarse se desplaza por dentro con lo último a la vista (`Codigo.agregar`; en `BucleInput`, el registro `consola__lineas`, con un difuminado arriba). En los pasos con `BucleInput`, el lugar que sobra se le guarda al registro, no a lo que se ve. Si a la derecha no hay lugar para lo que la consola va a crecer (`data-imprime`, que anota `Traza`; o unos 6 renglones si pide datos), el mensaje, las notas o los botones que van al final pasan bajo el código (`.lab__notas` dentro de `.lab__principal`, `paso--notas-izquierda`).
- **`bucle-input.js`**: «Otra…» pasa dentro de la consola y al terminar ocupa el lugar del campo de escribir (`consola__otra`, `consola__entrada`).
- **Proyecto: adivina el número**: las tres misiones en una fila en escritorio.
- Resultado (escribiendo datos hasta terminar o ejecutando la traza entera, en español e inglés): los cuatro pasos y «Contar» ya no bajan la página a 1460×860, 1640×900 y 1680×895; a 1390×790 todos menos el juego del proyecto (baja 55–76 px: el programa de 13 líneas llena la columna izquierda y el mensaje no tiene dónde ir). A 1366×657 bajan 2–34 px (la consola guarda al menos 3 renglones) y el juego, ~100.
- Recorrido de todo el curso antes y después (al entrar a cada paso, 1366×657 y 1600×900): ningún paso quedó peor, 30 mejoraron, y el mensaje pasa a la izquierda en 49. `seguir-consola.js` sin avisos en Bucles anidados, Decidir en cada vuelta, Imprimir combinaciones, Recorrer un diccionario, Funciones y Recorrer y acumular.
- **Por revisar**: el juego del proyecto a 1390×790 y 1366×657 (quizá el mensaje final dentro de la consola o misiones más cortas); los demás juegos completos con `BucleInput` (proyectos de Funciones, Texto a fondo, Listas, Otras estructuras, Búsquedas, Ordenar, Errores, Matrices) no se probaron escribiendo datos hasta el final.

### 2026-11-20 · Los retos de Bucles caben al responder

El autor pidió arreglar los retos que no cabían al acertar. Nueva herramienta `herramientas/responder-retos.js` (responde cada paso con «Comprobar» y mide el paso después de responder). Antes no cabían: Decidir en cada vuelta (+78 px a 1366×657, +296 a 1024×700, +276 en el móvil), Recorrer un texto (+36, +304, +241), Bucles anidados (+68, +17 a 1280, +25), Dibujar patrones (+83, +50, +75) y las cuatro partes del proyecto (hasta +283 a 1366, +498 a 1024, +466 en el móvil). Bucles 1, Contar y acumular y break ya cabían. Arreglos (en español e inglés, solo CSS de cada lección salvo dos envolturas en el HTML):
- **Decidir en cada vuelta**: opciones de dos en dos desde 1024 px; al responder, el rótulo «Salida» en la línea de las fichas y el mensaje junto a «Probar otra opción»; en el móvil, al acertar queda solo la opción elegida.
- **Recorrer un texto**: lo mismo, y la salida (un número), el mensaje y el botón en una sola fila.
- **Bucles anidados**: el objetivo junto al código (como en Dibujar patrones) y el mensaje junto al botón (`.reto-cierre`, envoltura nueva).
- **Dibujar patrones**: el mensaje junto al botón (`.reto-cierre`), casillas del objetivo de 2rem y opciones más bajas en escritorio.
- **Proyecto: adivina el número**: al acertar queda solo la opción elegida en todos los tamaños (las otras vuelven con «Probar otra opción»); en escritorio, el programa arriba a todo lo ancho y la respuesta (pruebas, mensaje y botón, ahora dentro de `.respuesta`) a la derecha de la opción.
- Resultado: los 8 retos caben al acertar a 1366×657, 1280×800, 1024×700 y 390×844, en los dos idiomas.

### 2026-11-20 · Curso en inglés: Bucles

- **Las 8 lecciones de Bucles en inglés** (`en/lessons/loops/`, `accumulate/`, `conditions/`, `text/`, `break/`, `nested/`, `patterns/`, `project/`), con su tarjeta en `en/index.html` (el aviso ahora dice «Functions, recursion and the rest…»); el proyecto de Condicionales termina en «Next: Loops →» y el de Bucles en «Back to the course →». «Vuelta» se traduce «round» (al glosario de `CLAUDE.md`). Mismas claves de progreso y mismos pasos.
- **Piezas compartidas**: `bucle-input.js` («Round 2 of 5», «input() waits for the first value.», «Type the next one.», «End of loop») y `lienzo.js` (la descripción para lectores de pantalla) cambian sus textos con `lang="en"`.
- Adaptaciones: Loops 1 `battery`, `"Liftoff!"`; Counting `Total: ${total}` (dinero en `$`); Deciding `passed`, `record`, el reto «Boom!»; Looping over text usa `"code"` (4 letras, como `"hola"`) y conserva el aviso de las tildes («Café»); break and continue sale con `"quit"` (aviso con «QUIT»); Nested loops y Drawing patterns solo cambian textos (el Python son números y estrellas); el proyecto usa `secret`, `guess`, `tries`, «Higher» / «Lower» y el rótulo «Try».
- Pruebas: `recorrer-leccion.js … tocar` y `seguir-consola.js … detalle` dan en inglés lo mismo que en español (la consola no se mueve; los «NO CABE» que salen ya estaban en español: Decidir en cada vuelta al enviar, break paso 1 y `while True`, Bucles anidados en el móvil, el paso 5 y el resumen del proyecto). Cada reto y cada `BucleInput` se respondió en Playwright con respuestas buenas y malas.
- **Sigue pendiente (00000)**: varios retos de Bucles se salen de la pantalla al acertar, en los dos idiomas (el de Dibujar patrones 52–66 px a 1366×657, el de Bucles anidados deja «Try another option» bajo el pie, las partes del proyecto hasta 450 px a 1024×700, Loops 1 y Contar y acumular en el móvil). No se arregló aquí: al arreglarlo, hacerlo en las dos versiones.

### 2026-11-20 · El semáforo con paso de cebra y la taquilla en una pantalla

Dos pedidos del autor, en español y en inglés:
- **Condicionales 1/5, paso 3 (el semáforo)**: el peatón solo se corría 1.5rem. Ahora hay una pista vista desde arriba (una vereda a cada lado, la raya amarilla y el paso de cebra, `.calle` y `.calle__cebra`, solo con CSS): en rojo o ámbar el peatón espera parado en su vereda (🧍); en verde cruza por las rayas caminando (🚶, dado vuelta para mirar a la derecha, sube y baja a cada paso) y al llegar a la otra vereda se queda parado. Con movimiento reducido, cambia de vereda sin animación.
- **Proyecto: la taquilla, reto y resumen**: no cabían (213 y 90 px de más a 1366×657). En el reto, la consola pasa a la columna derecha (`lab__resultado`) y guarda desde el principio el lugar de sus 4 líneas; «Otra persona» sale arriba a la derecha de la consola; el mensaje va bajo el ticket, con su lugar guardado; en escritorio, las variables al lado del ticket y las tres misiones en una fila. En el resumen, en escritorio, el programa completo a la derecha y la frase con lo que se usó a la izquierda. Caben de 1024×700 a 1600×900, y la consola no se mueve (`seguir-consola.js`, 0 avisos). En el móvil el reto sigue siendo largo (el programa tiene 14 líneas), pero al escribir se ven juntos el ticket, el mensaje y la consola.

### 2026-11-19 · Curso en inglés: Condicionales, y los retos en una pantalla

- **Las 5 lecciones de Condicionales en inglés** (`en/lessons/conditionals/`, `logical/`, `text/`, `nested/`, `project/`), con su tarjeta en `en/index.html`; Messages with f-strings ahora termina en «Next: Conditionals →». Código en inglés (`age`, `light`, `height`, `raining`, `has_ticket`, `day`, `word`, `member`), mismas claves de progreso y mismos pasos. Adaptaciones: el semáforo dice "red"/"yellow"/"green" (las claves internas siguen en español porque las usa el CSS); en Comparing text la clave es "cat" y el reto usa "yes" en vez de «sí» (sin tilde que olvidar, las cuatro opciones y lo que dan con Yes / YES / no siguen igual); en el proyecto, el aviso de «si» sin tilde pasa a ser el de escribir solo "y". Algunas explicaciones se acortaron para que no empujen la consola en el móvil.
- **Los retos de Combinar condiciones, Comparar textos y Condiciones anidadas no cabían al responder** (186–193 px de más a 1366×657; 400–600 px en el móvil), como el paso 8 de Texto y números. Arreglo en las dos versiones, desde 1280 px: las opciones de dos en dos (tres lado a lado en Condiciones anidadas), las pruebas al lado del código (en Combinar condiciones, en dos renglones cada una y con una columna fija de 15rem: la línea 2 del código es larga) y el mensaje junto a «Probar otra opción». En el móvil, al acertar queda solo la opción elegida. Medido a 1280×800, 1366×657, 1690×896 y 1024×700, sin nada que se salga de la tarjeta.

### 2026-11-19 · Texto y números, paso 8: todo en una pantalla

El autor notó que «Arréglalo con `int()`» (Texto y números, paso 8) no cabía: al acertar, las cuatro opciones, la caja, la cuenta, la salida y el mensaje iban uno debajo de otro y había que bajar (308 px de más a 1366×657, 195 px a 1690×896, 457 px en el móvil), así que se perdía qué opción produjo qué. Arreglo en el CSS de la lección (español e inglés):
- **Escritorio**: las opciones van de dos en dos y, al acertar, la tarjeta pasa a una rejilla: la caja (con «Probar otra opción» debajo) a la izquierda y la cuenta, la salida y el mensaje a su lado. Cabe en 1024×700, 1280×800, 1366×657, 1690×896 y 1920×1080.
- **Móvil**: al acertar queda solo la opción elegida (las otras vuelven con «Probar otra opción»); la opción, la caja, la cuenta y la salida se ven juntas en la primera pantalla y el mensaje queda justo debajo.

### 2026-11-19 · Curso en inglés: portada, idioma automático y Variables

El autor pidió un curso en inglés de verdad («para que sea más general») y que el navegador detecte el idioma de la PC. Se empezó por el primer tema.
- **`en/index.html`**: portada en inglés con Variables (5 lecciones) y una tarjeta «More topics are on the way» que lleva al curso en español. Sin la banda de Problemas resueltos.
- **`assets/js/idioma.js`**: la portada en español, la primera vez, va a `en/` si el navegador no prefiere español. El selector «Español · English» (`.idiomas`, en las dos portadas) guarda la elección (`lpa:idioma`) y ya no se redirige. Probado con en-US (→ inglés), es-PE (→ español), pt-BR (→ inglés) y eligiendo «Español» desde la portada en inglés.
- **Piezas compartidas** con sus textos en inglés según `lang`: `pasos.js`, `traza.js`, `codigo.js`, `opciones-codigo.js` y «not run» en `base.css`.
- **Las 5 lecciones** en `en/lessons/variables/` (`formulas/`, `reuse/`, `types/`, `fstrings/`): texto, comentarios y código Python en inglés (`age`, `price`, `quantity`, `average`, `"Hello, "`), dinero en `$`, los mismos números. Mismo `data-leccion` y mismos pasos: el progreso es uno solo para los dos idiomas. Ajustes para que quepa en el móvil: `"I'm "` en vez de `"I am "` (Text and numbers) y «Each pays» (f-strings).
- **Herramientas**: `recorrer-leccion.js` y `seguir-consola.js` aceptan `en/<tema>[/<lección>]` y `en/portada`, y abren el navegador en el idioma de la página (si no, la portada en español se iba al inglés durante la prueba).
- Pruebas: `recorrer-leccion.js … tocar` y `seguir-consola.js … detalle` dan en inglés lo mismo que en español (sin avisos nuevos), y cada reto se probó con respuestas buenas y malas.
- Reglas nuevas en `CLAUDE.md`, «Curso en inglés» (estructura, glosario, cómo traducir una lección).

### 2026-11-15 · La firma del autor

El autor pidió que el sitio diga quién lo hizo, a la vista pero sin molestar. Quedó en tres lugares, todos en español:
- **Portada**: «Un curso de Moisés C.» bajo el título, en letra pequeña y tenue (`<p class="firma">` en `index.html`).
- **Resumen final de cada lección**: «Lección preparada por Moisés C.» bajo los botones «Repetir» y «Siguiente». La pone `pasos.js` al iniciar (en el último paso, el que tiene `.celebracion`), así que no hay que escribirla en cada lección ni en las nuevas. Estilo `.firma` en `base.css`.
- **`<meta name="author" content="Moisés C.">`** en las 98 páginas (lecciones, casos, catálogo y portada). Una página nueva debe llevarla.

No se puso nada en la cabecera ni en el pie de las lecciones (están ceñidos para que el paso quepa) ni en los casos de Problemas resueltos (si se quiere, la idea era «Cuaderno de Moisés C.» en la portada de cada caso, en letra de lápiz).

Medido en las 80 lecciones a 1366×657, 1280×800 y 390×844: la firma se ve sobre el pie en 68 resúmenes; en los 12 que ya no cabían antes (los proyectos, con el programa completo en el resumen, y Funciones que usan funciones a 1366×657) queda al final, bajando. Sin errores de JavaScript ni desborde.

### 2026-11-12 · Pantalla baja: un modo compacto para las laptops

Parte 2 de los pendientes: los pasos que no caben a 1366×657. Se midió todo antes de tocar nada (`recorrer-leccion.js … tocar 1366x657` en las 80 lecciones; el tamaño es una opción nueva de la herramienta): **de 655 pasos, 296 no cabían** en los 540 px que quedan entre la cabecera y el pie (185 ya al entrar; la mitad se pasaba 80 px o menos). Eran demasiados para arreglarlos uno por uno y casi todos por lo mismo: márgenes, interlineado y botones pensados para una pantalla alta.

**El arreglo, en un solo lugar** (`base.css`, bloque «Pantalla baja», `@media (min-width: 1024px) and (max-height: 720px)`; la misma consulta que ya usaban ocho lecciones):
- la letra base pasa de 16 a 15 px **solo en las lecciones** (`html:has(.leccion-pasos)`): todo lo que se mide en rem se achica un 6 %; la portada y los casos de Problemas resueltos no cambian;
- los espacios (`--esp-4` a `--esp-7`) se ciñen un 15–20 %;
- el código va con interlineado 1.55 en vez de 1.7 (con `:where()`, para que mande la regla propia de una lección, p. ej. `.codigo--largo`);
- menos margen en el paso, en el panel de lo que se ve y en el pie.
`pasos.js` calculaba con 60 px fijos (3.75rem) dónde queda fija la columna derecha: ahora lo calcula con la letra base de verdad.

**Resultado, medido en las 80 lecciones a 1366×657:** de 296 pasos que no cabían quedan **133** (de 185 a **84** al entrar). Ningún «se sale» ni error de JavaScript nuevo; la consola sigue sin moverse (`seguir-consola.js 1366x657`: solo `paso-aprobados` de Sumar, que ya estaba). En pantallas de más de 720 px de alto y en el móvil no cambia nada. Lo que queda está en «Para la siguiente sesión», punto 00a.

### 2026-11-12 · Lo de la consola, mirado con ojos

Quedaba pendiente mirar las capturas de las reservas del 2026-11-11 (se habían comprobado con pruebas, no con ojos). Se recorrieron las 80 lecciones en el móvil (390×844) con una opción nueva de `seguir-consola.js`, **`capturar`**: guarda la página entera al entrar y al terminar cada paso, con la cabecera y el pie en su lugar del documento. Las capturas de entrada se ordenaron por la franja en blanco más alta (un script suelto con PIL) y se miraron las 30 primeras, además de los 27 pasos donde la consola aún se movía.

**Lo que se veía roto y se arregló:**
- **«Predice y luego ejecuta» con media pantalla en blanco** (Contar con un diccionario `paso-letras`, `paso-trampa` y `paso-get`; Recorrer un diccionario `paso-claves` y `paso-contar`): la explicación y los botones de ejecutar guardaban su lugar invisibles, 200–240 px bajo las opciones, en plena primera pantalla. Ahora se ven desde el principio, apagados, con «Primero elige tu respuesta: después lo ejecutas.» (`guarda-lugar--apagada`; como ya hacía Búsquedas 1).
- **Imprimir combinaciones, `paso-tres`**: los botones aparecían al predecir y bajaban la consola 224 px. Mismo arreglo (`controles--espera`): 0 px.
- **Armar una matriz** (`paso-for`, `paso-tamano`, `paso-trampa`, `paso-atajo`): la matriz crece fila a fila y bajaba la consola 48–86 px en cada fila. Ahora `data-salida="arriba"`: la consola va bajo los botones y la matriz crece debajo. Al ejecutar, 0 px; en una laptop, `paso-tamano` pasa a caber al ejecutar (antes 604/540).
- **Transformar `paso-subir` y Quicksort `paso-nueva`** (45 y 126 px al ejecutar): `data-salida="arriba"`, 0 px.
- **Conjuntos `paso-vacio` y Recorrer un texto `paso-tuya`**: 175–220 px en blanco en la primera pantalla y, en el segundo, el campo donde se escribe la palabra quedaba bajo el pie. Con `data-salida="arriba"` la consola (y el campo) va justo bajo el código.

**Lo que se miró y se deja** está en «Para la siguiente sesión», punto 000: lienzos en blanco donde se dibuja un árbol o una lista partida, lugares guardados de 120–170 px, y movimientos de la consola que pasan cuando el alumno cambia de programa o responde, no mientras corre el código.

**Cómo se probó:** `seguir-consola.js` en las 8 lecciones tocadas, en los cuatro tamaños; `recorrer-leccion.js … tocar` en las 8, comparado con la versión anterior: ningún «NO CABE», «se sale» ni error nuevo (tres pasos mejoran). Capturas de móvil y de 1366×657 de cada paso tocado, miradas una por una.

### 2026-11-11 · La consola no cambia de lugar

El autor pidió revisar, en todos los temas, que la consola donde se imprime el resultado no se mueva de lugar (como pasaba en Recursión). Se midió en vez de mirarlo a ojo: `herramientas/seguir-consola.js` (nueva) ejecuta cada paso con consola de las 80 lecciones (toca «Ejecutar línea ▸» hasta el final, «▶», escribe datos, elige opciones) y tras cada toque anota dónde quedó la consola y qué pieza cambió de alto. **Antes: en 160 de los 341 pasos con consola se movía** en algún tamaño (1366×657, 1920×950 o 390×844), y en Recursión, Búsqueda binaria y recursiva, Funciones que usan funciones y Ordenar todavía cambiaba de lado en una laptop.

**En el motor (`pasos.js`, `base.css`, `traza.js`):**
- **El reparto se decide al entrar al paso** (y al cambiar el tamaño de la ventana), nunca mientras corre el código: ya no hay cambios de lado. Hasta el primer toque del alumno se vuelve a decidir si el paso aún se está armando.
- **El panel de lo que se ve se estira** (escritorio) hasta que la salida queda abajo a la derecha, a la altura del final de la columna del código: un puntero o una caja que aparece ya tiene su lugar. Lo que se ve no se encoge después de crecer (también en el móvil). Si el código es más alto que la pantalla, la columna derecha mide lo que se ve y queda fija al bajar (ahora en todas las lecciones, no solo en las de pila). Un paso con rejilla propia (Condicionales `paso-elif`, Errores, Mezclar) se queda como estaba.
- **Con una pila de llamadas, la salida va arriba** (`paso--salida-arriba`; lo que proponía el registro del 2026-11-10): la consola encima de la pila, que crece hacia abajo sin moverla. En escritorio quedan fijas las dos (la pila, con desplazamiento propio y el borde difuminado si no cabe); las notas y el feedback (`.lab__notas`, lo arma `pasos.js`) van bajo el código, o bajo la pila si el código cabe en la pantalla. En el móvil, la consola va entre el código y la pila. `Traza` con `pila` reserva en la consola hasta 4 líneas. `data-salida="arriba"` lo pide en cualquier paso. Se quitaron `paso--salida-abajo` y `paso--visual-fija` (la regla de «salida bajo el código» de los pasos sin pila no se cumplía nunca).
- **«↺ Reiniciar» de las trazas**, a la vista y apagado desde el principio: la fila de botones no cambia de alto al terminar.
- **Reproductor de los casos**: las cajas de variables guardan el alto que tendrán con todas (se mide una copia en cada paso): la consola bajaba 30–110 px en los 16 casos en escritorio; ahora, 0.

**En las lecciones (48 de 80 tocadas):** lo que aparecía encima de la consola guarda su lugar desde el principio: `reservarPunteros` en las listas con punteros (Búsquedas, Ordenar), `Codigo.reservarAlto` y `min-height` en explicaciones, preguntas, cajas y diccionarios que nacen al correr (Otras estructuras, Listas, Errores, Matrices, Texto a fondo), bloques «predice y luego ejecuta» que ya están en su lugar con los botones apagados (Búsquedas 1, Intercambiar vecinos), y `data-salida="arriba"` donde lo que se ve crece sin tope (la tabla de seguimiento de A practicar, `paso-none` de Agregar y quitar, `paso-pasarse` de Texto a fondo, las Torres de Hanói).

**Resultado, medido en las 80 lecciones** (1366×657, 1920×950 y 390×844): de 160 pasos con la consola en movimiento quedan **5 en escritorio** (cuatro de 4–5 px y `paso-aprobados` de Sumar, 42 px) **y 27 en el móvil**; ningún cambio de lado, ningún error de JavaScript. En las 45 lecciones que tocaron los agentes, `recorrer-leccion.js` no da ningún «NO CABE», «se sale» ni error nuevo frente a la versión anterior. Los 16 casos: 0 px.

**Cómo se hizo y qué falta revisar:** el motor y la herramienta, a mano; las reservas de cada lección, con seis agentes en paralelo (uno por grupo de temas) que se cortaron dos veces por el límite de uso y **no llegaron a entregar su informe ni a mirar todas sus capturas**. Lo que dejaron está comprobado con las pruebas (la consola no se mueve, no hay errores ni desbordes nuevos), pero **falta mirarlo con ojos**:
- **En el móvil, reservar es dejar un espacio en blanco** hasta que se llena: 127 pasos miden más al entrar (lo mismo que medían al terminar de ejecutar). Los más grandes, de 250–310 px: `paso-get`, `paso-letras` y `paso-trampa` de Contar con un diccionario, `paso-paralelas` de Diccionarios, `paso-tupla` y `paso-desempaquetar` de Tuplas, `paso-todas` y `paso-ultimo` de Buscar con condiciones, `paso-trampa` de Búsquedas 1 y `paso-perder` de Intercambiar vecinos. Si se ve mal, cambiarlos a `data-salida="arriba"` (la consola justo bajo los botones y lo que se ve creciendo debajo).
- **Quedan en el móvil** (salida literal de `seguir-consola.js`, px que se mueve): Armar una matriz `paso-for` 86, `paso-tamano` 48, `paso-trampa` 72 y `paso-atajo` 80; Sumar `paso-columna` 315 y `paso-aprobados` 374 (el bloque de ejecución aparece al responder la pregunta previa); Transformar `paso-subir` 45 y `paso-transpuesta` 44; try `paso-red` 124 y `paso-reto` 98; Volver a pedir `paso-filtros` 26 y `paso-funcion` 61; Tuplas `paso-intercambiar` 118; Quicksort `paso-nueva` 126 y `paso-repetidos` 25; Mergesort `paso-trampas` 48; Dígitos y bases `paso-contar` 80; Imprimir combinaciones `paso-tres` 224; ¿Cuál es más rápida? `paso-desordenada` 74, `paso-millon` 28 y `paso-peor` 148 (este, al cambiar de programa: se acepta); los tres `paso-jugar` de los proyectos de Búsquedas, Otras estructuras (28) y `paso-append` 24.
- **Con la salida arriba, dos pasos dejan de caber a 1920×950** (`paso-funcion` de Imprimir combinaciones y `paso-baja` del Candado: las notas van bajo un código que ya era alto) y en una laptop la pila de 5 tarjetas muestra 3 y el resto se desplaza dentro del panel. Las tarjetas que esperan podrían compactarse a un renglón.
- La prueba toca los botones con una regla fija (primera opción, valores por defecto): no cubre todas las ramas de cada paso.

### 2026-11-10 · La salida junto a la pila

En las lecciones con pila (Recursión y las demás con `data-visual-fija`), la salida aparecía bajo el código con la columna derecha casi vacía: se veía raro y obligaba a bajar. La regla la mandaba ahí siempre que el paso no cabía en la pantalla, y en una laptop el código solo (enunciado, rótulo, código, explicación y botones: unos 660 px) ya no cabe, así que pasaba desde el principio y, una vez abajo, no volvía. Ahora (`equilibrar`, en `pasos.js`):
- **En reposo, la salida va siempre a la derecha**: antes de ejecutar y al terminar (la pila, con una sola tarjeta). Al terminar `factorial(4)` a 1440×800 el paso mide 731 px en vez de 1077.
- **Si el código no cabe pero la columna derecha sí**, esa columna entera queda fija al bajar (`paso--derecha-fija`: lo que se ve y la salida comparten la columna; `--alto-visual` lo pone `pasos.js`): la pila y la salida siguen junto a los botones.
- **Solo mientras corre el código**, si lo que se ve y la salida ya no caben juntos, la salida pasa bajo el código y lo que se ve queda fijo, como antes; vuelve a la derecha cuando la pila se vacía. Si casi cabe (la consola entra y apenas hay que bajar para ver los botones), tampoco se mueve.
- En los pasos donde la pila empieza llena («Ahora la vuelta la haces tú») sigue como antes hasta que quepa.

Medido con Playwright a 1366×657, 1440×800, 1536×730 y 1920×950 en las 7 lecciones de Recursión, Búsqueda binaria (con y sin recursión), Quicksort, Mergesort, Mezclar y Funciones que usan funciones: sin errores, y la salida fija nunca pisa la pila mientras crece. **Queda**: en pantallas bajas la salida todavía cambia de lado una vez por ejecución (a 1366×657, en `factorial`, al apilar la segunda tarjeta); para evitarlo del todo haría falta que el código ocupe menos alto (el bloque guarda lugar para las fichas y la fila de valores) o que la consola vaya encima de la pila. En los pasos con una lista que se parte o un árbol (sin pila) no se sabe cuándo están «en reposo»: se quedan como estaban al entrar.

### 2026-11-10 · Recursión 1/7: quién llama a quién

Los alumnos decían que no se entendía quién llama a quién ni cómo se pasa de `abrir(0)` a `abrir(1)`. En la traza, un solo toque quitaba la tarjeta de `abrir(0)`, iluminaba la de `abrir(1)`, saltaba de la línea 3 a la 6 y cambiaba el rótulo, sin decir por qué. Dos cambios:
- **Paso nuevo «Una llamada dentro de otra»** (antes de «A la ida y a la vuelta»; la lección pasa de 7 a 8 pasos, la clave `recursion` no cambia). A la izquierda, la receta `abrir(n)`; a la derecha, lo que hace `abrir(3)` con cada llamada cambiada por lo que hace: una caja por llamada, dentro de la de quien la llamó, con los colores de las cajas de regalo. El alumno predice qué sale después del caramelo (la predicción se mudó aquí desde la traza), abre las llamadas una a una tocándolas (como las cajas del paso 1) y luego las ejecuta: la línea activa baja derecho, sin saltos, cada `print` recibe su número de orden y cada caja dice «▶ trabaja», «‖ espera a abrir(1)» o «✓ terminó». Pasar de `abrir(0)` a `abrir(1)` es la línea de abajo. La receta de la izquierda marca qué línea es cada una.
- **La vuelta en dos tiempos** en «A la ida y a la vuelta»: primero la tarjeta que termina dice «↩ vuelve a abrir(1)», la de `abrir(1)` se ilumina y su ficha `n=1` en la línea 6 también; en el toque siguiente la tarjeta baja hacia la que la llamó (no sube) y esta sigue. Al llamar, bajo la línea 6 se lee `abrir(3 - 1) → abrir(2)` y las tarjetas que esperan dicen a quién: «‖ línea 6 · espera a abrir(2)». El programa también espera en la línea 9, con su ficha. El enunciado del paso ya no repite la predicción: dice que Python tiene una sola receta y usa la pila para saber quién llamó a quién. «Ahora la vuelta la haces tú» usa las mismas tarjetas.

En las piezas compartidas, todo opcional (las demás lecciones se ven igual): en `pila.js`, `nombra: true` en una tarjeta pausada y `vuelve: true` en la que termina; en `codigo.js`, `destino: true` en una ficha de `Codigo.pausas`; su CSS en `base.css` (`marco--destino`, `marco--vuelve`, `pausa--destino`).

Probado con Playwright a 1366×657 y 390×844, con teclado y con movimiento reducido: el paso nuevo cabe en una pantalla de escritorio (531 px; al terminar, el mensaje final pide bajar unos 150 px) y «A la ida y a la vuelta» quedó algo más corto que antes (856 px frente a 895; sigue sin caber, como estaba apuntado). Sin errores en Recursión 1, 2 y 4, Búsqueda binaria con recursión y Funciones que usan funciones.

### 2026-11-08 · Arreglos en las piezas compartidas

Lo que la revisión visual dejó propuesto (el punto 0 de entonces), en cinco grupos que se trabajaron en paralelo y se probaron con `recorrer-leccion.js` y `probar-caso.js`:
- **Pilas que no caben** (Recursión, Búsquedas, Ordenar, Funciones que usan funciones): en escritorio, las tarjetas que esperan van en dos renglones (la de arriba, completa; una pila de 5 baja de unos 620 a 405 px) y, con `data-visual-fija`, si el paso no cabe, la salida va bajo el código y lo que se ve queda fijo al bajar (`pasos.js`, `paso--visual-fija`). En casi todos los pasos de la lista ya se ven juntos el código, los botones y la pila; lo que falta, arriba.
- **`particion.js`**: `pisos: n` y `p.pisos(n)` reservan el alto de todos los pisos (Quicksort, Mergesort y Mezclar ya no bajan con cada piso).
- **`problemas.css` / `reproductor.js`**: la nota guarda el alto de la más larga del caso (el reproductor ya no salta y la escena del móvil no cambia de alto) y la letra del código se ajusta sola a su columna (`ajustarLetra`, hasta 0.66rem, y si no, la línea se parte); los casos dejaron sus reglas propias. Estacionamiento y bisiesto compactaron su escena. 16 casos en 6 tamaños: sin saltos ni líneas en la barra de veces.
- **`codigo.js`**: el vuelo a una línea de consola toma su ancho y se parte como ella, y un error vuela ya en rojo (`error: true` en el paso de `Traza`; lo usa Texto y números); en una línea más ancha que su caja, el texto se desvanece bajo la flecha de salto y la flecha sigue al desplazamiento. **`traza.js`** reserva el alto del texto inicial corto (unas 60 explicaciones ganan un renglón).
- **`base.css`**: `.expresion` ya no crece con el chip True/False (0 px de salto en todas); `.vueltas` con ancho fijo (`--vueltas-ancho`); `.predicciones` compartidas (`--lado` y `.tarjeta--predecir`: Listas dentro de listas 3 pasa de 575 a 299 px al entrar, Dos nombres 4 de 784 a 324); `.partir-codigo` para Errores en el móvil (con la sangría que pone `Python.escribir` y los `^^^` bajo su pedazo).
- **`dicc.js`** cuenta el casillero del `KeyError` en su medida (ya no pasa a dos filas a 360–375 px); **`lista.js`** con `reservarPunteros: n` (Burbuja deja su CSS); **`.matriz__total`** vacío con el alto de uno lleno (el reto de Sumar ya no salta).
- **Contenido**: en ¿Cuál es más rápida?, el mensaje del millón dice que es el peor caso.

### 2026-11-08 · Revisión visual de todos los temas y casos

Pedido por el autor: revisar todas las lecciones (12 temas, 80 páginas) y los 16 casos buscando lo que se ve raro, sobre todo en las animaciones. Primero se hizo **`herramientas/recorrer-leccion.js`** (abre cada paso de una lección a 1366×657 y 390×844, avisa si no cabe, si desborda o si algo se sale de su caja, y con `tocar` toca los botones del paso y captura dónde termina cada animación). Luego nueve revisores en paralelo (uno por grupo de temas y uno para los casos) recorrieron cada paso en los dos anchos, miraron las animaciones cuadro a cuadro y arreglaron lo de su página; lo compartido lo propusieron y se aplicó aquí.

**En las piezas compartidas**:
- **`base.css`, `.vuelo`**: la copia que vuela heredaba la transición de `transform` de su clase (`lista__valor`): todo valor que volaba a un casillero salía del destino, cruzaba la pantalla hasta el origen y volvía a volar. Pasaba en todas las lecciones con listas, diccionarios, tuplas y matrices. Ahora `transition: none`.
- **`lista.js`**: un valor que cruza varios casilleros (`sort`, `reordenar`) viaja sin su índice y en arco (el que avanza pasa por arriba, el que vuelve por abajo), así no se tapan; los corchetes se deslizan con la lista (antes saltaban y el `]` quedaba sobre el último valor); los punteros se ubican donde termina el casillero, no a mitad de la animación (en Burbuja, `j` y `j + 1` quedaban cruzados).
- **`reproductor.js`**: al llegar con ▶ a un momento clave o al final, el paso se pintaba dos veces (la segunda sin animar) y se perdían sus vuelos y resaltados.
- **`pasos.js`**: si un mensaje aparece bajo el pie fijo (al terminar una traza), la página baja lo justo para verlo (no al entrar al paso); la flecha de «Siguiente: … →» ya no queda sola en otro renglón en el móvil.
- **`bucle-input.js`** y `html { scroll-padding-bottom }`: el campo de la consola vuelve a la vista cuando el registro crece (en el ahorcado quedaba bajo el pie desde la tercera letra) y, si el registro tiene tope, se ve siempre lo último.
- **Resumen final en escritorio**: el 🎉 va junto al título y la frase del resumen junto a su código; los botones «Repetir» y «Siguiente» ya no quedan bajo el pie (salvo en resúmenes de 15 líneas o más).
- **Tupla**: el casillero marcado ya no sale blanco sobre blanco. **Caja**: la copia que vuela no se recorta («202…»). **Regla**: al final de un panel guarda el margen de sus números. **Matriz**: el nombre no pisa el índice de columna. **Pila**: la tarjeta que sale ya no tacha el rótulo.

**En las lecciones y los casos** (detalle en los commits de ese día, uno por grupo):
- **Variables y Condicionales**: pasos que no cabían reacomodados (los controles sobre lo que se ve, el código a la izquierda con el mensaje debajo); los retos de Variables y Fórmulas muestran el código mientras corre; errata «Quedan 1 seis».
- **Bucles**: consolas con `input()` a la derecha (el pie las tapaba); cada valor vuela desde donde sale; filas de `i` y `j` que no se corren; el reto de Dibujar patrones cabe.
- **Funciones y Texto a fondo**: la flecha de salto al volver de cada `return`; pasos que caben; las tijeras ya no tachan el número del corte; la consola de los juegos con tope.
- **Recursión**: tablas de seguimiento con alto reservado sin estirar filas; árboles que caben; emojis dentro de sus hojas.
- **Listas**: el tablero se arma a la vista; consolas que no empujan el campo bajo el pie.
- **Otras estructuras y Búsquedas**: textos cortados en cajas («Lui…», «202…»); el Venn sin fichas sobre el borde; la tabla de la binaria sin filas estiradas.
- **Ordenar y Errores**: un error de JS en el reto de Mezclar al retomar la lección; botones y tablas que se encimaban en el móvil.
- **Matrices**: cajas que cortaban `[20, 12, 15]`; el `print` que se adelantaba a la fila; la matriz diminuta de Transformar en el móvil.
- **Casos**: escenas que saltaban (la cuenta, los buses, el podio y la pastilla de la cuenta en nueve casos); portadas de la cuenta, el reloj y el bisiesto; código que llegaba a la barra de veces.

Probado con `recorrer-leccion.js` y `probar-caso.js` después de cada arreglo; lo que quedó, arriba en «Para la siguiente sesión» (punto 0).

### 2026-11-08 · Problemas resueltos: revisión visual de los casos de Bucles

Revisión de las animaciones y de lo que se veía raro en los cuatro casos de Bucles (con capturas a 1366×657, 1280×800, 1100×760 y 390×844, y cuadros sacados mientras corre el reproductor). Lo que se arregló sirve para todos los casos:
- **Diagrama de flujo (`flujo.js`, `problemas.css`)**: el texto de los rombos tocaba o cruzaba los bordes inclinados (`¿ahorro < meta?`, `¿quedan d de 2 a n − 1?`). Ahora `flujo.js` calcula el relleno de los lados de cada rombo para que el texto quepa dentro (texto/ancho + alto/alto ≤ 1), sin pasar de 1.5 veces el texto ni comerse el lugar de la flecha de al lado, y sin partir el texto en otra línea (respeta el relleno de arriba y abajo que fija cada página). El paralelogramo de datos tenía una inclinación del 10 % del ancho, mayor que su relleno en los nodos anchos (`anota la meta, lo semanal y el ahorro`): ahora la inclinación es fija (`--inclina`, 0.8em; 0.55em en el móvil) y el relleno la deja libre. Revisados los 16 diagramas, antes y después: todos caben en su bloque.
- **Cajas de variables (`reproductor.js`, `problemas.css`)**: un valor de más de 11 caracteres (el `grosor` de la Luna) baja bajo el nombre (`rep__var--largo`) en vez de partirse en dos renglones; su rastro va más chico.
- **Reproductor entre 1024 y 1179 px**: el rótulo «Variables» ocupaba un tercio de la fila y la consola, por un `flex` que la pisaba, se quedaba con casi todo: las cajas medían 78 px (`43980 / 46511 / 10.4`). Ahora el rótulo toma lo justo y cajas y consola se reparten el resto.
- **La sombra del reproductor** (60 px hacia abajo) se metía en el bloque siguiente y dejaba una mancha gris bajo la cabecera en «Detalles del algoritmo». Ahora es más corta.
- **¿Es primo?**: con las 91 sillas «sin acomodar», la que quedaba sola en la última fila iba a la izquierda y parecía «la que sobra» antes de probar nada; ahora la última fila va centrada.
- **La alcancía**: en «Contar las vueltas», «¿Por qué < y no <=?» y «Casos borde», el texto de abajo tocaba las casillas o los botones de arriba (un margen que pisaba `.concepto p`).
- Probado con `herramientas/probar-caso.js` (alcancía, papel, primo, Collatz, la cuenta y el bisiesto): cada bloque cabe, sin errores ni desborde, y cada dato llega al final con la misma salida.
- **Visto y no cambiado**: en el móvil, en el triángulo, la caja «No se puede armar» se sale un poco de su columna por la izquierda y, en ¿Es primo?, «primo» toca los bordes de su paralelogramo (la columna es muy angosta); en la escalera del papel, el cartel «≈ 439 805 km» tapa el número 40 de la escala; en Collatz, la etiqueta «no» de `¿n > mayor?` queda sobre la flecha que vuelve de `mayor = n`.

### 2026-11-04 · Problemas resueltos: cuatro casos de Bucles

- **Sección nueva del catálogo, Bucles** (entre Condicionales y Texto a fondo, con su botón en el filtro de tema; «Para después de Proyecto: adivina el número»), con cuatro casos elegidos por el autor entre ocho propuestas (las otras cuatro quedan en el banco de ideas de la guía). Escritos por agentes en paralelo y revisados. Orden: mañana → alcancía → papel → primo → Collatz → El vuelto.
  - **La alcancía** ★★ (`problemas/alcancia/`): `while ahorro < meta` que suma `semanal` y cuenta semanas. 4 datos: 100 de a 15 (7 semanas, sobran 5), 90 justos (6, sobran 0), ya tenía 30 (5) y ya tenía 120 (0 vueltas, ×0 en el cuerpo). Escena: el frasco por capas, la raya de la meta y lo que sobra rayado en rojo. Detalles: vueltas = `(meta + semanal - 1) // semanal` (enlace a buses), `<` frente a `<=` con 90, y `semanal = 0` o `-5` sin fin con «Ctrl + C» y su `KeyboardInterrupt`. Enseñanza: «¿Y si cada semana pone un sol más?» (100: 6 en vez de 7; 500: 21 en vez de 34; 1000: 33 en vez de 67).
  - **El papel hasta la Luna** ★★ (`problemas/papel/`): `grosor = grosor * 2` en mm. 4 datos: tu altura (14 dobleces), un edificio (19), el Everest (27) y la Luna (42, 439804651110.4 mm). Escena: escalera logarítmica de 10 referencias (de la hoja a la Luna), un peldaño por doblez, y la pila de capas. Detalles: meta al doble = un doblez más, el grosor final nunca pasa del doble de la meta, `grosor = 0` sin fin. Enseñanza: «¿Sumar o duplicar?» (3 844 000 000 000 hojas contra 42 dobleces; Britney Gallivan, la primera en doblar un papel 12 veces, en 2002).
  - **¿Es primo?** ★★★ (`problemas/primo/`): `for d in range(2, n)` con `break` y el centinela `menor = 0` (no se usan `True`/`False` en variables: no se vieron como bandera); `mayor = n // menor` en otra línea para no pasar de 36 caracteres. 4 datos: 91 (`91 = 7 * 13`, 6 pruebas), 97 (95 pruebas), 15 y 2 (`range(2, 2)` vacío). Escena: las sillas en `d` filas frente al escenario, las que sobran en naranja; con `d` grande, las filas pasan a columnas. Detalles: barras de pruebas de 2 a 200, el `else` dentro del `for` («91 es primo» 5 veces) y sin `break` (`91 = 13 * 7`), y n = 1 o 0. Enseñanza: «¿Hace falta probar todos?» (parejas de divisores; 97: 8 pruebas, 7919: 87, 1 000 003: 999).
  - **La conjetura de Collatz** ★★★ (`problemas/collatz/`): `while n != 1`, par o impar, `pasos` y `mayor`, `print(n, end=" ")`. 4 datos: 6 (8 pasos), 7 (16), 27 (111 pasos, cima 9232; 688 pasos de traza) y 1 (0 vueltas, `print()` da una línea vacía). Escena: la montaña rusa (bajadas pares en verde azulado, subidas impares en naranja), el carrito y la raya del mayor; dibuja cualquier paso de golpe. Detalles: horizonte de pasos de 1 a 100, `/` en vez de `//` (`3.0 10.0 …`) y `pasos` dentro del `else`, 0 y −5 sin fin. Enseñanza: «¿Siempre llega a 1?» (Collatz, 1937; comprobado hasta 2^68 en 2020) con una montaña para cualquier número hasta 100 000.
- El día de mañana y El vuelto enlazan a la sección nueva en su pie. `CLAUDE.md` («Casos publicados») y el banco de ideas de la guía, al día.
- Probado con `herramientas/probar-caso.js` (también `reducir`) a 1366×657, 1280×800 y 390×844: cada bloque cabe, sin errores ni desborde, y cada dato llega al final con la salida de python3. La prueba de Collatz tarda unos 10 minutos (toca los 688 pasos del 27).
- **Para revisar**: la consola de Collatz muestra `end=" "` con líneas en fila (CSS propio de la página): si otro caso lo necesita, llevarlo a `reproductor.js` (una opción de salida sin salto de línea). ~~Con la Luna, el valor de `grosor` (`439804651110.4`) se parte en dos renglones en su caja.~~ (arreglado el 2026-11-08). El agente de ¿Es primo? midió que, con el CSS actual, una línea de 35 o 36 caracteres puede tocar el mapa de calor por pocos píxeles (en el vuelto, a 390 y a 1280 px); su página agranda la columna del código y achica la letra en el móvil. Conviene resolverlo en `problemas.css` (va con el punto del código que no se desplaza de lado, arriba). **Probar con alumnos** si el ×95 y el ×0 del mapa de calor se leen como «cuántas vueltas dio».

### 2026-11-04 · Matrices: 6 lecciones

Tema nuevo después de Errores (el plan está en CLAUDE.md, «Plan: Matrices»): matrices de números de cualquier tamaño, a partir de la cuadrícula de 3×3 de Listas dentro de listas. Primero la pieza compartida:
- **`assets/js/matriz.js`** (`Matriz.crear`, CSS en `base.css` bajo `.matriz`): una tabla en CSS grid con `subgrid` (cada fila es un elemento), el número de fila a la izquierda y el de columna encima, rótulos opcionales (alumnos y cursos), casillas que se achican para caber a lo ancho (8 columnas en 390 px; se mide con `offsetWidth` porque una fila que entra está escalada), `marcar` con casilla fantasma roja si se sale, `marcarFila`, `marcarColumna`, `clases`, dedos `f` y `c` que se deslizan (pueden quedar fuera, punteados), `cambiar` con vuelo, `agregarFila` / `quitarFila` y totales al margen (`totales`, `total`, `marcarTotal`). `Matriz.python` y `Matriz.codigo`.

Luego las seis lecciones se escribieron en paralelo, una por agente, con las salidas comprobadas con `python3`:
- **1/6 · Filas y columnas** (`matrices`, 10 pasos): la libreta de 4 × 3 (tocar un alumno ilumina su fila y su línea del código; un curso, su columna), `notas[f][c]` con tres misiones, `len` de filas y columnas, cambiar `f` y `c` de lugar (otra nota sin aviso o `IndexError`), los dos dedos que recorren (`print` corre 12 veces), imprimir como tabla con `end=" "`, sin índices, ¿hace falta la posición? y un reto de 3 × 5.
- **2/6 · Armar una matriz** (`matrices-crear`, 10 pasos): armarla a mano con tres botones de código (cada lista con su color), con dos `for`, del tamaño que quieras, la trampa de `fila = []` afuera, `[[0] * 4] * 3`, ¿tres listas o una?, la tabla de multiplicar, leer la libreta con `BucleInput` y el reto de la identidad.
- **3/6 · Sumar por filas y por columnas** (`matrices-sumas`, 9 pasos): una fila es una lista (`sum`), el promedio de cada alumno, una columna con `c` fijo, el promedio de cada curso, el total, la más alta y dónde está (`return mejor_f, mejor_c`), aprobados por curso (¿qué `for` va afuera?) y el reto del curso más difícil, probado en tres libretas.
- **4/6 · Diagonales y vecinos** (`matrices-recorridos`, 11 pasos): tocar la diagonal del cuadrado mágico de Durero, un solo `for`, la otra diagonal, por columnas, los cuatro vecinos, más arriba de la fila 0 (`-1` mira la otra orilla sin error), más abajo de la última (`IndexError`), revisar antes de mirar, las cimas de un mapa (con una meseta de dos 5) y el reto de contarlas (las 27 combinaciones comprobadas).
- **5/6 · Transformar una matriz** (`matrices-transformar`, 10 pasos): dos puntos para todos (tocar cada nota), fila por fila, sin pasar de 20 (`min`), parcial + final, ¿y si no son del mismo tamaño?, el espejo de una F de 0 y 1, las filas se vuelven columnas (el alumno toca dónde cae `t[c][f]`), girar el dibujo con `transpuesta` y `espejo` y el reto de la transpuesta.
- **6/6 · Proyecto: la sala de cine** (`matrices-proyecto`, 8 pasos): vender entradas tocando la sala, cinco partes (dibujar con `"ABCDE"[f]`, `reservar`, ¿ese asiento existe? con `try`, libres, dos juntos) y la taquilla completa (31 líneas) con `BucleInput` y cinco misiones; su salida coincide con python3.12 en 5 juegos de entradas.

Después, en `matriz.js` y `base.css`: la casilla fantasma de una columna que se sale ya no queda angosta en la columna de los totales, la casilla marcada se ve aunque tenga una clase, los totales largos (`12.5`) achican su letra y un dedo con nombre largo abre más lugar a la izquierda. Portada con la tarjeta del tema y «Siguiente: Matrices →» en el proyecto de Errores. Probado con Playwright a 1366×657, 1280×800 y 390×844 (también con movimiento reducido): sin errores de JavaScript ni desborde horizontal.

### 2026-11-02 · Problemas resueltos: tres casos más de Condicionales y textos revisados

- **Textos revisados** en bisiesto, podio y estacionamiento (pedido por el autor: buen sentido gramatical y nada que se preste a malinterpretarse). El bisiesto dice la regla en tres pasos numerados con «divisible entre 4 / 100 / 400», sin «salvo… salvo» ni «excepciones»; el podio quitó una doble negación; el estacionamiento explica «hora o fracción adicional» y su nota del pago concuerda con 1, 2 o más horas. La guía suma esas reglas en «Texto y estilo».
- **Tres casos nuevos** en la sección Condicionales (orden: bisiesto → podio → triángulo → celular → estacionamiento → mañana → El vuelto):
  - **¿Se puede armar el triángulo?** ★★★ (`problemas/triangulo/`): lados de menor a mayor, `a + b <= c`, tipo con `and`/`or` y rectángulo con Pitágoras. Detalles: por qué basta una comparación y no hace falta `a == c` (con datos desordenados, 8, 2, 3 da «Triángulo escaleno»). Enseñanza: «¿Y con decimales?» (0.5, 1.2, 1.3 y la tolerancia; la línea del arreglo mide 38 caracteres, fuera del reproductor).
  - **¿Qué plan de celular me conviene?** ★★★ (`problemas/celular/`): el mejor hasta ahora con `<` (empate: gana el primero del folleto). La salida dice «Conviene el plan …» (con «Te conviene» pasaba de 36 caracteres). `elif plan_c < costo` no falla con estos precios: el detalle muestra comparar C con `plan_a` (falla de 14 a 20 GB). Enseñanza: el más barato cambia tres veces (C hasta 4, A de 5 a 9, C de 10 a 13, B desde 14).
  - **El día de mañana** ★★★★ (`problemas/manana/`): 27 líneas; nudillos y `% 2`, el bisiesto resumido en un nodo del diagrama. Detalles: 353 / 11 / 1 días en 2026; `30 + mes % 2` para todos falla en 5 días y `>=` en 12. Enseñanza: fechas imposibles y la revisión con `or` (el código del arreglo se muestra resumido).
- **`problemas.css`**: en el móvil, el carrusel del bloque 1 no dejaba pasar de la historia a la hoja del enunciado (las hojas están en `.enunciado__hojas`, con `display: contents`, sin punto de imán). Arreglado para todos los casos.
- **Para revisar**: a 1366×657 el código del reproductor se desplaza en celular (21 líneas) y mañana (27), como en el podio. En el móvil, en el diagrama del celular la etiqueta «no» entre dos rombos seguidos roza el borde.

### 2026-11-01 · Problemas resueltos: tres casos de Condicionales

- **Sección nueva del catálogo, Condicionales** (entre Variables y fórmulas y Texto a fondo, con su botón en el filtro de tema), con tres casos elegidos por el autor entre seis propuestas:
  - **¿Es año bisiesto?** ★★ (`problemas/bisiesto/`): `elif` de lo particular a lo general (400, 100, 4). Escena: el año cae por tres filtros y la hoja de febrero de ese año gana o pierde el 29. Detalles: cuántas preguntas en 400 años (1 / 3 / 96 / 300), el orden al revés falla con 1900 y 2100, y la versión en una línea (con `de4`, `de100`, `de400`: sin paréntesis dice que 2026 es bisiesto; con `anio % 4 == 0 and (…)` los paréntesis no cambian nada, por eso no se usó). Enseñanza: «¿Por qué tantas reglas?», el desfase en siglos.
  - **El podio de la carrera** ★★★ (`problemas/podio/`): tres tiempos ordenados con `and` e `if` anidados (32 líneas). Escena: el árbol de decisiones de 6 hojas, con el `and` que se corta, y el podio. Detalles: siempre 3 o 4 comparaciones; decidir primero y último por separado falla con tres empates (Lucía desaparece); los empates. Enseñanza: «¿Y con cuatro corredores?» (24 hojas; adelanto con `sorted()`).
  - **El estacionamiento** ★★★ (`problemas/estacionamiento/`): 15 minutos gratis, hora o fracción con `(minutos + 59) // 60`, tope con `if` y la medianoche con `% 1440`. La salida dice `Estuviste N min` (con «minutos», la línea pasaba de 36 caracteres). Escena: el ticket con dos relojes, la barra de horas y el tubo de monedas con la raya del tope. Detalles: la gráfica escalonada, `minutos // 60 + 1` cobra de más en 60 y 120, y casos borde (15 justos, misma hora, 25 horas cobran como 1). Enseñanza: «¿Conviene salir y volver a entrar?» (partir 3 horas en tramos; con tramos de menos de 15 minutos sale gratis, y la regla de la placa lo arregla).
- **`reproductor.js`**: al terminar, el mapa de calor escribe ×0 (en gris) en las líneas con código que no corrieron: las ramas que no se tomaron. El podio además marca ×0 durante la ejecución, en cuanto una rama queda descartada.
- Pie de los vecinos: El reloj → bisiesto → podio → estacionamiento → El vuelto. `CLAUDE.md` y el banco de ideas de la guía, al día (quedan el plan de celular, el día de mañana y el triángulo).
- **Para revisar**: a 1366×657 el código del reproductor se desplaza en los tres (17, 32 y 16 líneas; sigue a la línea activa); a 1280×800 caben bisiesto y estacionamiento. En el móvil, el bisiesto angosta la columna de números del código en su página (la línea 16 llegaba al mapa de calor): si otro caso lo necesita, pasarlo a `problemas.css`. El árbol del podio en el móvil usa iniciales y se ve chico. **Probar con alumnos** si el ×0 se entiende como «esta rama no corrió».

### 2026-11-01 · Problemas resueltos: guía para armar casos y prueba guardada

- **`problemas/COMO-ARMAR-UN-CASO.md`**: lo aprendido con los seis primeros casos, para escribir más (pedido por el autor). Qué hace un buen caso (problema cotidiano, una idea central, algo que se pueda dibujar, un giro final), cómo elegir el tema (la última lección que hace falta) y la dificultad (de 1 a 5, con ejemplos), una tabla de lo que se puede usar en cada sección, la plantilla del enunciado (historia + Problema, Entrada, Salida y Ejemplos), qué va en cada bloque, reglas del programa (líneas de 36 caracteres o menos, datos primero, verificar con python3, decimales como los escribe Python), los datos de entrada y la escena, cómo publicarlo (catálogo, vecinos, documentos) y cómo probarlo. Al final, un banco de ideas por tema con nivel, escena y giro final.
- **`herramientas/probar-caso.js`**: la prueba con Playwright que se usó para los casos, ahora guardada (antes vivía en `/tmp` y se perdía con la sesión). Revisa que cada bloque quepa a 1366×657, 1280×800 y 390×844, desborde, errores, que el código no llegue al mapa de calor, cada dato de entrada hasta el final (imprime la consola) y el recorrido del diagrama; con `reducir`, lo mismo con movimiento reducido; con `catalogo`, los filtros del catálogo. Deja capturas en `capturas/`.
- `CLAUDE.md` apunta a la guía (en «Problemas resueltos» y en «Convenciones de trabajo»).

### 2026-11-01 · Problemas resueltos: buses, reloj y el catálogo por tema

- **La excursión en buses** (`problemas/buses/`, `problema-buses`, ★★, escrita por un agente): 47 alumnos en buses de 12. `llenos` y `sobran` con `//` y `%`, `buses = (alumnos + extra) // asientos` con `extra = asientos - 1` (redondear hacia arriba sin `if`) y los asientos libres. Escena: la fila de alumnos que suben a la cochera; los «de mentira» del `+ 11` como círculos vacíos. 4 datos: 47, 48 justos (el +11 no agrega un bus), 49 (un alumno solo en el último) y 30 en un bus de 40. Detalles: por qué funciona el +11, `alumnos // asientos + 1` falla con 48, y los casos borde (`ZeroDivisionError`). Enseñanza: «¿Un bus con un solo alumno?», repartir parejo con `//` y `%`.
- **El reloj que da la vuelta** (`problemas/reloj/`, `problema-reloj`, ★★, escrito por un agente): son las 9 y pasan 30 horas. `total`, `vueltas = total // 12`, `nueva = total % 12`. Escena: el reloj de agujas que da sus vueltas, con un contador, y la tira del total partida en bloques de 12. 4 datos: 9 + 30, 9 + 5, 10 + 100 y 9 + 3 (`Serán las 0`: el reloj marca 12). Detalles: mil horas con el mismo trabajo, el arreglo `(total - 1) % 12 + 1` y hacia atrás (`(9 - 15) % 12 = 6`). Enseñanza: «Todo lo que da vueltas» (días con `% 7`, minutos con `% 60`, reloj de 24 horas).
- **Sin números de caso** (pedido por el autor): «Caso 03» pasó a «Caso de Variables» (el tema que hace falta para leerlo) en la página, la cabecera y el título. El progreso no cambia (la clave es el nombre del caso).
- **Catálogo por tema**: una sección por tema en el orden del curso (Variables y fórmulas, Texto a fondo, Listas, Otras estructuras, Ordenar), cada una con «Para después de …», y dentro de cada una del más fácil al más difícil. Lo «Próximamente» va en su sección.
- **Dificultad de 1 a 5 estrellas** (las llenas en ámbar) y **filtro por dificultad**, que se combina con el de tema; si no queda ningún caso, «Todavía no hay casos con ese filtro». Niveles: la cuenta 1; buses, final y reloj 2; el vuelto 3; el torneo (pronto) 4; el laberinto 5; el mensaje secreto (pronto) 3.
- **Pie de cada caso** en el orden del catálogo: cuenta → buses → final → reloj → vuelto → laberinto. En el móvil se esconden «Caso anterior:» y «Siguiente caso:» (`.caso-fin .largo`, ahora en `problemas.css`). La cabecera no se parte en dos líneas en el móvil (el sello se recorta con «…» si no cabe).
- Probado con Playwright a 1366×657, 1280×800 y 390×844: cada bloque de los seis casos cabe en la pantalla, sin errores ni desborde; los filtros del catálogo combinados (p. ej. Listas + ★★ deja el aviso de vacío).

### 2026-11-01 · Problemas resueltos: dos casos básicos (03 y 04)

Casos que solo usan lo de Variables → Mensajes con f-strings (sin `if`, bucles ni listas), pedidos por el autor para empezar por lo básico. En el catálogo, un filtro nuevo «Variables»; el orden de lectura queda 03 → 04 → 01 → 02 (enlaces al pie de cada caso).
- **Caso 03 · La cuenta del restaurante** (`problemas/cuenta/`, `problema-cuenta`, ★☆☆): cinco amigos en una pollería, 137.50 de consumo y 10% de propina. `propina = consumo * porcentaje / 100`, `total`, `cada_uno = total / personas` y tres `print` con `:.2f`. Conceptos: un porcentaje con una cuadrícula de 100, el orden de las líneas (cambiadas dan `NameError`) y `:.2f`. La escena es la mesa: el ticket se llena, una barra consumo + propina se corta en partes iguales que vuelan a cada persona, y al final «5 × 30.25 = 151.25 ✓ cierra». 4 datos: la pollería, una pizza con 15%, un menú de 45.90 (el total guarda `50.489999999999995`: por qué el dinero va con `:.2f`) y 100 entre 3 (falta un céntimo). Detalles: siempre el mismo trabajo (tabla con dos controles), repartir antes o después da lo mismo, y `personas = 0` (`ZeroDivisionError`). Enseñanza: «¿Siempre cierra la cuenta?»: con `:.2f` entre 3 falta un céntimo y entre 6 sobran dos; en céntimos, con `//` y `%`, algunos pagan un céntimo más y cierra.
- **Caso 04 · ¿Cuánto necesito en el final?** (`problemas/final/`, `problema-final`, ★★☆, escrito por un agente): con prácticas 9 y 12, el final que vale doble y 11 para aprobar: `puntos = aprobar * 4`, `faltan = puntos - p1 - p2`, `final = faltan / 2` y la comprobación con la fórmula del promedio. Conceptos: un promedio con pesos, deshacer una cuenta (al revés, en orden inverso) y `/` siempre da decimales. Diagrama en zigzag de 3×3 (una columna en el móvil). La escena es una barra de puntos de 4 partes con la meta en 44 y una regla de 0 a 20. 4 datos: 9 y 12, 14 y 16, 5 y 6, y 2 y 0 (necesita 21.0: imposible, y el programa no se da cuenta). Detalles: por qué el final vale el doble, los paréntesis importan (sin ellos da 29.0) y notas enteras (`(faltan + 1) // 2`). Enseñanza: «¿Y si sale más de 20?», con el `if` que haría falta y el enlace a Condicionales.
- En `problemas.css`, una caja de variable con un valor largo (`33.333333333333336`) ya no se sale de su columna: el valor se parte.
- Probado con Playwright a 1366×657, 1280×800 y 390×844 (también con movimiento reducido): cada bloque cabe en la pantalla, sin errores de JavaScript ni desborde horizontal, y las cuatro entradas de cada caso llegan al final con la salida que da python3.

### 2026-11-01 · Problemas resueltos: bloques de una pantalla y diagrama de flujo

Ajustes pedidos por el autor a los dos casos:
- **Cada bloque cabe en una pantalla** (`.panel`, con imán al bajar y puntos al costado), medido con Playwright a 1366×657, 1280×800 y 390×844. En el móvil, lo que va lado a lado se vuelve carrusel y el reproductor muestra una parte a la vez con pestañas (Dibujo / Código / Variables); el código largo se desplaza solo, siguiendo la línea activa.
- **El caso con el enunciado completo**: la historia y una hoja con Problema, Entrada, Salida y Ejemplos.
- **La idea como diagrama de flujo**: `assets/js/flujo.js` (nodos de inicio/fin, proceso, decisión y datos, flechas que vuelven rodeando, filas que crecen en el móvil, `recorrer` para que una ficha lo siga con un ejemplo). En el laberinto, el diagrama es el cuerpo de `buscar(f, c)` con el nodo «buscar(vecino) ↺ la misma función».
- **Código y ejecución en un solo bloque**: el reproductor colorea cada línea con su paso de la idea (`ideas`).
- **«¿Lo entendiste?» pasó a «Detalles del algoritmo»**: tres tarjetas que se entienden sin volver al código. Vuelto: siempre 6 vueltas (tabla con un control), el orden de la lista (5 piezas frente a 87) y qué pasa si paga menos. Laberinto: cuántas llamadas como mucho (`1 + 4 × L`), qué pasa sin la miga (`RecursionError`) y cómo el orden de las direcciones cambia el camino.
- **La enseñanza final** se mantiene («¿Siempre funciona?», «¿Es el camino más corto?»). El caso queda «visto» al llegar al final (el catálogo dice «✓ Visto»).

### 2026-11-01 · Problemas resueltos: la zona y un piloto con dos casos

Una zona nueva, aparte de las lecciones y con su propio estilo (ver «Problemas resueltos» en CLAUDE.md): el alumno no programa; lee un caso más grande, entiende las ideas y al final ve el programa terminado correr con animaciones.
- **Estilo de cuaderno** (`assets/css/problemas.css`): papel crema con renglones, títulos con serifa, tinta azul, notas al margen en lápiz rojo y un escenario oscuro para la ejecución. Página larga que se lee bajando, con índice al costado y raya de avance (`assets/js/problemas.js`).
- **`assets/js/reproductor.js`**: la ejecución como un video: datos de entrada preparados (las líneas que cambian llevan raya amarilla), barra de tiempo para ir adelante y atrás, capítulos con rombos, momentos clave que pausan solos, velocidad, rastro de cada variable, mapa de calor de las líneas, nota de cada paso, consola y la escena propia del caso. Teclado: espacio, flechas, Inicio y Fin.
- **Catálogo** `problemas/index.html` (fichas con dibujo, dificultad, temas, filtro y «✓ Resuelto») y una banda en la portada.
- **Caso 02 · El laberinto** (`problemas/laberinto/`, `problema-laberinto`, escrito por un agente): `lab[f][c]` tocando casillas, los cuatro vecinos con `for df, dc in [...]`, «dejar una miga y volver por ella» con la pila; la idea en 4 pasos; la escena es la cuadrícula con el ratón, migas, callejones tachados, una pila compacta, contadores y una cámara que sigue al ratón (botón «Seguir al ratón»; sin zoom con movimiento reducido); 4 laberintos (sencillo, con callejones, sin salida y dos caminos), comprobados contra python3; 3 preguntas y «¿Es el camino más corto?» con una ola de búsqueda a lo ancho. Las llamadas que vuelven enseguida (pared, miga o `x`) se agrupan en un paso (`ejecuta: [...]`).
- Al juntarlos, en las piezas compartidas: `ejecuta` en `reproductor.js` (un paso con varias líneas suma todas en el mapa de calor), la escena recibe la velocidad, el código largo se desplaza dentro de su columna en escritorio, los textos del reproductor ya no se agrandan con los de la página y el índice se esconde detrás de la portada, del código ancho y de la ejecución.
- **Caso 01 · El vuelto de la cafetería** (`problemas/vuelto/`, `problema-vuelto`): `//` y `%` con una tira que se parte, recorrer la lista de valores, lo que falta se achica; la idea voraz en 4 pasos; la escena es una caja registradora (la pantalla «FALTA», el cajón con su ranura iluminada y los billetes que vuelan a la bandeja); 4 datos de entrada (87, 188, vuelto 0 y monedas raras 4, 3 y 1, donde la estrategia voraz no da lo mejor); 3 preguntas y «¿Siempre funciona?».

### 2026-11-01 · Errores: 7 lecciones

Tema nuevo después de Ordenar (el plan está en CLAUDE.md): leer un mensaje de error sin miedo y atrapar errores con `try`/`except`. Primero se hicieron las piezas compartidas:
- **`assets/js/mensaje-error.js`**: el `Traceback` como lo imprime Python 3.12 (`MensajeError.crear`: marcos, `^^^` o `subrayado` con `~`, «Did you mean», línea «En español», rótulos «dónde / qué línea / qué pasó», partes tocables que iluminan su línea en el código), el programa que se corta (`romper`: la línea roja con la pieza subrayada en onda y las de abajo apagadas con «no se ejecuta»; `sintaxis: true` apaga también las de arriba) y `try`/`except` (`zona`: raya azul en la zona protegida y naranja en la red; `lanzar`: una ficha roja con el tipo vuela de la línea que falla al `except`, que se ilumina, o rebota si no es su tipo). CSS en `base.css`, «Mensaje de error».
- **`assets/js/python.js`**: el coloreador de Python compartido (`Python.escribir`, `Python.colorear`, comillas simples, `tk-excepcion`), para no copiar uno en cada página.
- **`pasos.js`**: la salida se vuelve a repartir cuando lo que se ve o la salida cambian de alto (`ResizeObserver`; lo pedía la nota de Otras estructuras), y `Pasos.feedback` admite `{ html }` y conserva las clases propias del elemento. **`opciones-codigo.js`** colorea `try`, `except` y demás palabras clave. `Codigo.limpiar` borra también las marcas de error.

Luego las siete lecciones se escribieron en paralelo, una por agente, con todos los mensajes copiados de ejecutar los programas de verdad con `python3.12`/`3.13`:
- **1/7 · Leer un mensaje de error** (`errores`, 9 pasos): el programa se corta en la línea 4 («Hola» queda, «Fin» no sale), qué queda en la consola, las partes del mensaje, leerlo de abajo arriba, «Did you mean» (calculado con el algoritmo de CPython), dónde se corta, por qué no existe un nombre y un reto con dos errores.
- **2/7 · Errores al escribir** (`errores-sintaxis`, 10 pasos): un escáner lee todo antes de correr; falta `:`, paréntesis sin cerrar (tocar las parejas), texto sin cerrar, `=` en vez de `==`, la sangría con botones (16 combinaciones reales), ¿qué error da? y un reto con tres errores que se destapan uno a uno.
- **3/7 · Cada error con su nombre** (`errores-tipos`, 9 pasos): una colección de fichas (TypeError, ValueError, ZeroDivisionError, IndexError, KeyError, AttributeError), predecir, emparejar mensajes y causas, la máquina `int()` con dos puertas (tipo y valor), clasificar, el mismo programa con otro dato y el detective.
- **4/7 · El error viene de una función** (`errores-traza`, 8 pasos): un mensaje con dos lugares, la traza con la pila congelada en el error, dónde se arregla, tres niveles, leer de abajo arriba, el dato malo que vino de afuera y un reto con `.split()`.
- **5/7 · try y except** (`errores-try`, 9 pasos): el trapecista con y sin red, dos caminos, ¿qué imprime?, cada red atrapa su tipo (el `ZeroDivisionError` rebota), dos `except`, un `try` corto, la trampa de `except:` sin tipo y armar la red.
- **6/7 · Volver a pedir un dato** (`errores-pedir`, 9 pasos): un dato malo lo corta todo, `while True` con `try` y `break` (`BucleInput`), `isdigit` frente a `int`, el 25 que se cuela, dos filtros con `continue`, sin el primer `continue` (`NameError`), `pedir_nota` y un reto con cuatro misiones.
- **7/7 · Proyecto: la calculadora que no se rompe** (`errores-proyecto`, 8 pasos): romperla de cuatro formas, cinco partes (partir y desempaquetar, convertir, operador desconocido, un `except` para cada error, «fin») y el programa completo (26 líneas) con seis misiones; su salida coincide con python3 en 29 entradas.

Portada con la tarjeta del tema y «Siguiente: Errores →» en el proyecto de Ordenar. Probado con Playwright a 1280×800, 1366×657 y 390×844 (también con movimiento reducido): sin errores de JavaScript ni desborde horizontal.

### 2026-10-31 · Conjuntos: el código de «Sacar una ficha» se acumula

Al tocar `remove` o `discard`, el código se reemplazaba por esa sola línea y se perdía `colores = {"rojo", "azul", "verde"}`. Ahora la definición se queda arriba y cada acción se suma debajo (hasta 4, con el alto reservado); una línea que da `KeyError` se muestra, pero no queda en el programa. Se revisó con un script el resto del tema: los demás cambios de código son a propósito (otra versión, otra frase, completar el espacio en blanco).

### 2026-10-31 · Otras estructuras: 7 lecciones

Tema nuevo después de Listas y antes de Búsquedas: tuplas, diccionarios y conjuntos (el plan está en CLAUDE.md). Primero se hicieron las piezas visuales, hermanas de los casilleros: la tupla en `lista.js` (`tupla: true`: paréntesis y candado; `rechazar(i)` sacude lo que no se puede cambiar; `Lista.tupla` y los objetos simples se imprimen como tupla y diccionario), el diccionario en `assets/js/dicc.js` (casilleros con una clave colgada encima; `poner`, `quitar`, `marcar` con `KeyError`, vista vertical) y el conjunto en `assets/js/conjunto.js` (una bolsa con fichas sueltas; un repetido rebota; `Conjunto.venn` con dos bolsas que se cruzan y la zona del resultado iluminada). Luego las siete lecciones se escribieron en paralelo, una por agente.
- **1/7 · Una lista que no cambia** (`estructuras`, 10 pasos): tuplas, se leen como una lista, el `TypeError` del candado, `.append()` no existe, desempaquetar (y el `ValueError` si no coincide), `a, b = b, a`, `return menor, mayor` y un reto de minutos a horas.
- **2/7 · Cada valor con su nombre** (`estructuras-diccionarios`, 10 pasos): de dos listas en el mismo orden a un diccionario, pedir por clave, `KeyError`, `len` e `in`, agregar y cambiar, `del`, `.get()` y el total de una compra.
- **3/7 · Recorrer un diccionario** (`estructuras-recorrer`, 9 pasos): `for` sobre las claves, `.items()`, `.values()` (y las trampas `max(notas)` y `sum(notas)`), aprobados, la mejor nota con su nombre y un diccionario nuevo.
- **4/7 · Contar con un diccionario** (`estructuras-contar`, 9 pasos): palitos a mano, `if x in conteo`, letras de «banana», el `KeyError` sin revisar, `.get(x, 0) + 1`, palabras de una frase y quién ganó.
- **5/7 · Conjuntos** (`estructuras-conjuntos`, 9 pasos): `.add()` con repetidos, `remove` y `discard`, sin índices ni orden, `set(lista)`, `{}` frente a `set()`, `|`, `&` y `-` con las dos bolsas, y las letras en común.
- **6/7 · Estructuras juntas** (`estructuras-juntas`, 10 pasos): diccionario de listas, lista de diccionarios, lista de tuplas y cuál conviene en cinco situaciones.
- **7/7 · Proyecto: la votación del salón** (`estructuras-proyecto`, 9 pasos): jugar sin código, cinco partes (¿es candidato?, nadie vota dos veces, contar, `ganador` que devuelve dos valores, empates), el programa completo con `BucleInput` y misiones, y quiénes faltan votar.

Portada con la tarjeta del tema; el tres en raya enlaza ahora a Otras estructuras. Probado con Playwright a 1280×800, 1366×657 y 390×844 (también con movimiento reducido): sin errores de JavaScript ni desborde horizontal.

### 2026-10-31 · Ordenar: 7 lecciones

Tema nuevo después de Búsquedas (el plan está en CLAUDE.md), con burbuja, quicksort y mergesort. Primero se fijó en el plan un código Python común a las siete (para que las comparaciones coincidan entre lecciones: con las 8 notas de la carrera, burbuja 28, quicksort 14, mergesort 17) y se añadió **`assets/js/particion.js`**: una lista que se parte en pedazos, piso por piso, cada trozo bajo las columnas de donde salió y unido a su padre (CSS `.particion` en `base.css`). Luego las lecciones se escribieron en paralelo, una por agente, y se juntaron en `leccion/ordenar`.
- **1/7 · Intercambiar vecinos** (`ordenar`, 9 pasos): ordenar a mano tocando vecinos, `a = b` y `b = a` pierde un valor, la tercera caja `aux`, dos vecinos de una lista, una pasada decidida por el alumno, cuántas pasadas, el orden de las tres líneas y un reto («Haz de PC»).
- **2/7 · Ordenamiento de burbuja** (`ordenar-burbuja`, 10 pasos): traza con `i`, `j`, `aux` y la parte verde que crece, la PC eres tú, `burbuja` devuelve `None`, por qué `- 1` (IndexError) y `- i` (comparaciones de más), cuántas comparaciones (×2 → ×4), `hubo_cambio`, de mayor a menor y un reto.
- **3/7 · Quicksort** (`ordenar-quicksort`, 10 pasos): repartir alrededor del pivote, cada lado igual con `Particion`, el reparto en Python, la traza completa (pila compacta, fichas y partición), sin caso base (`IndexError`: la lista llega a `[]`), dos notas iguales con `elif`, una línea cambiada, la lista original no cambia y un reto.
- **4/7 · Mezclar dos listas ordenadas** (`ordenar-mezclar`, 10 pasos): dos montones tapados, por qué basta mirar la primera, la traza con los dedos `i` y `j`, decidir cada `if`, olvidar lo que sobra, `or` en vez de `and`, cuántas comparaciones, un adelanto de mergesort y un reto.
- **5/7 · Mergesort** (`ordenar-mergesort`, 9 pasos): partir y mezclar con `Particion`, la última mezcla a mano, partir 7 en 3 y 4, la traza con la pila, en qué orden pasa todo, cuántos pisos (frente a burbuja), tres trampas y un reto.
- **6/7 · ¿Cuál ordena más rápido?** (`ordenar-comparar`, 9 pasos): carrera en tres carriles, duplicar hasta 256, un millón de valores, listas ya ordenadas y al revés, por qué se atasca quicksort, mil valores en cuatro casos, la idea de `sorted()` y un reto con cinco casos.
- **7/7 · Proyecto: la tabla de posiciones** (`ordenar-proyecto`, 8 pasos): ordenar una tabla a mano, cinco partes (leer, de mayor a menor, mover las dos listas, empates, puestos) y el programa completo con `BucleInput` y cuatro misiones.

Portada con la tarjeta del tema y «Siguiente: Ordenar →» en el proyecto de Búsquedas. Probado con Playwright a 1280×800, 1366×657 y 390×844 (también con movimiento reducido): sin errores de JavaScript ni desborde horizontal. Al probar, el plan decía que quicksort sin caso base da `RecursionError`; con este código da `IndexError` (se corrigió en CLAUDE.md).


### 2026-10-31 · Búsquedas: 7 lecciones

Tema nuevo después de Listas (el plan está en CLAUDE.md). Primero se añadieron a `lista.js` las dos piezas del tema: casilleros **tapados** (`tapar`, `destapar`: buscar sin ver, como la PC) y **punteros** con nombre bajo la lista (`punteros({ inicio, medio, fin })`, que se deslizan y bajan un piso si chocan). Luego las siete lecciones se escribieron en paralelo, una por agente, y se juntaron en `leccion/busquedas`. En todas, un contador de comparaciones.
- **1/7 · Buscar uno por uno** (`busquedas`, 8 pasos): destapar hasta encontrar el 17, `buscar(lista, x)` línea a línea, la PC eres tú (True/False en cada comparación), mejor y peor caso, el `-1` en un `else` (falla tras una comparación), `in` e `.index()` por dentro y un reto.
- **2/7 · Buscar con condiciones** (`busquedas-condiciones`, 8 pasos): el primer desaprobado, dos listas paralelas, todas las posiciones, el último con `range(len - 1, -1, -1)`, un salón 3×3 con dos `for` y el reto `primero_con_20`.
- **3/7 · Partir a la mitad** (`busquedas-mitad`, 10 pasos): adivinar del 1 al 100, siempre el del medio, cuántas preguntas bastan (7 y 10), un diccionario de papel, casilleros ordenados que se apagan, qué pasa si no está ordenada y un adelanto del código.
- **4/7 · Búsqueda binaria** (`busquedas-binaria`, 9 pasos): el código con punteros y cajas del mismo color, decidir qué línea sigue, la tabla de seguimiento, cuando no está, los errores `inicio = medio` (bucle sin fin, cortado) y `<` en vez de `<=`, con nombres y un reto.
- **5/7 · Búsqueda binaria con recursión** (`busquedas-recursiva`, 8 pasos): la pila con `inicio` y `fin` en cada tarjeta, la vuelta hecha por el alumno, el caso base, `while` frente a recursión (mismas tablas), la trampa de la rebanada y un reto.
- **6/7 · ¿Cuál es más rápida?** (`busquedas-comparar`, 9 pasos): una carrera en dos carriles, el peor caso, duplicar la lista (×2 frente a +1), `mitades(n)` y `binario`, un millón de valores, la lista desordenada (ordenar cuesta) y buscar muchas veces.
- **7/7 · Proyecto: la PC adivina tu número** (`busquedas-proyecto`, 7 pasos): jugar sin código, cuatro partes (el medio, descartar la mitad, contar preguntas, detectar la trampa) y el programa completo con `BucleInput` y misiones (del 1 al 1000 cambiando una línea).

Portada con la tarjeta del tema y «Siguiente: Búsquedas →» en el tres en raya. Probado con Playwright a 1280×800, 1366×657 y 390×844 (también con movimiento reducido): sin errores de JavaScript ni desborde horizontal.

### 2026-10-29 · Escritorio: cada paso en una sola pantalla

En una PC casi todos los pasos obligaban a bajar: el título y el enunciado empujaban la animación hacia abajo y los retos iban en una columna de 40rem con los lados vacíos. Medido con Playwright en todas las lecciones (344 pasos), pasos que caben sin bajar:

| Pantalla (área visible) | Antes | Después |
|---|---|---|
| 1366×657 (laptop) | 51 | 177 |
| 1536×730 (laptop con escala 125 %) | 119 | 251 |
| 1920×960 (Full HD) | 295 | 328 |

- **Paso con `.lab`**: el paso entero es la tarjeta, en dos columnas: enunciado y código a la izquierda; lo que se ve y la salida a la derecha, desde arriba. Si la derecha queda mucho más alta, la salida pasa bajo el código (`paso--salida-abajo`, lo decide `pasos.js` al entrar al paso y al cambiar el tamaño de la ventana).
- **Paso con otra tarjeta** (retos, predicciones): el enunciado en una columna a la izquierda (fija al bajar) y la tarjeta a la derecha. Las opciones de código de varias líneas cortas van de dos en dos (`opciones--bloques`, desde 1280px).
- **Más ancho y más alto**: hasta 90rem de ancho; cabecera y pie más bajos; títulos de paso algo más chicos en escritorio.
- **Tras «Comprobar»**, si el mensaje queda bajo el pie, la página baja sola hasta él.
- El móvil no cambia (capturas a 390 px comparadas píxel a píxel antes y después).

**Lo que aún no cabe a 1366×657**: los programas completos de los proyectos (`paso-jugar`, hasta 48 líneas), la pila llena de Recursión (5 tarjetas), los resúmenes finales con código largo y algunos retos con objetivo + código + opciones. Ideas: que el código largo se desplace dentro de su caja siguiendo la línea activa, o que la columna derecha (tablero y consola) quede fija al bajar.

### 2026-10-28 · Recursión: más ejemplos para practicar y un proyecto nuevo

Recursión pasa de 4 a 7 lecciones; el plan está en CLAUDE.md. Las cuatro nuevas se escribieron en paralelo, una por agente, y se revisaron con capturas a 1280 y 390 px.
- **3/7 · Dígitos y bases** (`bases/`, `recursion-bases`, 10 pasos): `contar_digitos`, los restos de dividir entre 2, `binario` con el `print` antes (al revés) y después de la llamada (en orden), la versión que devuelve un texto, `a_base(n, b)` con controles y un reto para completar `a_base`.
- **5/7 · Imprimir combinaciones** (`combinaciones/`, `recursion-combinaciones`, 9 pasos): `lanzar(n, tiros)` con monedas, el árbol de decisiones, cuántas salen, piedra, papel o tijera en 2 rondas, podar ramas con `ultima` y el reto de la escalera (`escalera(falta, camino)`, 5 caminos). El árbol pasó a `assets/js/arbol.js` (CSS en `base.css`, `.arbol-llamadas`); Árbol de llamadas lo usa y se ve idéntica (capturas comparadas píxel a píxel).
- **6/7 · A practicar** (`practica/`, `recursion-practica`, 12 ejercicios): «¿Qué imprime?», «Completa el espacio en blanco», «Encuentra el error» y «Traza en la tabla», y un balance por tipo al final.
- **7/7 · Proyecto: el candado** (`candado/`, `recursion-candado`, 9 pasos): abrirlo a mano, `probar(n, clave)` genera las 27 claves, parar al encontrarla (el `True` baja por la pila), una pista que poda ramas y un reto con un candado de 4 ruedas y un tope de intentos.
- **Hanói escondida**: fuera de la portada y sin enlaces (ver arriba). Las etiquetas pasan a `/7` y los «Siguiente» van Valores → Bases → Árbol → Combinaciones → Práctica → Candado → Texto a fondo.

### 2026-10-28 · Árbol de llamadas: quién llama a quién en fibonacci

En el paso «Una función que se llama dos veces» costaba seguir las llamadas: todas las tarjetas decían «pausada en la línea 5», las fichas se amontonaban bajo la misma línea y el `▢` no decía quién lo iba a llenar.
- **La llamada pendiente con su nombre**: la tarjeta que espera muestra `return [fibonacci(3) ↑] + fibonacci(2)` (la de encima) y, al volver, el valor cae en su lugar (`return 2 + fibonacci(2)`). Lo mismo el programa: `print([fibonacci(4) ↑])`. En `pila.js`, `espera`.
- **La línea 5 con los números puestos**: debajo de la línea, `n=4  return fibonacci(3)     + fibonacci(2)`, cada parte bajo su llamada, con la que se hace resaltada en verde y el valor que llega en azul (`Codigo.valores`, o `valores` en el estado de la pila).
- **Fichas bajo su llamada**: la ficha `n=4` va bajo `fibonacci(n - 1)` o bajo `fibonacci(n - 2)`, según cuál espere (`columna` en `Codigo.pausas` y en la tarjeta).
- **Menos pasos**: «nace n» y el `if` van en un solo paso, y la llamada se anuncia en la tarjeta que llama (la nueva aparece después). Con `fibonacci(4)`, de 46 a 37 pasos. Botón nuevo «Siguiente salto ▸▸» (`saltar` en `Traza`, pasos con `parada: true`): avanza deprisa hasta la siguiente llamada o vuelta (18 saltos con `fibonacci(4)`).

### 2026-10-27 · Listas: cómo se hizo

Las lecciones 2 a 8 se escribieron en paralelo, una por agente (cada uno en su copia del repositorio y su rama), a partir de Listas 1/8 y `lista.js`; luego se revisaron con capturas a 390 px, se fusionaron en orden y se ajustó `lista.js` con lo que encontraron (tamaño de los casilleros según lo largo de los valores, `capacidad`, copia en profundidad, fila marcada en la cuadrícula). Scripts de prueba: recorrer todos los pasos desbloqueados (`maximo` en `lpa:progreso`) con capturas, y buscar listas partidas en dos filas.

### 2026-10-27 · Listas 8/8: Proyecto: tres en raya (michi)

**Lección** `lecciones/listas/proyecto/` (`data-leccion="listas-proyecto"`), 7 pasos:
1. Jugar una partida sin código, tocando el tablero (contra la PC o con otra persona), con la lista `tablero` al lado.
2. Parte 1 · Poner una ficha: `tablero[f][c] = turno` (trampas: al revés, `tablero[f] = turno` y `==`).
3. Parte 2 · Leer la fila y la columna: `dato.isdigit() and int(dato) <= 2` (trampas: sin `isdigit`, con `or` y solo `isdigit`).
4. Parte 3 · ¿Hay tres en línea?: las casillas de la columna k en `gano` (`t[0][k], t[1][k], t[2][k]`).
5. Parte 4 · Ahora le toca al otro: cambiar el turno con `if`/`else` (trampas: dos `if` separados, solo un `print` y `turno = "O"`).
6. Reto: el programa completo (48 líneas) con `BucleInput` y cuatro misiones: ganar con una columna, con una diagonal, intentar una casilla ocupada y llegar a un empate.
7. Resumen con el programa completo.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 7/8: Listas dentro de listas

**Lección** `lecciones/listas/anidadas/` (`data-leccion="listas-anidadas"`), 8 pasos:
1. Un tablero en tres filas: de `fila0`, `fila1` y `fila2` a `tablero = [[…], …]`; cada casilla vuela a la cuadrícula.
2. Cada casillero es una fila: `print(tablero[i])` imprime una lista entera.
3. Primero la fila, luego la columna: dos controles para `tablero[f][c]`, con la expresión resuelta paso a paso; hay que encontrar las tres X.
4. ¿Qué da cada una?: predecir `len(tablero)` (trampa: 9), `tablero[2][0]` y `tablero[3][0]` (IndexError).
5. Tu jugada: `tablero[f][c] = "O"` en una casilla vacía.
6. Fila a fila, casilla a casilla: dos `for` que dibujan el tablero en la consola, y una versión con `" | ".join(fila)`.
7. Reto: ¿dónde puedo jugar? (`tablero[f][c]` en el `if`; trampas `tablero[c][f]`, `tablero[f]` y `tablero[0][c]`).
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 6/8: Dos nombres, una lista

**Lección** `lecciones/listas/referencias/` (`data-leccion="listas-referencias"`), 8 pasos:
1. Con números, dos cajas: `b = a` copia el 5 y cambiar `b` no toca `a`.
2. ¿Y con una lista?: predecir qué imprime `print(a)` tras `b = a` y `b.append(20)`; aparece una segunda etiqueta sobre la misma fila.
3. Una lista, dos etiquetas: cambiar con un nombre y mirar con el otro, en los dos sentidos.
4. Si quieres otra lista, cópiala: `b = a.copy()` hace una fila nueva y cada una cambia por su lado.
5. ¿Otro nombre u otra lista?: predecir tres programas (`y = x`, `x.copy()`, `x[:]`).
6. Una lista que entra en una función: `agregar_nota(notas, 15)` cambia la lista de afuera; `sumar_uno(x)` con un número, no.
7. Reto: guardar las notas originales con `notas.copy()` antes de corregirlas; trampas `notas`, `notas[1]` y `notas.sort()`.
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 5/8: De texto a lista y de vuelta

**Lección** `lecciones/listas/texto/` (`data-leccion="listas-texto"`), 8 pasos:
1. Cortar una frase en palabras: `frase.split()` sobre una frase que el alumno cambia; cada palabra vuela de la cinta a su casillero, también con varios espacios seguidos.
2. ¿Letras o palabras?: predecir `len(frase)`, `len(frase.split())`, `frase.split()[-1]` y `list("sol")`.
3. Cortar en otro lugar: `"pan, té, ají"` con `.split()`, `.split(",")` y `.split(", ")`.
4. Limpiar cada pedazo: `cosas[i] = cosas[i].strip()` en un `for i in range(len(cosas))`.
5. De vuelta a un texto: `sep.join(partes)` con varios separadores, y el `TypeError` con números.
6. Varios números en una línea: `input().split()` y `notas.append(int(p))`, con la suma al final.
7. Reto: el día, el mes y el año de `"21/10/2026"` con `fecha.split("/")`; trampas `split()`, `list(fecha)` y `"/".join(fecha)`.
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 4/8: Ordenar y buscar

**Lección** `lecciones/listas/ordenar/` (`data-leccion="listas-ordenar"`), 8 pasos:
1. De menor a mayor: `ordenadas = sorted(notas)`; aparece otra fila y la original no cambia.
2. Ordenar la misma lista: `notas.sort()` (los casilleros viajan a su lugar) frente a `notas = notas.sort()` (`None`).
3. Al revés, y también textos: `sorted(…, reverse=True)` con notas y con nombres (las mayúsculas van antes).
4. El podio: qué rebanada de `ranking` va en el espacio en blanco (`[:3]`; trampas `[3:]`, `[-3:]` y `[1:3]`).
5. ¿Dónde está? ¿Cuántas veces?: `.index()` y `.count()`, y el `ValueError` de `.index()` frente al `-1` de `.find()`.
6. ¿Quién expone hoy?: `random.choice(alumnos)` como una ruleta.
7. Reto: `mejor(alumnos, notas)` devuelve `alumnos[notas.index(max(notas))]`, con tres juegos de datos.
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 3/8: Recorrer y acumular

**Lección** `lecciones/listas/recorrer/` (`data-leccion="listas-recorrer"`), 8 pasos:
1. Sumar todas las notas: `total = total + nota` línea a línea; cada nota vuela del casillero a la caja y `total` crece.
2. ¿Cuántos aprobaron?: predecir qué imprime (2, 3 o 5) y ejecutar; los casilleros se pintan verde o naranja y `cuantos` sube con los verdes.
3. La mayor hasta ahora: en cada vuelta el alumno decide si `mayor` cambia (la trampa: `12 > 12` en la primera vuelta).
4. Python ya lo sabe hacer: `sum`, `max`, `min` y `len` comparados con lo hecho a mano, y el promedio `sum(notas) / len(notas)` (trampas: 57 y 14.25).
5. Una lista solo con los aprobados: `aprobados = []` y `aprobados.append(nota)` dentro del `if`; la segunda lista crece.
6. ¿De quién es la nota?: `for i in range(len(notas))` con `alumnos` y `notas` en el mismo orden; se marca el mismo casillero en las dos.
7. Reto: ¿quién sacó la mayor nota? (`mejor` guarda un índice: `mejor = i`); trampas: `notas[i]` (IndexError), `mejor + 1` e `i + 1`, con tres pruebas.
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 2/8: Agregar y quitar

**Lección** `lecciones/listas/cambiar/` (`data-leccion="listas-cambiar"`), 8 pasos:
1. Una lista que crece: `compras = []` y botones que agregan cosas con `.append()`; cada valor vuela a un casillero al final. Hay que agregar 3.
2. Meterse en la fila: `fila.insert(i, "Iván")` con un control de posición; los casilleros de la derecha se corren y su índice sube 1. Hay que probar al principio y en medio.
3. Sacar a alguien de la fila: `atendido = fila.pop()` frente a `fila.pop(0)`; el casillero se va y su valor vuela a la caja `atendido`.
4. Quitar por lo que es: `compras.remove("pan")` quita solo el primero de dos; `remove("queso")` da `ValueError` y con `if "queso" in compras:` no.
5. ¿Hay que guardarlo?: predecir qué imprime `notas = notas.append(15)`; la lista pierde su nombre y `notas` queda con `None`.
6. Llenar la lista tú mismo: `while True` con `input()`, `break` con «fin» y `notas.append(int(dato))` (`BucleInput`); cada nota vuela a un casillero.
7. Reto, la fila del cine: qué tres líneas dejan `["Eva", "Luis", "Sofía", "Iván"]`; las trampas: `pop()` en vez de `pop(0)`, el orden de `insert` y `pop(0)`, y `fila = fila.append(...)` (`None` y `AttributeError`).
8. Resumen.

Portada y botón «Siguiente» en la lección anterior. Probado con Playwright a 1280 y 390 px (respuestas equivocadas y movimiento reducido incluidos): sin errores de JavaScript ni desborde horizontal.

### 2026-10-27 · Listas 1/8: Muchos valores en una variable

**`assets/js/lista.js`** (`Lista.crear`) y sus estilos (`.lista` en `base.css`): la lista como fila de casilleros con el índice encima (y el negativo debajo, opcional), corchetes en los bordes de la fila (nunca quedan solos en otra fila) y etiquetas con el nombre. Los textos se ven con comillas y en verde. Anima `cambiar`, `agregar`, `insertar`, `quitar` y `reordenar` (los casilleros que se quedan se deslizan a su lugar nuevo); una lista de listas se ve como cuadrícula. `Lista.python` da lo que imprime `print`.

**Lección** `lecciones/listas/` (`data-leccion="listas"`), 8 pasos:
1. Cinco notas, cinco variables: cinco cajas `nota1` … `nota5`; con «Juntar en una lista», el código pasa a `notas = [14, 9, 17, 11, 6]` y cada nota vuela de su caja a su casillero.
2. Cada casillero tiene su número: un control mueve el índice de `print(notas[i])`; hay que encontrar la primera y la última.
3. Lo mismo que en un texto: sin los números a la vista, predecir `len(notas)`, `notas[-1]` y `notas[5]` (IndexError).
4. Un nombre entero en cada casillero: `palabra[1]` en la cinta de `"Ana"` frente a `alumnos[1]` y `len(alumnos)` en la lista (la trampa: 12 letras).
5. Cambiar un casillero: `notas[1] = 12` (el 9 sale y entra el 12) frente a `palabra[0] = "M"` (TypeError). Hay que probar los dos.
6. Una por una: `for nota in notas` con la caja `nota` y `17 in notas`, línea a línea.
7. Reto: corregir la nota de Sofía con dos listas en el mismo orden (`notas[2] = 18`); las trampas: `notas[3]` (contar desde 1), `notas[17]` (la nota en vez del índice) y `notas = 18` (se pierde la lista).
8. Resumen.

Portada: Listas pasa a `tarjeta-tema` con su primera lección, y una tarjeta «Próximamente» para Errores. Botón «Siguiente: Listas» en el Proyecto: el ahorcado. Probado con Playwright a 1280 y 390 px: sin errores de JavaScript.

### 2026-10-27 · Plan de Listas

Plan del tema en CLAUDE.md, 8 lecciones en `lecciones/listas/`: Muchos valores en una variable, Agregar y quitar, Recorrer y acumular, Ordenar y buscar, De texto a lista y de vuelta, Dos nombres, una lista, Listas dentro de listas y Proyecto: tres en raya (michi). La visualización central será una fila de casilleros (`Lista.crear`, por hacer). Listas va antes que Errores (antes era al revés).

### 2026-10-27 · Recursión: la vuelta, mejor explicada

Las cuatro ideas que quedaban para explicar la vuelta de la recursión:

- **Colores de ida y de vuelta.** `Traza` acepta `fase: "ida"` / `"vuelta"` en un paso: la flecha de salto sale naranja al llamar y azul al volver, y si vuelve a la misma línea (la llamada recursiva de `factorial` vuelve a la línea 5 de la de abajo) da una vuelta pequeña en vez de no dibujarse (`Codigo.salto(pre, desde, hasta, tipo)`). En una consola con `consola--fases`, lo que se imprime a la ida lleva una raya punteada naranja y lo de la vuelta una continua azul, con la leyenda `leyenda-fases`. Todas las trazas de Recursión marcan sus fases; la consola de colores está en Recursión 1/4 (`cuenta_regresiva` y `abrir`).
- **¿Termina en el caso base?** y **deshacer la pila en Recursión 1/4**: paso nuevo «Ahora la vuelta la haces tú» (la lección pasa de 6 a 7 pasos; la clave `recursion` no cambia). La pila de `abrir(3)` empieza llena justo después de «¡Un caramelo!»: primero hay que responder si el programa termina ahí (no: las de abajo siguen esperando); luego se toca la tarjeta de arriba y se elige qué imprime al seguir («Cierro la caja 1», con pistas para «Abro…», otra caja y «Nada»). Cada «Cierro» cierra su caja de regalo y sale en azul en la consola; al final se toca el programa. La pila no se mueve en todo el recorrido (pregunta, opciones y explicación reservan su alto).
- **La cuenta que crece y se encoge** (Recursión 2/4, `factorial`): encima de la pila, `factorial(4)` → `4 * factorial(3)` → `4 * (3 * (2 * factorial(1)))` a la ida (borde naranja punteado) y `4 * (3 * (2 * 1))` → `4 * (3 * 2)` → `4 * 6` → `24` a la vuelta (borde azul), con la parte que cambia resaltada.
- **Tabla de seguimiento** (Recursión 2/4, `suma_digitos`): llamada | espera | devuelve. Las filas se llenan hacia abajo a la ida (`2 + ▢`, `caso base`) y la columna «devuelve», hacia arriba a la vuelta; el valor vuela de «devuelve» al ▢ de la fila de arriba. Una nota dice que así se traza en papel.
- **Deshacer la pila en el Árbol de llamadas**: paso nuevo «Ahora la vuelta la haces tú» (la lección pasa de 7 a 8 pasos; la clave `recursion-arbol` no cambia). Python baja solo por el árbol de `fibonacci(4)` y las hojas vuelven solas; cuando una llamada tiene sus dos partes, se detiene: hay que tocarla (anillo que late; tocar una punteada da una pista) y elegir qué devuelve (pistas para la primera parte, la segunda, su n, +1 y el producto).

Probado con Playwright a 1280 y 390 px (respuestas y toques equivocados incluidos): la pila y el árbol no se mueven durante la vuelta, el botón «Ejecutar línea» tampoco en las trazas con cuenta y tabla, y sin errores de JavaScript en ninguna lección.

### 2026-10-27 · Recursión 2/4: el alumno deshace la pila

**Paso nuevo** «Ahora la vuelta la haces tú» en `lecciones/recursion/valores/` (después de «Cada llamada devuelve su parte»; la lección pasa de 7 a 8 pasos, la clave `recursion-valores` no cambia):
- La pila empieza llena: programa, `factorial(4)`, `(3)` y `(2)` pausadas en la línea 5 con su `return n * ▢`, y `factorial(1)` arriba. Solo se puede tocar la de arriba (anillo que late, «👆 Tócala: es la única que puede volver»); tocar otra da una pista: está pausada y espera a la de encima.
- Al tocarla, se elige qué devuelve entre cuatro números (`¿Qué devuelve factorial(3)?` con `return 3 * 2`). Cada respuesta equivocada tiene su pista: lo que recibió (2), la suma (5), el total de todo (24) o su n. Las pistas van en la explicación, que en el móvil queda justo encima de las opciones.
- Al acertar, la tarjeta muestra «↩ devuelve 6», se va y el valor vuela al ▢ de la de abajo, que retoma («▶ sigue en la línea 5») y pasa a ser la de arriba. Al final se toca el programa, que imprime 24.
- `Pila.crear(el, { alTocar })` y `tocable` en el estado (tarjeta de arriba como botón, con Enter o espacio; `p.tope()` para darle el foco). El código, el rótulo, la explicación y las opciones reservan su lugar: la tarjeta de arriba no se mueve en todo el recorrido.

Probado con Playwright a 1280 y 390 px (toques y respuestas equivocadas, teclado, «Llenar la pila otra vez»): sin errores de JavaScript.

### 2026-10-27 · Recursión: el código y los botones ya no saltan

**Problema**: en las trazas de Recursión, al tocar «Ejecutar línea» el código y los botones de debajo se movían de un paso a otro (hasta 165 px), así que el botón se escapaba del dedo o del ratón. Tres causas:
- las fichas de las llamadas pausadas (`n=3`) añaden filas debajo de la línea de la llamada, y el bloque de código crecía y se encogía;
- el rótulo «Ahora corre» se partía en dos o tres líneas cuando la llamada tenía varias variables (Torres de Hanói) y empujaba el código;
- la explicación de cada paso tiene un largo distinto (en el móvil, de 1 a 5 líneas).

**Arreglo**:
- `Codigo.reservarAlto(el, estados, pintar)`: mide una copia invisible de `el` en cada estado y le fija el mayor alto como `min-height`; vuelve a medir cuando aparece o cambia de ancho (`ResizeObserver`).
- `Traza` reserva el alto de la explicación más larga, y con la opción nueva `pila` (la `Pila.crear` que pinta `paso.estado`) llama a `pila.reservar(estados)`: el código guarda el alto con todas las fichas y el rótulo, el de su llamada más larga. Las 6 trazas de Recursión pasan `pila`.
- CSS: la explicación queda centrada en su espacio (`align-content: center`); el rótulo se pega al código y su cuerpo va al lado de «Ahora corre:» si hay lugar (en Hanói ocupa dos líneas en vez de tres).

La reserva de la explicación vale para todas las lecciones con `Traza`. Probado con Playwright a 1280 y 390 px: en las 6 trazas de Recursión el botón «Ejecutar línea» se mueve 0–1 px durante toda la ejecución (antes, 55–165 px), y sin errores de JavaScript en ninguna lección.

### 2026-10-23 · Arreglo de los vuelos de valores (Variables locales y el resto)

**Problema** (visto en Funciones 5/7 · Variables locales): al llamar a `total(5, 3)`, el 5 y el 3 volaban a lugares distintos de sus cajas y luego saltaban a ellas. Dos causas:
- las cajas se creaban una a una y el texto «Recién abierta: aún no hay cajas.» seguía ocupando lugar al lanzar el vuelo, así que cada valor apuntaba adonde estaba su caja antes de que llegaran las demás (el 5 aterrizaba 214 px a la izquierda);
- en general, `Codigo.volar` medía el destino solo al salir: si algo se movía durante el vuelo (se ocultaba el chip True/False de encima, la línea de consola entraba subiendo 8 px, se quitaba una tarjeta de la pila), el valor aterrizaba en el lugar viejo y luego saltaba. Pasaba también en Recorrer un texto, Salir antes, Decidir en cada vuelta, Funciones 1/7, Recursión que devuelve valores y Torres de Hanói.

**Arreglo**:
- `Codigo.volar` vuelve a medir el destino en cada cuadro: el valor lo sigue y aterriza donde está. La copia toma el tamaño exacto del destino (antes una `caja__valor` pequeña volaba con el `min-width` de la grande) y, si el destino entra con una animación, se mide ya en su lugar final.
- `Caja.poner(caja, valor, origen)` acepta un origen (elemento o rectángulo) y `Codigo.piezaEnLinea(linea, textos)` da la pieza de una línea con ese texto. Los parámetros ahora salen de su argumento en la llamada, no de la línea del `def`: Variables locales (`desde` en el estado del paso), Funciones 1/7 (`doble(4)`, `saludar("Ana")`), Varios parámetros (de la ficha de cada argumento; el valor por defecto sigue saliendo del `def`) y Funciones que deciden (`aprobado(15)`, `doble(5)`).
- Variables locales: primero se crean todas las cajas de un paso y después se ponen los valores; la caja que nace ya no se escala (solo su nombre da un salto), para que el valor no vuele a una caja que está cambiando de tamaño; la copia que vuela a una caja verde va en verde; flecha de vuelta (`flecha: true`) al volver de la función.
- Variables locales, pasos «Desde fuera no se ven» y «Sacar un valor con return»: la consola se vacía al empezar cada ejecución y al cambiar de versión (antes quedaba el `NameError` de `print(suma)` encima del 15 de `print(pagar)`).

Probado con Playwright en todas las lecciones a 1280 y 390 px con un detector que compara dónde aterriza cada copia con su destino: sin errores de JavaScript.

### 2026-10-22 · Texto a fondo 5/5: Proyecto: el ahorcado

**Lección** `lecciones/texto/proyecto/` (`data-leccion="texto-proyecto"`), 7 pasos:
1. Jugar una partida (sin código): la consola pide letras (`BucleInput`); el tablero muestra 6 corazones que se apagan, la palabra con las letras ya descubiertas y la cinta de `dichas`, adonde vuela cada letra nueva (verde si está en la palabra, naranja si no). Solo acepta una letra.
2. Parte 1 · La palabra oculta: qué código arma `p a p a _ a` con `dichas = "ap"` (trampas: `oculta = ""` dentro del `for`, `letra in secreta` y `dichas in letra`), probado con `dichas` = `""`, `"a"` y `"ap"`. Al acertar, el `for` se anima letra a letra sobre las cintas de `secreta` y `dichas`.
3. Parte 2 · Leer una letra: `input().strip().lower()` frente a sin nada, solo `.lower()` y `.strip().upper()`, con «a», «␣A» y «P␣».
4. Parte 3 · ¿Está o no está?: `nueva in secreta` frente a `find(nueva) > 0` (falla con la «p», que está en la casilla 0), `count(nueva) == 1` y `nueva == secreta`, con a, p, y, x y las vidas que van quedando.
5. Parte 4 · ¿Ganaste?: `"_" not in oculta` frente a `"_" in oculta` (gana al empezar), `oculta == secreta` (los espacios) y `len(dichas) == len(secreta)` (las letras repetidas).
6. Reto: el programa completo (31 líneas, con `elegir_palabra()` y `random.randint(1, 3)` para elegir entre papaya, cereza y mango, sin listas), con las líneas de cada vuelta resaltadas y tres misiones: recibir un «¡Bien!», perder una vida y ganar una partida. En el móvil, el tablero y las misiones van antes que el programa.
7. Resumen con lo que se usó y el programa completo.

Portada y botón «Siguiente» en Buscar en un texto. Probado con Playwright en 1280 y 390 px (ganando y perdiendo partidas), reanudando en cada paso y con movimiento reducido: sin errores.

### 2026-10-22 · Texto a fondo 4/5: Buscar en un texto

**Lección** `lecciones/texto/buscar/` (`data-leccion="texto-buscar"`), 8 pasos:
1. `.count()` sobre «banana»: cada aparición se ilumina por turnos (verde y azul, alternados) y el contador sube con ella. Hay que contar algo que aparezca varias veces y algo que no esté. Con «ana» explica que no se solapan (cuenta 1) y con «A», que las mayúsculas cuentan.
2. `.find()` sobre «ana@web.pe»: la casilla azul revisa de izquierda a derecha hasta encontrar el pedazo (sube en verde) o llega al final y todo se apaga con `-1`. Hay que buscar algo que esté y algo que no.
3. Antes y después de la @: predecir qué guarda `usuario`, y línea a línea `arroba`, `usuario = correo[:arroba]` y `dominio = correo[arroba + 1:]` caen en sus cajas mientras la cinta marca cada parte. Con «Probar un correo sin @», `.find()` da `-1` y `correo[:-1]` corta la última letra sin error: hay que revisar antes con `in`.
4. `.startswith()` / `.endswith()` sobre «playa.jpg»: se comparan solo las casillas del principio o del final (verde si coinciden, naranja si no) y sale un chip `True`/`False`. Con «ya» (está, pero en el medio) remite a `in`; con «.JPG», a las mayúsculas.
5. `.isdigit()` antes de `int()`: una consola pide la edad; dígitos en verde y lo demás en naranja. Explica el espacio, el signo «-», el punto y el `ValueError` que daría `int()` sin el `if`.
6. Volver a preguntar: `while True` con `input().strip()`, `.isdigit()` y `break` (con `BucleInput`). Hay que ver al menos un rechazo antes del número.
7. Reto: qué condición acepta solo celulares de 9 dígitos que empiezan con 9. Cuatro pruebas con el chip de cada parte del `and`; las trampas: sin `len`, sin `.isdigit()` y `find("9") != -1` en vez de `.startswith("9")`.
8. Resumen.

Portada y botón «Siguiente» en Métodos que transforman. Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido: sin errores.

### 2026-10-21 · Texto a fondo 3/5: Métodos que transforman

**Lección** `lecciones/texto/metodos/` (`data-leccion="texto-metodos"`), 7 pasos:
1. Máquinas de texto: `.upper()`, `.lower()` y `.title()` sobre un texto que el alumno puede cambiar; la cinta de antes, la máquina y la de después, con las letras que cambian en azul y en cascada.
2. `.strip()` con `input()`: nombres con espacios en los bordes (en naranja, los que se van) y con un espacio en el medio, que se queda. `print(f"[{limpio}]")` deja ver los bordes.
3. `.replace(viejo, nuevo)` con dos campos: algo que aparece varias veces (la «e», y la «é» no cuenta) y algo que no está (sale igual, sin error).
4. El texto no cambia: predecir qué imprime `nombre.upper()` sin guardar; línea a línea, «"ANA"» cae en una caja «sin nombre» y sale volando, y se imprime «ana». Con «Guardar el texto nuevo» la línea pasa a `nombre = nombre.upper()`.
5. En cadena: `texto.strip().lower()` con una respuesta que el alumno escribe; tres cintas muestran cada paso.
6. Reto: el orden importa. Qué cadena convierte `"  hola mundo  "` en `"HOLA_MUNDO"` (las trampas: `replace` antes de `strip`, cambiar el espacio por nada y terminar en `.lower()`); la cinta de lo que sale se compara con la de lo que queremos.
7. Resumen.

La cinta pasa a otra fila si un texto largo no cabe ni con casillas pequeñas (mínimo 1.7rem). Portada y botón «Siguiente» en Rebanadas. Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido; también las lecciones 1/5 y 2/5 con el cambio de la cinta. Sin errores.

### 2026-10-21 · Texto a fondo 2/5: Rebanadas

**Lección** `lecciones/texto/rebanadas/` (`data-leccion="texto-rebanadas"`), 7 pasos:
1. Corta un pedazo: unas tijeras (dos cortes, inicio y fin) se arrastran por los cortes de «girasol», o se tocan y se mueven con las flechas; tocar la cinta lleva el corte más cercano. Hay que sacar «sol» y «gira».
2. El final no entra: predecir `palabra[2:6]` («raso», mide 6 - 2), `palabra[3:3]` (texto vacío) y `palabra[5:50]` («ol», sin error, a diferencia de un índice).
3. Quitar el inicio o el fin: el corte queda fijo en el borde, en gris, y el código pasa a `palabra[:4]` o `palabra[4:]`.
4. Las últimas letras: qué rebanada da la extensión de «foto.png», «tarea.pdf» y «cancion.mp3» (`[5:]`, `[-4:]` o `[-3:]`); la cinta muestra el número negativo de cada corte.
5. Partir `"21/10/2026"`: el alumno corta el mes y luego el año, que caen en sus cajas, y se imprime la frase.
6. Reto: qué imprime `palabra[3:] + palabra[:3]` con «programa» (las trampas: contar desde 1 y que el fin entre).
7. Resumen.

Las tijeras son de la lección (`crearTijeras`), sobre la cinta en modo cortes. `cinta.js` gana `marcarCortes` y el número negativo de cada corte (con `cortes` y `negativos`). Portada y botón «Siguiente» en Texto a fondo 1/5. Probado con Playwright en 1280 y 390 px (con teclado, arrastrando y tocando), reanudando en cada paso y con movimiento reducido: sin errores.

### 2026-10-21 · Texto a fondo 1/5: Cada letra en su lugar

- **Plan**: CLAUDE.md recoge el tema Texto a fondo (5 lecciones: índices, rebanadas, métodos que transforman, buscar en un texto y el ahorcado) y deja Errores como lo siguiente por planear.
- **Cinta compartida** `assets/js/cinta.js` (`Cinta.crear`) y sus estilos en `base.css`: un texto en casillas con el índice encima y, si se pide, el negativo debajo (en morado) o los números en los cortes entre letras (para las rebanadas). `marcar(i)` resalta una casilla (o pone una casilla vacía con el número en rojo si se sale del texto), `rango(a, b)` sube las casillas de una rebanada, `clases(fn)` colorea cada casilla y `letra(i)` sirve de origen para `Codigo.volar`.
- **Lección** `lecciones/texto/` (`data-leccion="texto"`), 7 pasos: un control mueve el índice por «mango» y la letra vuela a la consola (hay que encontrar la primera y la última) → predecir qué pasa con `palabra[5]` (casilla vacía en rojo e `IndexError`) y luego `palabra[len(palabra) - 1]` resuelto por partes → índices negativos, con otra palabra a elegir → predecir tres índices de «Cusco» con los números ocultos (el último, `ciudad[len(ciudad)]`, da error) → `for i in range(len(palabra))` línea a línea, con la casilla que sigue a `i` → reto: el índice de la pareja en `es_palindromo` (`-1 - i`; las trampas `-i`, `len(palabra) - i` e `i - 1`), con tres pruebas y las parejas de «radar» que se iluminan → resumen.
- **Portada**: tarjeta de tema Texto a fondo (🔤) con su primera lección; Torres de Hanói enlaza a ella.
- Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido: sin errores.

### 2026-10-21 · Recursión 4/4: Proyecto: Torres de Hanói

**Lección** `lecciones/recursion/proyecto/` (`data-leccion="recursion-proyecto"`), 8 pasos:
1. El juego a mano con 3 discos: tocar una torre y luego otra, o arrastrar el disco. Un movimiento que rompe las reglas sacude el disco y explica por qué. Se desbloquea al llevar la torre a C (con el mínimo, 7, o con más).
2. Parte 1 · El disco grande: ¿dónde tienen que estar el 1 y el 2 antes de mover el 3? (En B, la auxiliar). Al acertar, la solución se mueve sola en tres fases.
3. Parte 2 · Tres pasos grandes con 4 discos: tres botones (los 3 de arriba a B, el 4 a C, los 3 a C) que el alumno ordena; cada uno mueve sus discos y resalta su línea en la receta.
4. Parte 3 · La función `hanoi`: elegir las torres de las dos llamadas recursivas (selects debajo del código; lo elegido se ve en su espacio en blanco). Al comprobar, cada `print` mueve un disco; si una llamada está mal, se para en el primer movimiento imposible (en rojo en la salida) con una pista.
5. El programa completo con la pila (control de 1 a 4 discos): cada `print` mueve un disco, las tarjetas dicen en qué línea esperan (5 o 7) y qué les falta.
6. ¿Cuántos movimientos? Tabla 1, 3, 7, 15 y el alumno escribe el de 5 discos (31). Al acertar, la leyenda de los 64 discos.
7. Reto: 4 discos a mano en 15 movimientos, con 💡 Pista (el siguiente movimiento de una solución mínima desde donde esté) y aviso cuando ya no alcanza para 15.
8. Resumen.

Las torres las dibuja la propia lección (`crearTorres`): los discos son elementos con posición en %, y cada movimiento sube, cruza y baja (Web Animations). Mientras un disco vuela no recibe toques, para que un toque rápido sobre otra torre vaya a esa torre; si se vuelve a mover antes de aterrizar, el vuelo nuevo sale de donde iba.

Portada y botón «Siguiente» en Árbol de llamadas. Probado con Playwright en 1280 y 390 px (tocando, arrastrando y con toques rápidos), reanudando en cada paso y con movimiento reducido: sin errores. En móvil, las líneas largas de `hanoi` (5 y 7) son más anchas que la pantalla y se desplazan.

### 2026-10-21 · Recursión 3/4: Árbol de llamadas

**Lección** `lecciones/recursion/arbol/` (`data-leccion="recursion-arbol"`), 7 pasos:
1. La serie: cada número suma los dos anteriores; los dos de antes vuelan a la casilla nueva y el último (13) lo predice el alumno.
2. `fibonacci(n)` con la pila (control de 1 a 4): la tarjeta espera **dos veces en la misma línea**, primero con `return ▢ + fibonacci(1)` y luego con `return 1 + ▢`; cada valor que vuelve cae en su espacio en blanco.
3. El árbol de llamadas que crece (control de 1 a 5): un círculo por llamada, los que esperan punteados (son la pila: el camino desde la raíz), la píldora con lo que devolvió y un contador de llamadas. El árbol es un SVG que dibuja la propia lección (`crearArbol`).
4. Lo mismo, otra vez: en el árbol de `fibonacci(5)` el alumno toca las 3 copias de `fibonacci(2)`; se resaltan con todo lo que cuelga de ellas. Luego puede resaltar las copias de cualquier otra llamada.
5. ¿Cuántas llamadas? Predicción para `fibonacci(20)` (21 891) y un control de 1 a 30: valor, llamadas en total y cuánto tardarías haciendo una por segundo (con 30, unos 31 días).
6. Reto: qué imprime `ramas(3)`, que imprime al empezar y se llama dos veces (3 2 1 0 1). Las trampas: por pisos (3 2 1 1 0), a la vuelta (1 0 2 1 3) y olvidar la segunda rama. Al acertar, el árbol se dibuja con el orden en que imprime cada llamada.
7. Resumen.

`pila.js`: si `falta` tiene un `▢`, el valor que llega con `recibe` cae ahí (antes, siempre en la última aparición del valor, que en `return 1 + fibonacci(1)` era el 1 de `fibonacci(1)`). Las lecciones que ya lo usaban se ven igual.

Portada y botón «Siguiente» en Recursión 2/4. Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido; también Recursión 2/4 y Funciones que usan funciones (usan la misma pila). Sin errores. Queda lo ya sabido: en móvil la línea 5 de `fibonacci` es más ancha que la pantalla y la flecha de salto pasa por encima de su final.

### 2026-10-21 · La vuelta en la pila y Recursión 2/4 (PRs #55–#58)

La pregunta de partida: al volver de una llamada recursiva, ¿cómo ve el alumno que sigue **en la misma función**, en la llamada que estaba esperando? Tres mejoras, cada una en su PR, y la lección nueva:

| PR | Cambio | Dónde |
|---|---|---|
| #55 | Tarjeta que espera: «‖ pausada en la línea 6» y «le falta: `print("Cierro la caja 3")`» (o «no le falta nada»); la que retoma, «▶ sigue en la línea 6», y se ilumina. Campos `linea`, `falta`, `sigue`. | `pila.js`, `base.css`, Recursión 1/4 |
| #56 | Fichas en el código: debajo de la línea donde esperan, una ficha por llamada (`‖ n=3 n=2 n=1`); al volver se va la de la que retoma. `Codigo.pausas`, `Pila.crear(el, { codigo })`. La flecha de salto se dibuja después de pintar el paso, mide solo el texto de la línea y rodea las líneas de en medio con esquinas (antes las cortaba en curva). | `codigo.js`, `pila.js`, `traza.js`, `base.css` |
| #57 | Rótulo «Ahora corre: `abrir(2)` n 2» encima del código; entra desde arriba al llamar y desde abajo al volver. `rotulo: true`. | `pila.js`, `base.css` |
| #58 | **Recursión 2/4: Recursión que devuelve valores** (`lecciones/recursion/valores/`, `data-leccion="recursion-valores"`). Campo `recibe`: el valor devuelto sale volando del «↩ devuelve 6» de la tarjeta que se va y cae en la cuenta de la de abajo (`return 4 * 6`). `Codigo.volar` (vuelo desde cualquier elemento). | lección nueva, `pila.js`, `codigo.js`, portada, Recursión 1/4 |

La lección, en 7 pasos: la fila del cine (preguntas hacia adelante, respuestas hacia atrás sumando 1) → `factorial(n)` con la pila y un control de 1 a 5 → for contra recursión (predecir cuál multiplica primero; dos cintas que avanzan a la vez) → completar `potencia(b, e)` con dos espacios en blanco y tres pruebas → `suma_digitos(472)` con `%` y `//`, predicción antes de ejecutar → reto: cuál de cuatro `factorial` calcula bien (sin `return` da `None` y luego `TypeError`; con `factorial(n)`, `RecursionError`; con caso base 0, siempre 0) → resumen. Recursión 1/4 enlaza a ella.

Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido; también Funciones que usan funciones (usa la misma pila) y la flecha en Funciones 1/7. Sin errores.

### 2026-10-21 · Recursión 1/4: una función que se llama a sí misma

- **Plan**: CLAUDE.md recoge el tema Recursión (4 lecciones, después de Funciones) y lo que conviene ver antes de Listas (Texto a fondo, Errores). La recursión sale de «fuera de alcance».
- **Pila compartida**: la pila de llamadas de Funciones que usan funciones pasó a `assets/js/pila.js` (`Pila.crear`, `Pila.programa`, `Pila.llamada`) y sus estilos a `base.css`. Novedades: `termina: true` para una llamada que acaba sin devolver nada («↩ termina») y, cuando la tarjeta de encima es la misma función, «esperando a la de arriba». Funciones que usan funciones se ve igual que antes.
- **Lección** `lecciones/recursion/` (`data-leccion="recursion"`), 6 pasos: cajas dentro de cajas (instrucciones que se usan a sí mismas) → `cuenta_regresiva(n)` con la pila y un control de 1 a 5 → sin caso base: la pila crece hasta 999 llamadas e imprime de 3 a -995 antes del `RecursionError` (comprobado con Python 3.13) → `abrir(n)` con «Abro» a la ida y «Cierro» a la vuelta, predicción antes de ejecutar y las cajas que se abren y se cierran → reto: qué versión de `subir(n)` imprime 0 1 2 3 → resumen.
- **Portada**: tarjeta de tema Recursión (🎁) con su primera lección; «Empezar · 1 lección» en singular. El proyecto de Funciones enlaza a Recursión.
- Probado con Playwright en 1280 y 390 px, reanudando en cada paso y con movimiento reducido: sin errores.

### 2026-10-20 · Reanudar el proyecto de Funciones en la Parte 3

Al volver a «Proyecto: piedra, papel o tijera» con el avance guardado en el paso `paso-gana` (Parte 3), la página lanzaba `TypeError: Cannot read properties of undefined (reading 'listoParaComprobar')` y el alumno quedaba atascado: «Comprobar» no se habilitaba nunca, ni siquiera al elegir las tres reglas.

Causa: `entrarGana()` usaba la variable de fuera `var leccion = Pasos.iniciar({…})`, pero al reanudar `Pasos.iniciar` llama al `alEntrar` del paso guardado antes de devolver, así que `leccion` aún era `undefined` (y, como el error cortaba `Pasos.iniciar`, se quedaba así). Ahora `entrarGana(paso, leccion)` usa el argumento que recibe, como el resto de callbacks. El `change` de los `<select data-regla>` sigue usando la variable de fuera: corre después, cuando ya tiene valor.

Se revisaron las demás lecciones: todos los `alEntrar` que llaman a `leccion.desbloquear()` o `leccion.listoParaComprobar()` usan ya el argumento. Un barrido con Playwright que abre las 25 lecciones reanudadas en cada uno de sus pasos (172 en total) no da ningún error.

**Regla para lecciones nuevas:** dentro de una función usada como `alEntrar`, usar siempre el `leccion` que llega como argumento, nunca el que devuelve `Pasos.iniciar`.

### 2026-10-20 · Español neutro en todas las lecciones

Revisión del texto visible (portada, 25 lecciones y `assets/js/`) para quitar rasgos del español de España:
- vosotros y tiempos: «sois» → «son», «Has dicho» → «Dijiste» (también en el código Python de Salir antes), «Lo hemos detenido» → «Lo detuvimos», «Lo que has usado» → «Lo que usaste»…;
- vocabulario: «ordenador» → «computadora», «el PC» → «la PC» (se mantiene «PC» porque va con `pc` y `jugada_pc` en el código), «Pulsa» → «Toca» (como ya decía la portada), «a por» → «por», «cuenta atrás» → «cuenta regresiva», «sitio» → «lugar», «Vale, sin postre» → «Bueno, sin postre», «Gafas» → «Lentes», «Prueba a…» → «Intenta…», «trozo» → «parte» (también la variable `trozo` del ejemplo de `in`);
- «patata» → «papaya» en el reto de Recorrer un texto: también tiene 6 letras y 3 «a» y termina en «a», así que las pistas («Sale 6», «Sale 1», «Sale 0») siguen valiendo;
- «hueco»: en los ejercicios → «espacio en blanco» (en Dibujar patrones, «Elige qué va en cada ?», porque allí «espacios» son los que se imprimen); en f-strings se habla de «las llaves»; «cuadrado hueco» → «cuadrado vacío». Los nombres internos (`.hueco`, `p5-hueco`…) no se cambiaron.

CLAUDE.md recoge la regla de español neutro en Pedagogía.

### 2026-10-19 · Más animación en las lecciones (PRs #44–#50)

Tras revisar las 25 lecciones buscando dónde faltaba «juice»:

| PR | Cambio | Dónde |
|---|---|---|
| #44 | **Flecha de salto**: curva amarilla a la derecha del código cuando la ejecución vuelve arriba (otra vuelta, una llamada). `Codigo.salto`; `Traza` la dibuja sola y cada paso puede forzarla o evitarla con `flecha: true / false`. | `codigo.js`, `traza.js`, `base.css` |
| #45 | **Funciones 1/7**: la receta se ilumina por instrucciones con un sello por llamada (paso 1), y un mapa «programa principal / dentro de saludar()» con la marca «🔖 volverá aquí» (paso 2). | `lecciones/funciones/` |
| #46 | **Valores que viajan**: el valor sale de la línea que se ejecuta y llega en arco a su caja; lo que imprime `print` se desliza a la consola. `Codigo.volarDesdeLinea`, usado por `Caja.poner` y `Traza`. | `codigo.js`, `caja.js`, `traza.js`, `base.css` |
| #47 | **Opciones de código**: colores de sintaxis para fondo claro; las líneas iguales en todas las opciones van en gris y las que cambian llevan una raya. Se marca igual en todas para no delatar la correcta. | nuevo `opciones-codigo.js`, 12 lecciones |
| #48 | **Confeti** al acertar un «Comprobar», al cumplir el reto final de un proyecto y en el resumen. `Pasos.confeti(el)`. | `pasos.js`, `base.css` |
| #49 | **Corriente** en los circuitos de `and`/`or`: puntos que recorren los cables encendidos y los interruptores cerrados. | `lecciones/condicionales/logicos/` |
| #50 | CLAUDE.md documenta estas utilidades. | `CLAUDE.md` |

Todas respetan `prefers-reduced-motion`.

Una decisión que conviene recordar: en las opciones de código se probó primero resaltar «lo que solo tiene esa opción», pero la correcta casi siempre quedaba sin marcas y delataba la respuesta. Por eso se marca con la misma regla en todas.
