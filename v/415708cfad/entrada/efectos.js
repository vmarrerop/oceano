// Prepara en segundo plano los efectos (programas de WebGL) más pesados de la app, para que no congelen la pantalla.
// La app los enlaza uno a uno y se queda esperando; aquí se compilan a la vez, y como el lienzo está configurado igual que
// el suyo, el navegador los reconoce y se los da hechos. Solo los pesados: con los sesenta y tantos se atasca la gráfica.
// La lista (efectos.json) la graba tool/entrada/efectos.mjs de la propia web compilada: si no coincide con lo que pide la
// app, no se rompe nada; solo vuelve el tirón.
'use strict';
(async () => {
  try {
    const { lienzo, extensiones, programas } = await (await fetch('efectos.json', { signal: AbortSignal.timeout(4000) })).json();
    const g = new OffscreenCanvas(4, 4).getContext('webgl2', lienzo);
    for (const e of extensiones) g.getExtension(e);
    const X = g.getExtension('KHR_parallel_shader_compile');
    if (!X) throw 0;
    const hechos = new Map(), parte = (tipo, s) => {
      if (!hechos.has(s)) { const o = g.createShader(tipo); g.shaderSource(o, s); g.compileShader(o); hechos.set(s, o); }
      return hechos.get(s);
    };
    let faltan = programas.map(({ v, f, a, n }) => {
      const p = g.createProgram(); g.attachShader(p, parte(g.VERTEX_SHADER, v)); g.attachShader(p, parte(g.FRAGMENT_SHADER, f));
      a.forEach(([i, k]) => g.bindAttribLocation(p, i, k)); g.linkProgram(p); return { p, n };
    });
    g.flush();
    let globo = false;
    const mira = () => {
      faltan = faltan.filter(({ p }) => !g.getProgramParameter(p, X.COMPLETION_STATUS_KHR) || (g.getProgramParameter(p, g.LINK_STATUS), false));
      if (!globo && !faltan.some(({ n }) => n)) { globo = true; postMessage('globo'); }
      if (faltan.length) return setTimeout(mira, 12);
      postMessage('todo');
      setTimeout(() => { g.getExtension('WEBGL_lose_context')?.loseContext(); close(); }, 2500); // cerrarlo en el acto para la gráfica medio segundo
    };
    mira();
  } catch { postMessage('todo'); close(); }
})();
