// La entrada de Nautila, en un hilo aparte: sigue fluida mientras la app carga en el suyo.
// Una sola línea, la del mar: llega con marejada, se pliega y escribe el nombre. Cuando la app avisa, vuelve a ser línea y
// se curva hasta ser el contorno del planeta, que aparece dentro.
'use strict';

const FONDO = '#03060D', TINTA = '#E8F1F5', AGUA = '124,245,255';
const ENTRA = 1.5, ESPERA = 3.2, SALE = 1, FUNDE = 0.45; // segundos, y en ESPERA da tiempo a leer la frase (entrada.js); con movimiento reducido, solo el fundido
// Cómo llega el globo de la app (lib/globe/globe_view.dart): desde un 14 % más pequeño, y en cuánto. El aviso tarda algo.
const LEJOS = 0.14, LLEGA = 1.6, TARDA = 0.04;
const RESPLANDOR = [[15, 0.012], [12, 0.016], [9.5, 0.02], [7.5, 0.026], [5.8, 0.034], [4.4, 0.045], [3.2, 0.06], [2.2, 0.08]]; // grosor y fuerza

const mez = (a, b, k) => a + (b - a) * k, tramo = (a, b, x) => Math.min(Math.max((x - a) / (b - a), 0), 1);
const suave = (x) => x * x * (3 - 2 * x), sale3 = (x) => 1 - (1 - x) ** 3, vaiven = (x) => (x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2);

// Las letras, de un solo trazo: x a la derecha, y hacia arriba, alto 1. Y el hueco que sigue a cada una.
const A = [[0, 0], [0.128, 0.32], [0.672, 0.32], [0.128, 0.32], [0.4, 1], [0.8, 0]];
const TRAZOS = [
  [[0, 0], [0, 1], [0.72, 0], [0.72, 1]],
  A,
  [[0, 1], [0, 0.34], ...Array.from({ length: 23 }, (_, i) => { const a = Math.PI * (1 + (i + 1) / 24); return [0.34 + 0.34 * Math.cos(a), 0.34 + 0.34 * Math.sin(a)]; }), [0.68, 0.34], [0.68, 1]],
  [[0, 1], [0.33, 1], [0.33, 0], [0.33, 1], [0.66, 1]],
  [[0, 0], [0, 1]],
  [[0, 1], [0, 0], [0.48, 0]],
  A,
];
const HUECOS = [0.24, 0.24, 0.26, 0.3, 0.36, 0.1];
const LINEA = (() => { // cada letra, en puntos [x, y, u]: u es cuánto trazo se lleva
  let x0 = 0, largoT = 0; const L = [];
  TRAZOS.forEach((t, i) => {
    const d = [0]; for (let k = 1; k < t.length; k++) d[k] = d[k - 1] + Math.hypot(t[k][0] - t[k - 1][0], t[k][1] - t[k - 1][1]);
    const largo = d.at(-1), P = [];
    for (let k = 1; k < t.length; k++) {
      const n = Math.max(1, Math.ceil((d[k] - d[k - 1]) * 40));
      for (let j = k === 1 ? 0 : 1; j <= n; j++) { const q = j / n; P.push([x0 + mez(t[k - 1][0], t[k][0], q), mez(t[k - 1][1], t[k][1], q), mez(d[k - 1], d[k], q) / largo]); }
    }
    L.push({ P, largo, desde: largoT }); largoT += largo; x0 += Math.max(...t.map((p) => p[0])) + (HUECOS[i] ?? 0);
  });
  return { L, ancho: x0, largo: largoT };
})();

let g, W = 1, H = 1, d = 1; // el lienzo, y su tamaño en píxeles de la página
let globo = null; // [x, y, radio] del planeta que se va a ver; sin él, uno en el centro
let quieta = false, listo = false, prisa = false, muerta = false, mide = null;
let reloj = 0, salida = -1, antes = 0;

function talla({ w, h, dpr }) {
  W = Math.max(w, 1); H = Math.max(h, 1); d = Math.min(dpr, 2);
  g.canvas.width = Math.round(W * d); g.canvas.height = Math.round(H * d);
}

// El planeta al que va la línea, en este instante de la salida: todavía está creciendo.
function planeta() {
  const [x, y, r] = globo ?? [W / 2, H / 2, 0.36 * Math.min(W, H)], k = tramo(0, LLEGA, salida - TARDA);
  return [x, y, r * (1 - LEJOS * (1 - k) ** 3)];
}

