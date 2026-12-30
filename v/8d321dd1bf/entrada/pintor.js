// La entrada de Deriva, en un hilo aparte: sigue fluida mientras la app carga en el suyo.
// Un pez abisal busca el título con su linterna y la cuelga donde falta el punto de la «i»; cuando la app avisa, esa luz
// se abre sobre el globo. Medidas en píxeles CSS, con la y hacia abajo; `u` es el ancho del título.
'use strict';

// Del dibujo del título (tool/entrada/titulo.py), en anchos de palabra.
const MARCO = [-0.0859, -0.0859, 1.1711, 0.4617], ALTO = 0.29, PUNTO = [0.6129, 0.0472];
const LETRAS = [0.128, 0.349, 0.503, 0.614, 0.743, 0.918], CORTES = [0.264, 0.43, 0.573, 0.651, 0.837];
// Del modelo del pez (tool/entrada/capas.py), en anchos de su imagen.
const PROP = 1.5714, CENTRO = [0.5, 0.318], CANA = [0.7131, 0.09], CEBO = [1.035, 0.655], CERCA = 0.25;

// Por dónde nada: segundos, desvío respecto a donde acaba, cabeceo y tamaño.
const RUTA = [
  [0.0, -1.06, 0.03, -0.14, 0.86],
  [0.65, -0.76, 0.12, 0.02, 0.93],
  [1.25, -0.46, 0.05, 0.17, 0.98],
  [1.85, -0.1, 0.07, 0.1, 1.0],
  [2.4, 0.24, -0.02, 0.05, 1.0],
  [3.0, 0.0, 0.0, 0.2, 1.0],
];
const LLEGA = 2.95, ABRE = 1.25; // cuándo cuelga la luz, y lo que tarda en abrirse

const VS_TODO = `#version 300 es
out vec2 p; uniform vec2 pant;
void main(){ vec2 q=vec2(gl_VertexID==1?3.:-1., gl_VertexID==2?3.:-1.); gl_Position=vec4(q,0,1); p=(q*vec2(.5,-.5)+.5)*pant; }`;

const COMUN = `#version 300 es
precision highp float;
uniform vec2 pant, luz, eje; uniform float t, u, brillo, zoom;
const vec3 AGUA=vec3(.03,.36,.80), VIVA=vec3(.30,.92,1.), MARFIL=vec3(.80,.88,.92);
float azar(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ruido(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f);
  return mix(mix(azar(i),azar(i+vec2(1,0)),f.x), mix(azar(i+vec2(0,1)),azar(i+vec2(1,1)),f.x), f.y); }
vec3 saca(vec3 c){ c=1.-exp(-c); return pow(c*(.72+.28*c), vec3(1./2.2)); }`;
const AGUA = `
vec3 agua(vec2 q, float d, float pulso){
  float turbio=.55+.9*ruido(q/u*3.2+vec2(t*.07,-t*.05))*ruido(q/u*7.5-vec2(t*.05,t*.03));
  vec3 c=vec3(.0009,.0018,.0040)*(1.+.8*smoothstep(1.,0.,q.y/pant.y));
  c+=(AGUA*.62+VIVA*.10*exp(-d*5.))*brillo*(.30*exp(-d*7.5)+.050*exp(-d*2.6))*turbio;
  return c+(AGUA*.05+VIVA*.012)*pulso*turbio; }
float ola(float d){ return onda.y*exp(-pow((d-onda.x)/(.045+.07*onda.x),2.)); }`;

// El agua es suave: se calcula a la cuarta parte y se amplía, con un grano invisible que evita los escalones.
const FS_AGUA = COMUN + `
in vec2 p; out vec4 o; uniform vec2 onda;` + AGUA + `
void main(){ vec2 q=eje+(p-eje)/zoom; float d=length(q-luz)/u; o=vec4(saca(agua(q,d,ola(d))),1.); }`;
const FS_AMPLIA = `#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform vec2 pant; uniform sampler2D foto; uniform float grano;
void main(){ vec2 k=p/pant; k.y=1.-k.y; float n=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715)))); o=texture(foto,k)+vec4(vec3((n-.5)*grano/255.),0.); }`;

