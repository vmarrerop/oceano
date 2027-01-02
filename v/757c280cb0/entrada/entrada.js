// Arranca la entrada de Nautila antes que la app, y es lo único de ella que la app conoce: `window.nautila`.
'use strict';
(() => {
  const yo = new URL(document.currentScript.src), aqui = (f) => new URL(f + yo.search, yo);
  const cerrojo = () => { let abrir; const promesa = new Promise((r) => { abrir = r; }); return [promesa, abrir]; };
  const [sale, saleYa] = cerrojo(), [globo, globoYa] = cerrojo(), [agua, aguaYa] = cerrojo(), [abre, abreYa] = cerrojo();
  const quieta = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pintor, listo = false, abierta = false, tarde;

  window.nautila = {
    sale, // la animación ya está en pantalla, o no va a estarlo: la app puede arrancar
    globo, // el efecto del globo está preparado, o no va a estarlo
    agua, // los de la inmersión y la bajada, igual
    abre, // la línea empieza a curvarse hacia el globo
    listo(x, y, radio) { // la app: todo está pintado y se mueve bien, y el planeta de la portada va ahí
      if (listo) return;
      listo = true; clearTimeout(tarde); aviso.remove();
      if (!pintor) return sencilla();
      pintor.postMessage({ listo: true, globo: [x, y, radio], ...mide() }); // con la medida de ahora: la del planeta es de ahora
      setTimeout(() => { if (!abierta) rinde(); }, 4000); // si no llegó a pintar, nadie se queda a oscuras
    },
  };

  // --- Lo que va a hacer falta, ya: si no, el navegador lo pediría en fila.
  const chromium = /Chrom(e|ium)\//.test(navigator.userAgent);
  const adelanta = (href, as) => document.head.append(Object.assign(document.createElement('link'), { rel: 'preload', href, as, crossOrigin: 'anonymous' }));
  adelanta(`canvaskit/${chromium ? 'chromium/' : ''}canvaskit.wasm`, 'fetch');
  for (const f of ['relief.webp', 'land_mask.png', 'land_color.webp']) adelanta(`assets/assets/textures/${f}`, 'fetch');

  // --- Los efectos pesados del globo, en segundo plano. Solo en Chromium: es donde se ha comprobado que la app los
  // encuentra hechos; en otro navegador se compilarían dos veces.
  const sinEfectos = () => { globoYa(); aguaYa(); };
  sale.then(() => {
    // La app monta el globo algo después de saberlo, y eso para la gráfica un instante: que pille a las letras ya puestas.
    const sinPrisa = performance.now() + (quieta ? 0 : 1500);
    try {
      if (!chromium) throw 0;
      const w = new Worker(aqui('efectos.js')); let callado = setTimeout(sinEfectos, 5000); // si no llega, sin él
      w.onmessage = ({ data }) => {
        clearTimeout(callado); if (data === 'todo') aguaYa(); else callado = setTimeout(sinEfectos, 12000); // compilando: merece la pena esperar
        if (data !== 'compila') setTimeout(globoYa, sinPrisa - performance.now());
      };
      w.onerror = sinEfectos;
    } catch { setTimeout(sinEfectos, sinPrisa - performance.now()); } // los compilará la app, de golpe: con las letras ya puestas
  });

  // --- La capa que tapa la app hasta que se abre.
  const capa = document.createElement('div'), lienzo = document.createElement('canvas'), aviso = document.createElement('p');
  capa.id = 'entrada'; capa.setAttribute('role', 'status'); capa.setAttribute('aria-label', 'Nautila se está preparando');
  capa.style.cssText = 'position:fixed;inset:0;z-index:2147483647;background:#03060D;overflow:hidden;touch-action:none;cursor:default';
  lienzo.style.cssText = 'position:absolute;inset:0;width:100%;height:100%';
  aviso.style.cssText = 'position:absolute;left:24px;right:24px;bottom:max(32px,env(safe-area-inset-bottom));margin:0;text-align:center;font:15px/1.5 system-ui,sans-serif;color:#9DB2C1';
  // La frase, debajo del nombre: sale con él ya escrito y se va cuando la línea echa a andar. Sus medidas, las de pintor.js.
  const FRASE = 'Explora el océano como nunca antes', frase = document.createElement('p');
  document.head.append(Object.assign(document.createElement('link'), { rel: 'stylesheet', href: `https://fonts.googleapis.com/css2?family=Manrope&display=block&text=${encodeURIComponent(FRASE)}` }));
  frase.textContent = FRASE;
  const coloca = () => {
    const w = capa.clientWidth || innerWidth, h = capa.clientHeight || innerHeight, a = w > h ? Math.min(1200, w * 0.5) : w * 0.78; // lo que mide el nombre
    frase.style.cssText = `position:absolute;left:16px;right:16px;top:calc(50% + ${Math.round(a * 0.089 + Math.max(18, a * 0.066))}px);margin:0;text-align:center;text-wrap:balance;font:400 ${Math.min(30, Math.max(16, a * (w > h ? 0.037 : 0.055))).toFixed(1)}px/1.4 Manrope,system-ui,sans-serif;color:#D5E2EA;opacity:0`;
  };
  let dicha;
  const dice = () => { dicha ??= frase.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: quieta ? 1 : 900, delay: quieta ? 0 : 1250, easing: 'ease-out', fill: 'both' }); };
  capa.append(lienzo, frase); document.documentElement.append(capa);
  tarde = setTimeout(() => { aviso.textContent = 'Está tardando más de lo normal. Si no avanza, comprueba la conexión y recarga la página.'; capa.append(aviso); }, 20000);

  // Un toque o una tecla dan prisa a las letras; no llegan a la app, que aún no está.
  const teclas = ['keydown', 'keyup', 'pointerdown', 'pointermove', 'pointerup', 'wheel', 'touchstart', 'touchmove', 'touchend'];
  const frena = (e) => { e.stopImmediatePropagation(); if (e.type === 'pointerdown' || (e.type === 'keydown' && !e.ctrlKey && !e.metaKey && !e.altKey)) pintor?.postMessage('prisa'); };
  for (const t of teclas) addEventListener(t, frena, { capture: true, passive: true });

  // Lo que mide la capa, no la ventana: no todos los móviles avisan con `resize` cuando cambia el ancho de la página.
  const mide = () => ({ w: capa.clientWidth || innerWidth, h: capa.clientHeight || innerHeight, dpr: devicePixelRatio || 1 });
  const vigia = new ResizeObserver(() => { coloca(); pintor?.postMessage(mide()); });
  coloca(); vigia.observe(capa);

  function abrir() {
    if (abierta) return;
    abierta = true; capa.style.background = 'none'; capa.removeAttribute('role');
    if (quieta || !pintor) suelta(); else setTimeout(suelta, 800); // hasta entonces el globo no se ve: un toque caería a ciegas
    if (pintor) frase.animate([{ opacity: 0 }], { duration: quieta ? 450 : 260, fill: 'forwards' }); // sin pintor se funde con toda la capa
    abreYa(); setTimeout(quita, 4000); // la salida dura un segundo; por si se atasca
  }
  function suelta() { capa.style.pointerEvents = 'none'; for (const t of teclas) removeEventListener(t, frena, { capture: true }); }
  function quita() { abrir(); suelta(); vigia.disconnect(); capa.remove(); pintor?.terminate(); pintor = null; }

  function rinde() { saleYa(); pintor?.terminate(); pintor = null; sencilla(); }

  // Sin lienzo en otro hilo no hay animación: el nombre, y un fundido.
  let nombre;
  function sencilla() {
    if (!nombre) {
      lienzo.remove(); nombre = document.createElement('div'); nombre.textContent = 'NAUTILA';
      nombre.style.cssText = 'position:absolute;inset:0;display:grid;place-items:center;font:200 min(13vw,104px) Manrope,"Segoe UI",system-ui,sans-serif;letter-spacing:.12em;color:#E8F1F5'; capa.prepend(nombre); dice();
    }
    if (listo) { capa.style.transition = 'opacity .5s'; capa.style.opacity = 0; nombre.style.background = '#03060D'; abrir(); setTimeout(quita, 550); }
  }

  try {
    const fuera = lienzo.transferControlToOffscreen(), w = new Worker(aqui('pintor.js'));
    pintor = w;
    const mudo = setTimeout(rinde, 5000); // le falta algo que no llega: mejor el nombre que la pantalla negra
    setTimeout(saleYa, 2500); // la app no espera más por él
    const falla = () => { clearTimeout(mudo); if (abierta) quita(); else rinde(); };
    w.onmessage = ({ data }) => { clearTimeout(mudo); saleYa(); if (data === 'empieza') dice(); else if (data === 'abre') abrir(); else if (data === 'fin') quita(); else if (String(data).startsWith('falla')) falla(); };
    w.onerror = falla;
    w.postMessage({ lienzo: fuera, quieta, ...mide() }, [fuera]);
  } catch { rinde(); }
})();