// Un fotograma: t, segundos desde que empieza; s, la salida de 0 a 1, o -1 si aún no.
function pinta(t, s) {
  const ancho = W > H ? Math.min(1200, W * 0.5) : W * 0.78, h = ancho / LINEA.ancho, x0 = (W - ancho) / 2, yM = H / 2;
  const [cx, cy, r] = planeta(), abre = sale3(tramo(0, 0.45, t)), gordo = Math.max(1.3, h * 0.036);
  const recto = s < 0 ? 0 : vaiven(tramo(0, 0.52, s)), curva = s < 0 ? 0 : vaiven(tramo(0.28, 0.86, s));
  g.setTransform(d, 0, 0, d, 0, 0); g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1; g.clearRect(0, 0, W + 1, H + 1);
  g.globalAlpha = 1 - suave(tramo(0.8, 1, s)); g.fillStyle = FONDO; g.fillRect(0, 0, W + 1, H + 1);
  if (s > 0.62) { // el planeta aparece dentro de su propio contorno
    g.globalCompositeOperation = 'destination-out'; g.globalAlpha = suave(tramo(0.66, 0.94, s)); g.beginPath(); g.arc(cx, cy, r, 0, 7); g.fill(); g.globalCompositeOperation = 'source-over';
  }
  const marejada = (1 - tramo(0.35, 1.25, t)) * tramo(0, 0.3, t) * h * 0.16;
  const mece = quieta ? 0 : tramo(1.5, 2.3, t) * (1 - tramo(0, 0.2, s)); // ya escrito, flota
  const pone = (x, y) => { // de donde esté, al contorno del planeta
    if (!curva) return [x, y];
    const a = (x / W - 0.5) * Math.PI * 2 - Math.PI / 2; return [mez(x, cx + r * Math.cos(a), curva), mez(y, cy + r * Math.sin(a), curva)];
  };
  const mar = (x) => yM + marejada * Math.sin(x / h * 1.5 - t * 9) + marejada * 0.4 * Math.sin(x / h * 3.1 - t * 13);
  const dobla = (x) => vaiven(tramo(0, 1, tramo(0.3, 1.5, t) * 1.55 - ((x - x0) / ancho) * 0.55)) * (1 - recto);
  g.beginPath();
  for (const [borde, pega] of [[0, x0], [W, x0 + ancho]]) { // lo que sobra de horizonte: las letras se lo van quedando
    const k = dobla(pega), lejos = mez(mez(W / 2, borde, abre), pega, k), n = 60;
    if (k > 0.995 || (borde ? lejos < pega : lejos > pega)) continue;
    for (let i = 0; i <= n; i++) { const x = mez(lejos, pega, i / n), p = pone(x, mar(x)); i ? g.lineTo(...p) : g.moveTo(...p); }
  }
  for (const l of LINEA.L) {
    let puesto = false;
    for (const [px, py, u] of l.P) {
      const xr = x0 + ((l.desde + u * l.largo) / LINEA.largo) * ancho; if (Math.abs(xr - W / 2) > abre * W / 2) continue;
      const k = dobla(xr), xl = x0 + px * h, yl = yM + h / 2 - py * h + mece * h * 0.022 * Math.sin(xl / h * 1.3 - t * 2.1);
      const p = pone(mez(xr, xl, k), mez(mar(xr), yl, k)); puesto ? g.lineTo(...p) : g.moveTo(...p); puesto = true;
    }
  }
  const brillo = s < 0 ? 1 - 0.75 * tramo(0.9, 1.6, t) : mez(0.25, 1, tramo(0, 0.4, s)), a = 1 - tramo(0.84, 1, s);
  g.lineJoin = g.lineCap = 'round'; g.globalAlpha = 1;
  for (const [n, o] of RESPLANDOR) { g.strokeStyle = `rgba(${AGUA},${o * brillo * a})`; g.lineWidth = gordo * n; g.stroke(); }
  g.globalAlpha = a; g.strokeStyle = TINTA; g.lineWidth = gordo; g.stroke();
}

function paso(ahora) {
  if (muerta) return;
  try {
    if (salida < 0 && reloj > ENTRA && ahora - antes < 12) return siguiente(); // en la espera bastan 60 por segundo, y la app lo agradece
    const dt = antes ? Math.min((ahora - antes) / 1000, 0.1) : 0.016; antes = ahora; // tras un parón se sigue donde estaba, sin saltos
    const cambia = mide; if (mide) { talla(mide); mide = null; }
    reloj += dt * (prisa && reloj < ESPERA ? 1.9 : 1);
    if (salida >= 0) salida += dt;
    else if (listo && (quieta || reloj >= ESPERA)) { salida = 0; postMessage('abre'); } // desde aquí la app hace llegar el globo
    const s = salida < 0 ? -1 : salida / (quieta ? FUNDE : SALE);
    if (s >= 1) { muerta = true; g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, g.canvas.width, g.canvas.height); postMessage('fin'); return; }
    if (!quieta) pinta(reloj, s);
    else if (cambia || s >= 0) {
      pinta(1.6, -1);
      if (s > 0) { g.globalCompositeOperation = 'destination-in'; g.globalAlpha = 1 - s; g.fillRect(0, 0, W + 1, H + 1); } // todo a la vez
    }
    siguiente();
  } catch (e) { falla(e); }
}
const siguiente = () => (self.requestAnimationFrame ? requestAnimationFrame(paso) : setTimeout(() => paso(performance.now()), 16));
function falla(e) { if (!muerta) { muerta = true; postMessage('falla: ' + (e?.message ?? e)); } }

onmessage = ({ data }) => {
  if (data.lienzo) {
    try {
      quieta = data.quieta; g = data.lienzo.getContext('2d'); if (!g) throw Error('sin lienzo 2D');
      talla(data); pinta(quieta ? 1.6 : 0, -1);
      postMessage('empieza'); siguiente();
    } catch (e) { falla(e); }
  } else if (data.listo) {
    listo = true; if (data.globo?.length === 3 && data.globo.every(Number.isFinite) && data.globo[2] > 0) globo = data.globo;
    if (data.w) mide = data;
  } else if (data === 'prisa') prisa = true;
  else if (data.w) mide = data; // se cambia al pintar: cambiar el tamaño borra el lienzo
};