// Las letras que la luz va encontrando.
const FS_LETRAS = COMUN + `
in vec2 p; out vec4 o; uniform vec4 caja; uniform sampler2D titulo; uniform float viva[6], corte[5], golpe; uniform vec2 onda;` + AGUA + `
void main(){
  vec2 q=eje+(p-eje)/zoom, k=(q-caja.xy)/caja.zw; float b=texture(titulo,k).r, d=length(q-luz)/u, pulso=ola(d); vec3 c=agua(q,d,pulso);
  vec2 px=vec2(1./1152.,1./454.);
  vec2 g=vec2(texture(titulo,k+vec2(px.x*2.,0)).r-texture(titulo,k-vec2(px.x*2.,0)).r, texture(titulo,k+vec2(0,px.y*2.)).r-texture(titulo,k-vec2(0,px.y*2.)).r);
  float w=max(fwidth(b),.0015), dentro=smoothstep(.5-w,.5+w,b);
  float x=k.x*${MARCO[2]}+${MARCO[0]}, e=viva[0];
  for(int i=0;i<5;i++) e=mix(e,viva[i+1],smoothstep(corte[i]-.012,corte[i]+.012,x));
  // El canto coge la luz de lado, como si las letras estuvieran talladas.
  float canto=smoothstep(.535,.505,b)*dentro, cara=max(dot(normalize(g+1e-5),normalize(luz-q+1e-4)),0.);
  float cerca=brillo*exp(-d*d*20.-d*3.4);
  vec3 letra=MARFIL*(cerca*2.6+e*(.62+golpe*1.6+pulso*1.5))+VIVA*(canto*(1.-cara)*(cerca*4.+e*.22)+e*.08);
  float fuera=max(.5-b,0.);
  c+=VIVA*e*(exp(-fuera*34.)*.10+exp(-fuera*9.)*.035)*(1.+golpe*4.+pulso*4.)*(1.-dentro);
  o=vec4(saca(mix(c,letra+c,dentro)),1.);
}`;

// Nieve marina: solo se ve donde llega la luz. Un punto por celda de una rejilla que deriva.
const VS_NIEVE = COMUN + `
uniform vec2 onda, celda, corre; uniform vec4 capa; uniform float cols, prof, esc, radio, claro; flat out vec3 fondo, luce; flat out float R;
` + AGUA + `
void main(){
  float n=capa.x, k=capa.y; vec2 c=celda+vec2(mod(float(gl_VertexID),cols),floor(float(gl_VertexID)/cols)); float a=azar(c+k*17.);
  vec2 s=(c+.5+.34*vec2(sin(a*40.+t*.6),cos(a*70.+t*.5))-corre)/n-capa.z, q=s*u+prof*(luz-eje); float d=length(q-luz)/u, r=.018+.045*a*a;
  R=r/n*u*zoom*esc; vec2 x=eje+(q-eje)*zoom; float brilla=.45+.55*a;
  if(prof>0.){ float pulso=ola(d); luce=VIVA*brilla*capa.w*((brillo*exp(-d*4.2)+pulso*.16)*1.5+.010); fondo=agua(q,d,pulso); }
  else { luce=VIVA*brilla*capa.w*brillo*exp(-d*4.4); fondo=vec3(0); }
  if(radio>0.){ float f=radio*.16+14.; luce*=smoothstep(radio-f*1.6,radio,length(x-eje)); }
  gl_PointSize=2.*R+2.; gl_Position=a<.42?vec4(2,2,0,1):vec4(x/pant*vec2(2,-2)+vec2(-1,1),0,1);
}`;
const FS_NIEVE = COMUN + `
flat in vec3 fondo, luce; flat in float R; out vec4 o; uniform float suma;
void main(){ float e=smoothstep(R,R*.25,length(gl_PointCoord-.5)*(2.*R+2.)); vec3 s=saca(fondo+luce*e)-(suma>0.?saca(fondo):vec3(0)); o=vec4(s,suma>0.?0.:max(s.g,s.b)); }`;

