/* medir-sliders.js — comprueba que ningún slider cambie de tamaño ni de lugar al moverlo.
   No es parte del sitio: es una herramienta para quien lo edita.

   Si la barra comparte fila con su etiqueta («Final: 11.5»), al cambiar el ancho del número
   la barra se encoge o se corre bajo el dedo y parece que salta. También salta si lo que está
   encima cambia de alto.

   Uso (desde cualquier carpeta):
     node herramientas/medir-sliders.js                     todas las páginas con sliders
     node herramientas/medir-sliders.js problemas/final     solo las rutas que contienen ese texto
     node herramientas/medir-sliders.js problemas 1366x657  solo en ese tamaño

   Pone cada slider en todos sus valores (repartidos, si son más de 400) y mide la barra.
   Avisa de cada uno que se mueve o cambia de ancho 1 px o más; termina con error si hay alguno.
*/
const path = require("path");
const fs = require("fs");
const os = require("os");
const { chromium } = require("playwright");

const RAIZ = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const tam = args.filter((a) => /^\d+x\d+$/.test(a)).map((a) => a.split("x").map(Number));
const TAMANOS = tam.length ? tam : [[1366, 657], [390, 844]];
const filtro = args.find((a) => !/^\d+x\d+$/.test(a)) || "";

function paginas(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const r = path.join(dir, e.name);
    if (e.isDirectory()) return paginas(r);
    return e.name === "index.html" && /type="range"/.test(fs.readFileSync(r, "utf8")) ? [r] : [];
  });
}

/* En la página: mueve los sliders visibles por todos sus valores y mide */
function medir() {
  const salida = [];
  for (const s of document.querySelectorAll('input[type="range"]')) {
    if (!s.offsetParent || s.disabled) continue;
    const min = +s.min || 0, max = s.max === "" ? 100 : +s.max, paso = +s.step || 1, inicial = s.value;
    const n = Math.round((max - min) / paso), salto = Math.max(1, Math.ceil(n / 400));
    const m = { x: [], ancho: [], y: [] };
    const valores = [];
    for (let i = 0; i <= n; i += salto) valores.push(min + i * paso);
    valores.push(max);
    for (const v of valores) {
      s.value = v;
      s.dispatchEvent(new Event("input", { bubbles: true }));
      const r = s.getBoundingClientRect();
      // Un carrusel o la página pueden desplazarse: eso no cuenta
      let dx = window.scrollX, dy = window.scrollY;
      for (let a = s.parentElement; a && a !== document.documentElement; a = a.parentElement) {
        if (a !== document.body) { dx += a.scrollLeft; dy += a.scrollTop; }
      }
      m.x.push(r.left + dx); m.ancho.push(r.width); m.y.push(r.top + dy);
    }
    s.value = inicial;
    s.dispatchEvent(new Event("input", { bubbles: true }));
    const varia = (l) => Math.round((Math.max(...l) - Math.min(...l)) * 10) / 10;
    salida.push({ id: s.id, x: varia(m.x), ancho: varia(m.ancho), y: varia(m.y), menor: Math.round(Math.min(...m.ancho)) });
  }
  return salida;
}

(async () => {
  const b = await chromium.launch();
  const lista = ["lecciones", "en", "problemas"].flatMap((d) => paginas(path.join(RAIZ, d)))
    .filter((f) => path.relative(RAIZ, f).includes(filtro)).sort();
  const avisos = [];
  let medidos = 0;
  async function pagina(f, [w, h]) {
    const nombre = path.relative(RAIZ, path.dirname(f));
    const id = (fs.readFileSync(f, "utf8").match(/data-leccion="([^"]+)"/) || [])[1];
    const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: "reduce", locale: /^en/.test(nombre) ? "en-US" : "es-PE" });
    const p = await ctx.newPage();
    p.on("pageerror", (e) => avisos.push(`✗ ${nombre} ${w}: ERROR ${e.message}`));
    await p.goto("file://" + f);
    const pasos = await p.$$eval(".paso", (ps) => ps.map((x) => !!x.querySelector('input[type="range"]')));
    const vistas = pasos.length ? pasos.map((si, i) => (si ? i : -1)).filter((i) => i >= 0) : [null];
    for (const i of vistas) {
      if (i !== null) {
        await p.evaluate(([id, i, total]) => {
          localStorage.setItem("lpa:progreso", JSON.stringify({ [id]: { paso: i, maximo: total - 1, total } }));
        }, [id, i, pasos.length]);
        await p.reload();
      }
      await p.waitForTimeout(700);
      for (const r of await p.evaluate(medir)) {
        medidos++;
        if (r.x < 1 && r.ancho < 1 && r.y < 1) continue;
        avisos.push(`✗ ${nombre} ${w} #${r.id}: se corre ${r.x} px, cambia ${r.ancho} px de ancho (mínimo ${r.menor}), sube o baja ${r.y} px`);
      }
    }
    await ctx.close();
  }
  // Varias páginas a la vez, dos por núcleo: casi todo es espera
  const cola = lista.flatMap((f) => TAMANOS.map((t) => [f, t]));
  await Promise.all(Array.from({ length: Math.min(12, os.cpus().length * 2) }, async () => {
    for (let t; (t = cola.shift());) await pagina(...t);
  }));
  avisos.sort().forEach((a) => console.log(a));
  await b.close();
  console.log(`${lista.length} páginas, ${medidos} mediciones, ${avisos.length} avisos`);
  process.exit(avisos.length ? 1 : 0);
})();
