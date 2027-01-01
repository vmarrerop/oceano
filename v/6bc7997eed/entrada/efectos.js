// Prepara en segundo plano los efectos (programas de WebGL) más pesados de la app, para que no congelen la pantalla.
// La app los enlaza uno a uno y se queda esperando; aquí se compilan antes, y como el lienzo está configurado igual que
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
    postMessage('compila');
    const hechos = new Map(), parte = (tipo, s) => {
      if (!hechos.has(s)) { const o = g.createShader(tipo); g.shaderSource(o, s); g.compileShader(o); hechos.set(s, o); }
      return hechos.get(s);
    };
    const lanza = (L) => {
      const ps = L.map(({ v, f, a }) => {
        const p = g.createProgram(); g.attachShader(p, parte(g.VERTEX_SHADER, v)); g.attachShader(p, parte(g.FRAGMENT_SHADER, f));
        a.forEach(([i, k]) => g.bindAttribLocation(p, i, k)); g.linkProgram(p); return p;
      });
      g.flush(); return ps;
    };
    // Se pregunta por turnos si han acabado: pedir el resultado antes de tiempo lo pararía todo.
    const hecho = (ps) => new Promise((r) => {
      const mira = () => { ps = ps.filter((p) => !g.getProgramParameter(p, X.COMPLETION_STATUS_KHR) || (g.getProgramParameter(p, g.LINK_STATUS), false)); if (ps.length) setTimeout(mira, 12); else r(); };
      mira();
    });
    const globo = programas.filter(({ n }) => n), agua = programas.filter(({ n }) => !n);
    // Con pocos núcleos, por turnos: los tres a la vez dejan a las letras sin procesador.
    const juntos = navigator.hardwareConcurrency > 6 && [lanza(globo), lanza(agua)];
    await hecho(juntos ? juntos[0] : lanza(globo)); postMessage('globo');
    await hecho(juntos ? juntos[1] : lanza(agua));
    postMessage('todo'); // y el lienzo se queda abierto: cerrarlo para la gráfica hasta 0,8 s, y no ocupa casi nada
  } catch { postMessage('todo'); close(); }
})();