// El pez: una malla que nada, con el relieve, el brillo y la mandíbula en una sola imagen.
const VS_PEZ = `#version 300 es
precision highp float;
layout(location=0) in vec2 a; uniform sampler2D pez; uniform vec2 pant, sitio, eje; uniform float t, ancho, giro, zoom, boca, brio;
out vec2 k, loc; 
float dato(vec2 a, vec2 c){ return textureLod(pez,(c+clamp(a,.004,.996))/3.,0.).r; }
void main(){
  k=a; vec2 q=vec2(a.x,a.y/${PROP}); float m=dato(a,vec2(2,2)), aleta=dato(a,vec2(0,2))*smoothstep(.62,.4,a.x);
  vec2 h=q-vec2(.5584,.3215); float g=boca*m; q=vec2(.5584,.3215)+vec2(h.x*cos(g)-h.y*sin(g),h.x*sin(g)+h.y*cos(g));
  float cola=smoothstep(.52,.0,a.x), f=t*6.2;
  q.x+=cola*cola*(.055*sin(f-a.x*3.)+.03)*brio; q.y+=cola*(.016*sin(f*.5-a.x*5.)+(q.y-.29)*.10*sin(f-a.x*3.))*brio;
  q+=aleta*vec2(.006*sin(f*1.7+a.y*18.),.010*sin(f*1.7+a.x*26.));
  loc=q; q-=vec2(${CENTRO}); float c=cos(giro), s=sin(giro); q=vec2(q.x*c-q.y*s,q.x*s+q.y*c)*ancho+sitio;
  q=eje+(q-eje)*zoom; gl_Position=vec4(q/pant*vec2(2,-2)+vec2(-1,1),0,1);
}`;
const FS_PEZ = COMUN + `
in vec2 k, loc; out vec4 o; uniform sampler2D pez; uniform vec3 cebo; uniform float contra;
float dato(vec2 c){ return texture(pez,(c+clamp(k,.004,.996))/3.).r; }
void main(){
  float a=smoothstep(.25,.75,dato(vec2(1,1))); if(a<.01) discard;
  vec3 n=vec3(dato(vec2(0,0))*2.-1., 1.-dato(vec2(1,0))*2., 0.); n.z=sqrt(max(1.-dot(n.xy,n.xy),.02)); n=normalize(n);
  vec3 pos=vec3(loc,(dato(vec2(2,0))-.5)*.698); float ao=dato(vec2(0,1)), tono=dato(vec2(2,1)), pasa=dato(vec2(0,2)), br=dato(vec2(1,2));
  float ojo=smoothstep(.52,.62,br), nina=smoothstep(.8,.95,br); tono*=tono;
  vec3 l=cebo-pos; float d=length(l); l/=d; float cae=brillo*.36/(d*d+.12);
  float dif=max(dot(n,l),0.), roce=max(dot(n,l)*.6+.4,0.); vec3 h=normalize(l+vec3(0,0,1));
  float liso=pow(max(dot(n,h),0.),mix(26.,190.,ojo)); 
  vec3 piel=mix(vec3(.80,.66,.92),vec3(.82,.98,1.),max(smoothstep(.3,.6,tono),ojo))*tono;
  vec3 c=piel*mix(vec3(.62,.95,1.),vec3(1.),.35)*(dif*3.1+roce*.16)*cae*ao*ao;
  c+=VIVA*liso*cae*(.07+.60*br)*ao;                                    // piel mojada
  c+=VIVA*pasa*tono*cae*(.35+.9*max(-dot(n,l),0.)+.5*max(l.z*-1.,0.));   // aletas y dientes dejan pasar la luz
  c+=vec3(.25,.95,.85)*ojo*(1.-nina)*(cae*.12+brillo*.035);                             // el fondo del ojo devuelve algo
  float filo=pow(1.-n.z,3.); c+=vec3(.006,.040,.105)*(filo*1.1+max(-n.y,0.)*.20)*ao;   // claridad de arriba
  c+=VIVA*filo*contra;
  o=vec4(saca(c),1.)*a;
}`;

const VS_CANA = `#version 300 es
precision highp float;
layout(location=0) in vec4 v; uniform vec2 pant, eje; uniform float zoom; out vec2 p; out float lado;
void main(){ p=v.xy; lado=v.z; vec2 q=eje+(v.xy-eje)*zoom; gl_Position=vec4(q/pant*vec2(2,-2)+vec2(-1,1),0,1); }`;
const FS_CANA = COMUN + `
in vec2 p; in float lado; out vec4 o;
void main(){ float d=length(p-luz)/u; vec3 c=vec3(.34,.30,.40)*brillo*(.9*exp(-d*7.)+.10*exp(-d*2.))*(1.1-lado*lado*.8)+VIVA*brillo*.5*exp(-d*26.);
  float a=smoothstep(1.,.55,abs(lado)); o=vec4(saca(c),1.)*a; }`;

// La linterna, también a menos resolución; al final, la abertura por la que asoma el globo.
const FS_LUZ = COMUN + `
in vec2 p; out vec4 o; uniform float lampara, radio, claro;
void main(){
  vec2 q=eje+(p-eje)/zoom; vec2 v=(q-luz)/u; float d=length(v);
  float pulso=1.+.06*sin(t*5.3)+.04*sin(t*8.9);
  vec2 g=v; g.y-=.004; g.y*=g.y>0.?.72:1.; float r=length(g)/.0215;
  float nucleo=smoothstep(1.15,.55,r), halo=.055/(r*r+.9)+.020*exp(-d*7.);
  float a=atan(v.y,v.x), rayos=.5+.5*sin(a*6.+t*.4)*sin(a*11.-t*.3); halo+=.010*rayos*exp(-d*9.);
  vec3 c=(vec3(.86,1.,1.)*nucleo*2.4+VIVA*halo*2.6)*brillo*pulso*lampara;
  vec3 s=saca(c); float tapa=max(s.r,max(s.g,s.b));
  o=vec4(s,tapa);
  if(radio>0.){
    float e=length(p-eje), f=radio*.16+14.; float borde=exp(-pow(abs(e-radio)/f,1.4)), dentro=smoothstep(radio,radio-f*1.6,e);
    vec3 b=VIVA*borde*1.5+vec3(.8,1.,1.)*exp(-pow(abs(e-radio)/(f*.30),2.))*1.2; b*=.25+.75*claro; b+=VIVA*dentro*pow(claro,3.)*(.25+1.1*exp(-e/(radio*.7)));
    vec3 w=saca(b); float m=max(w.r,max(w.g,w.b)); o=mix(o,vec4(0),dentro); o=vec4(w,m*mix(1.,.35,dentro))+o*(1.-m);
  }
}`;
const FS_HUECO = `#version 300 es
precision highp float; in vec2 p; out vec4 o; uniform vec2 eje; uniform float radio;
void main(){ float f=radio*.16+14.; o=vec4(smoothstep(radio-f*.9,radio,length(p-eje))); }`;

let g, W = 0, H = 0, esc = 1, P = {}, tex = {}, foto = {}, malla, vaos = {}, quieta = false;
let listo = false, prisa = false, abriendo = -1, avisado = false, muerta = false;
let reloj = 0, antes = 0, lentos = 0, vistos = 0;
const viva = new Float32Array(6), cuelga = { x: 0, y: 0, vx: 0, vy: 0, puesta: false };
let golpe = 0, colgada = 0;

const suave = (a, b, x) => { x = Math.min(Math.max((x - a) / (b - a), 0), 1); return x * x * (3 - 2 * x); };
const mezcla = (a, b, k) => a + (b - a) * k;

function programa(vs, fs) {
  const p = g.createProgram();
  for (const [tipo, s] of [[g.VERTEX_SHADER, vs], [g.FRAGMENT_SHADER, fs]]) {
    const o = g.createShader(tipo); g.shaderSource(o, s); g.compileShader(o); g.attachShader(p, o); p.partes = [...(p.partes || []), o];
  }
  g.linkProgram(p); return p;
}
function lista(p) { // se pregunta al usarlo: mientras, compilan todos a la vez
  if (!g.getProgramParameter(p, g.LINK_STATUS)) throw Error(p.partes.map((s) => g.getShaderInfoLog(s)).join('\n') || g.getProgramInfoLog(p));
  p.u = {}; const n = g.getProgramParameter(p, g.ACTIVE_UNIFORMS);
  for (let i = 0; i < n; i++) { const { name } = g.getActiveUniform(p, i); p.u[name.replace('[0]', '')] = g.getUniformLocation(p, name); }
}
async function imagen(url) {
  const b = await createImageBitmap(await (await fetch(url)).blob(), { colorSpaceConversion: 'none', premultiplyAlpha: 'none' });
  const t = g.createTexture(); g.bindTexture(g.TEXTURE_2D, t);
  g.texImage2D(g.TEXTURE_2D, 0, g.R8, g.RED, g.UNSIGNED_BYTE, b); b.close();
  ajustes(); return t;
}
function ajustes() { for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, k, v); }
const NX = 40, NY = 26, TRAMOS = 26;
function geometria() {
  const v = [], i = [];
  for (let y = 0; y <= NY; y++) for (let x = 0; x <= NX; x++) v.push(x / NX, y / NY);
  for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) { const a = y * (NX + 1) + x, b = a + NX + 1; i.push(a, a + 1, b, b, a + 1, b + 1); }
  vaos.nada = g.createVertexArray(); vaos.pez = g.createVertexArray(); g.bindVertexArray(vaos.pez);
  g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array(v), g.STATIC_DRAW);
  g.bindBuffer(g.ELEMENT_ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ELEMENT_ARRAY_BUFFER, new Uint16Array(i), g.STATIC_DRAW);
  g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 2, g.FLOAT, false, 0, 0); malla = i.length;
  vaos.cana = g.createVertexArray(); g.bindVertexArray(vaos.cana); vaos.datos = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, vaos.datos);
  g.bufferData(g.ARRAY_BUFFER, (TRAMOS + 1) * 32, g.DYNAMIC_DRAW); g.enableVertexAttribArray(0); g.vertexAttribPointer(0, 4, g.FLOAT, false, 0, 0);
  g.bindVertexArray(null);
}

function talla(w, h, dpr) { W = w; H = h; esc = Math.min(dpr, 2, Math.sqrt(2.6e6 / (w * h))); cuelga.puesta = false; ajusta(); }
function ajusta() {
  g.canvas.width = Math.round(W * esc); g.canvas.height = Math.round(H * esc);
  foto.agua = lamina(foto.agua, 4, g.RGB10_A2, g.UNSIGNED_INT_2_10_10_10_REV); foto.luz = lamina(foto.luz, esc > 1.4 ? 3 : 2, g.RGBA8, g.UNSIGNED_BYTE);
}
function lamina(l, entre, formato, tipo) { // donde se dibuja lo suave, más pequeño
  l = l || { t: g.createTexture(), f: g.createFramebuffer() }; l.w = Math.ceil(g.canvas.width / entre); l.h = Math.ceil(g.canvas.height / entre);
  g.bindTexture(g.TEXTURE_2D, l.t); g.texImage2D(g.TEXTURE_2D, 0, formato, l.w, l.h, 0, g.RGBA, tipo, null); ajustes();
  g.bindFramebuffer(g.FRAMEBUFFER, l.f); g.framebufferTexture2D(g.FRAMEBUFFER, g.COLOR_ATTACHMENT0, g.TEXTURE_2D, l.t, 0); g.bindFramebuffer(g.FRAMEBUFFER, null);
  return l;
}
function en(l) { g.bindFramebuffer(g.FRAMEBUFFER, l ? l.f : null); g.viewport(0, 0, l ? l.w : g.canvas.width, l ? l.h : g.canvas.height); }

function ruta(s) {
  const n = RUTA.length; if (s >= RUTA[n - 1][0]) return RUTA[n - 1].slice(1); let i = 0; while (s > RUTA[i + 1][0]) i++;
  const a = RUTA[Math.max(i - 1, 0)], b = RUTA[i], c = RUTA[i + 1], d = RUTA[Math.min(i + 2, n - 1)], k = (s - b[0]) / (c[0] - b[0]);
  return [1, 2, 3, 4].map((j) => { // Hermite, con la velocidad real de cada tramo
    const m0 = i ? (c[j] - a[j]) / (c[0] - a[0]) : (c[j] - b[j]) / (c[0] - b[0]), m1 = i + 2 < n ? (d[j] - b[j]) / (d[0] - b[0]) : 0, T = c[0] - b[0], k2 = k * k, k3 = k2 * k;
    return (2 * k3 - 3 * k2 + 1) * b[j] + (k3 - 2 * k2 + k) * T * m0 + (3 * k2 - 2 * k3) * c[j] + (k3 - k2) * T * m1;
  });
}

function fija(p, v) { g.useProgram(p); for (const k in v) { const l = p.u[k]; if (!l) continue; const x = v[k]; if (typeof x === 'number') g.uniform1f(l, x); else if (k === 'viva' || k === 'corte') g.uniform1fv(l, x); else g['uniform' + x.length + 'fv'](l, x); } }

function paso(ahora) {
  if (muerta) return;
  if (colgada && abriendo < 0 && ahora - antes < 12) return siguiente(); // en reposo bastan 60 por segundo, y la app lo agradece
  const real = antes ? (ahora - antes) / 1000 : 0.016; antes = ahora;
  if (g.isContextLost()) return postMessage('falla: contexto perdido');
  const dt = Math.min(real, 0.1); // tras un parón se sigue donde estaba, sin saltos
  reloj += dt * (prisa && abriendo < 0 ? 1.9 : 1);
  if (real > 0.024 && real < 0.12) lentos++; if (++vistos === 20) { if (lentos > 13 && esc > 0.7) { esc *= 0.75; ajusta(); } vistos = lentos = 0; } // va justa de forma sostenida: menos píxeles

  const u = Math.min(W * 0.76, H * 0.95, 560), x0 = W / 2 - u / 2,
    y0 = Math.max(H * (H > W ? 0.54 : 0.56) - (ALTO * u) / 2 + u * 0.06, u * 0.6 + 8); // que quepa la caña
  const D = [x0 + PUNTO[0] * u, y0 + PUNTO[1] * u], caja = [x0 + MARCO[0] * u, y0 + MARCO[1] * u, MARCO[2] * u, MARCO[3] * u];
  const s = quieta ? 99 : reloj, ancho0 = u * 0.80;
  const [dx, dy, cab, tam] = ruta(s), ancho = ancho0 * tam, reposo = quieta ? 0 : suave(LLEGA, LLEGA + 1, s);
  const giro = cab + 0.022 * Math.sin(s * 1.35) * (quieta ? 0 : 1), cs = Math.cos(giro), sn = Math.sin(giro);
  const gira = (q) => { const a = q[0] - CENTRO[0], b = q[1] - CENTRO[1]; return [a * cs - b * sn, a * sn + b * cs]; };
  const c0 = gira(CEBO), f0 = [Math.cos(0.2) * (CEBO[0] - 0.5) - Math.sin(0.2) * (CEBO[1] - 0.318), Math.sin(0.2) * (CEBO[0] - 0.5) + Math.cos(0.2) * (CEBO[1] - 0.318)];
  const flota = [Math.sin(s * 0.9) * 0.012 * reposo, Math.sin(s * 1.7) * 0.012 * reposo];
  const sitio = [D[0] - f0[0] * ancho0 + (dx + flota[0]) * u, D[1] - f0[1] * ancho0 + (dy + flota[1]) * u];

  // La linterna cuelga de la caña: llega tarde a todo, y al final se queda en su punto.
  const quiere = [sitio[0] + c0[0] * ancho + Math.sin(s * 2.3) * 0.02 * u * (1 - reposo), sitio[1] + c0[1] * ancho + Math.sin(s * 3.1) * 0.03 * u * (1 - reposo)];
  const ata = quieta ? 1 : suave(LLEGA - 0.45, LLEGA + 0.05, s), meta = [mezcla(quiere[0], D[0], ata), mezcla(quiere[1], D[1], ata)];
  if (!cuelga.puesta) Object.assign(cuelga, { x: meta[0], y: meta[1], vx: 0, vy: 0, puesta: true });
  const w = mezcla(9, 19, ata), z = mezcla(0.42, 0.62, ata);
  for (let i = 0, h = dt / 4; i < 4; i++) { cuelga.vx += ((meta[0] - cuelga.x) * w * w - 2 * z * w * cuelga.vx) * h; cuelga.vy += ((meta[1] - cuelga.y) * w * w - 2 * z * w * cuelga.vy) * h; cuelga.x += cuelga.vx * h; cuelga.y += cuelga.vy * h; }
  const luz = [cuelga.x, cuelga.y];

  // Lo que la luz toca se queda encendido, como el plancton al removerlo.
  if (!colgada && s > LLEGA) { colgada = s; golpe = 1; }
  golpe *= Math.exp(-dt * 2.6);
  for (let i = 0; i < 6; i++) {
    const cerca = Math.abs(luz[0] - (x0 + LETRAS[i] * u)) < 0.105 * u && Math.abs(luz[1] - (y0 + 0.17 * u)) < 0.34 * u;
    const m = colgada ? 1 : cerca ? 1 : Math.min(viva[i], 0.42); viva[i] += (m - viva[i]) * (1 - Math.exp(-dt * (m > viva[i] ? 9 : 1.4)));
  }

  const parpadeo = s < 0.75 ? suave(0.05, 0.3, s) * (0.55 + 0.45 * Math.sin(s * 31) * Math.sin(s * 17)) * 0.8 + suave(0.35, 0.75, s) * 0.3 : 1;
  let brillo = (quieta ? 1 : Math.min(parpadeo, 1)) * (1 + golpe * 0.9), zoom = 1, radio = 0, claro = 0, velo = 1;

  if (abriendo < 0 && listo && (quieta || s > (prisa ? LLEGA + 0.1 : LLEGA + 0.55))) { abriendo = 0; postMessage('abre-ya'); }
  if (abriendo >= 0) {
    abriendo += dt; const o = Math.min(abriendo / (quieta ? 0.45 : ABRE), 1);
    if (quieta) velo = 1 - o;
    else {
      const lejos = Math.hypot(Math.max(D[0], W - D[0]), Math.max(D[1], H - D[1])) * 1.35, k = suave(0.16, 1, o);
      brillo *= 1 + 2.6 * suave(0, 0.4, o); zoom = 1 + 2.6 * o * o * o; radio = o > 0.16 ? Math.max(lejos * Math.pow(k, 1.7), 1) : 0; claro = 1 - suave(0.3, 0.92, o);
      golpe = Math.max(golpe, 0.8 * suave(0, 0.25, o));
    }
    if (!avisado && (quieta || o > 0.16)) { avisado = true; postMessage('abre'); }
    if (o >= 1) { muerta = true; g.clearColor(0, 0, 0, 0); g.clear(g.COLOR_BUFFER_BIT); postMessage('fin'); return; }
  }

  // Mientras espera, la luz late, y cada latido recorre el nombre.
  const lat = colgada && !quieta && abriendo < 0 ? (s - colgada - 0.9) / 1.7 : -1, onda = lat > 0 ? [(lat % 1) * 1.15, 1 - suave(0.45, 1, lat % 1)] : [0, 0];
  if (lat > 0) brillo *= 1 + 0.45 * Math.exp(-Math.pow((lat % 1) * 1.7 / 0.16, 2)) + (lat > 0.8 ? 0.45 * Math.exp(-Math.pow((1 - (lat % 1)) * 1.7 / 0.10, 2)) : 0);

  const T = quieta ? 3 : reloj, base = { pant: [W, H], luz, eje: D, t: T, u, brillo, zoom, onda, radio };
  const todo = (p, v) => { fija(p, v); g.drawArrays(g.TRIANGLES, 0, 3); }, mira = (t) => g.bindTexture(g.TEXTURE_2D, t);
  g.disable(g.BLEND); g.bindVertexArray(vaos.nada); g.activeTexture(g.TEXTURE0);
  en(foto.agua); todo(P.agua, base);
  en(foto.luz); todo(P.luz, { ...base, lampara: 1, claro });
  en(null); mira(foto.agua.t); todo(P.amplia, { pant: [W, H], grano: 1 });
  // Las letras, solo en su caja.
  const cx = (x) => (D[0] + (x - D[0]) * zoom) * esc, cy = (y) => (H - D[1] - (y - D[1]) * zoom) * esc, izq = Math.floor(cx(caja[0])), aba = Math.floor(cy(caja[1] + caja[3]));
  g.enable(g.SCISSOR_TEST); g.scissor(izq, aba, Math.ceil(cx(caja[0] + caja[2])) - izq, Math.ceil(cy(caja[1])) - aba);
  mira(tex.titulo); todo(P.letras, { ...base, caja, viva, corte: CORTES, golpe }); g.disable(g.SCISSOR_TEST);
  const nieve = (n, k, mas, peso, prof) => {
    const corre = [T * 0.10 * k + Math.sin(T * 0.31 + k) * 0.12, -T * 0.16 * k], celda = [], fin = [];
    for (const [i, L] of [[0, W], [1, H]]) { const v = [0, L].map((x) => ((D[i] + (x - D[i]) / zoom - prof * (luz[i] - D[i])) / u + mas) * n + corre[i]); celda[i] = Math.floor(v[0]) - 1; fin[i] = Math.floor(v[1]) + 1; }
    const cols = fin[0] - celda[0] + 1; fija(P.nieve, { ...base, celda, corre, capa: [n, k, mas, peso], cols, prof, esc, suma: prof ? 1 : 0 }); g.drawArrays(g.POINTS, 0, cols * (fin[1] - celda[1] + 1));
  };
  g.enable(g.BLEND); g.blendFunc(g.ONE, g.ONE); nieve(9, 1, 0, 0.55, 0.06); nieve(15, 0.7, 3.7, 0.35, 0.06);
  g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA);
  if (tex.pez) {
    // La luz, en el sistema del pez: gira y nada con él.
    const rx = (luz[0] - sitio[0]) / ancho, ry = (luz[1] - sitio[1]) / ancho, cebo = [rx * cs + ry * sn + CENTRO[0], -rx * sn + ry * cs + CENTRO[1], CERCA];
    const susto = colgada ? Math.exp(-Math.pow((s - colgada - 0.12) * 4, 2)) : 0, brio = quieta ? 0 : mezcla(1, 0.5, reposo);
    const boca = quieta ? 0 : -0.05 + 0.035 * Math.sin(s * 1.9) + 0.10 * susto;
    g.bindTexture(g.TEXTURE_2D, tex.pez); g.bindVertexArray(vaos.pez);
    fija(P.pez, { ...base, sitio, ancho, giro, boca, brio, cebo, contra: abriendo > 0 ? 0.5 * suave(0.1, 0.6, abriendo) : 0 }); g.drawElements(g.TRIANGLES, malla, g.UNSIGNED_SHORT, 0);
    const b0 = gira(CANA), A = [sitio[0] + b0[0] * ancho, sitio[1] + b0[1] * ancho], sube = [0.10 * cs + 0.34 * sn, 0.10 * sn - 0.34 * cs];
    const B = [A[0] + sube[0] * ancho, A[1] + sube[1] * ancho], C = [luz[0] + 0.03 * ancho - cuelga.vx * 0.02, luz[1] - 0.62 * ancho], E = [luz[0], luz[1] - 0.012 * u], v = new Float32Array((TRAMOS + 1) * 8);
    for (let i = 0; i <= TRAMOS; i++) {
      const k = i / TRAMOS, q = 1 - k, a = q * q * q, b = 3 * q * q * k, c = 3 * q * k * k, d = k * k * k, x = a * A[0] + b * B[0] + c * C[0] + d * E[0], y = a * A[1] + b * B[1] + c * C[1] + d * E[1];
      let tx = q * q * (B[0] - A[0]) + 2 * q * k * (C[0] - B[0]) + k * k * (E[0] - C[0]), ty = q * q * (B[1] - A[1]) + 2 * q * k * (C[1] - B[1]) + k * k * (E[1] - C[1]); const l = Math.hypot(tx, ty) || 1, r = Math.max(mezcla(0.0125, 0.0042, Math.pow(k, 0.7)) * ancho, 0.8);
      v.set([x - (ty / l) * r, y + (tx / l) * r, 1, 0, x + (ty / l) * r, y - (tx / l) * r, -1, 0], i * 8);
    }
    g.bindVertexArray(vaos.cana); g.bindBuffer(g.ARRAY_BUFFER, vaos.datos); g.bufferSubData(g.ARRAY_BUFFER, 0, v); fija(P.cana, base); g.drawArrays(g.TRIANGLE_STRIP, 0, (TRAMOS + 1) * 2);
  }
  g.bindVertexArray(vaos.nada);
  if (radio > 0) { g.blendFunc(g.ZERO, g.SRC_ALPHA); todo(P.hueco, base); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); }
  nieve(5.2, 1.7, 7.1, 0.55, 0); mira(foto.luz.t); todo(P.amplia, { pant: [W, H], grano: 0 });
  if (velo < 1) { g.blendFunc(g.ZERO, g.CONSTANT_ALPHA); g.blendColor(0, 0, 0, velo); todo(P.hueco, { ...base, radio: 1 }); }
  siguiente();
}
const siguiente = () => (self.requestAnimationFrame ? requestAnimationFrame(paso) : setTimeout(() => paso(performance.now()), 16));

onmessage = async ({ data }) => {
  if (data.lienzo) {
    try {
      quieta = data.quieta;
      g = data.lienzo.getContext('webgl2', { alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true });
      if (!g) throw Error('sin WebGL2');
      P = { agua: programa(VS_TODO, FS_AGUA), amplia: programa(VS_TODO, FS_AMPLIA), letras: programa(VS_TODO, FS_LETRAS), nieve: programa(VS_NIEVE, FS_NIEVE), luz: programa(VS_TODO, FS_LUZ), hueco: programa(VS_TODO, FS_HUECO), pez: programa(VS_PEZ, FS_PEZ), cana: programa(VS_CANA, FS_CANA) };
      g.pixelStorei(g.UNPACK_ALIGNMENT, 1); geometria(); talla(data.w, data.h, data.dpr);
      const pez = imagen('pez.webp').then((t) => { tex.pez = t; }, () => {}); // sin pez queda la linterna, que ya cuenta la historia
      tex.titulo = await imagen('titulo.webp'); if (quieta) await pez;
      Object.values(P).forEach(lista);
      postMessage('empieza'); siguiente();
    } catch (e) { postMessage('falla: ' + e.message); }
  } else if (data === 'listo') listo = true;
  else if (data === 'prisa') prisa = true;
  else if (data.w && g && !muerta) talla(data.w, data.h, data.dpr);
};
