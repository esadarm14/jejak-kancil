// Permukaan laut yang hidup, digambar kartu grafis (WebGL). Tanpa WebGL, warna laut dari CSS yang tampil.
import { diamSaja, pantau, saatGerak } from './gerak.js';

const TITIK = 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';
const WARNA = `#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
uniform vec2 r;uniform float t;uniform float atas;uniform float mx;
vec2 h(vec2 p){p=mod(p,97.);p=vec2(dot(p,vec2(12.71,31.17)),dot(p,vec2(26.95,18.33)));return fract(sin(p)*438.545);}
float buih(vec2 p){vec2 n=floor(p),f=fract(p);float a=8.,b=8.;for(int j=-1;j<=1;j++)for(int i=-1;i<=1;i++){vec2 g=vec2(float(i),float(j)),o=.5+.42*sin(t*.7+6.283*h(n+g));vec2 d=g+o-f;float q=dot(d,d);if(q<a){b=a;a=q;}else if(q<b)b=q;}return sqrt(b)-sqrt(a);}
void main(){vec2 u=gl_FragCoord.xy/r;
if(atas>.5){vec2 p=gl_FragCoord.xy/r.x*vec2(7.);p+=.22*sin(p.yx*1.9+t*.4)+.10*sin(p.yx*4.3-t*.6);float e=buih(p+vec2(t*.05,0.)),k=buih(p*.45-vec2(t*.03,t*.02));
vec3 c=mix(vec3(.030,.440,.505),vec3(.045,.525,.580),smoothstep(.0,.7,k));float tb=.5+.5*sin(p.x*1.3+p.y*.9+t*.3);c+=vec3(.10,.17,.16)*smoothstep(.03+.10*tb,.0,e)*(.12+.42*tb);gl_FragColor=vec4(c,1.);return;}
float y=u.y,z=1./(1.05-y);vec2 p=vec2((u.x-.5)*r.x/r.y*z*1.5,z*3.2-t*.10);p+=.17*sin(p.yx*vec2(2.6,1.9)+t*.6)+.08*sin(p.yx*vec2(5.1,4.4)-t*.8);
float jauh=smoothstep(.98,.35,y),e=buih(p*1.5),g=.5+.5*sin(p.y*2.4+sin(p.x*.9+t*.3)*1.2+t*.8);
vec3 c=mix(vec3(.016,.400,.480),vec3(.240,.730,.740),pow(y,1.5));c=mix(c,c*1.13,step(.62,g)*jauh);
c=mix(c,vec3(.75,.94,.91),smoothstep(.02+.10*g,.0,e)*jauh*(.15+.5*g));
float s=abs(u.x-mx)/(.05+.16*(1.-y)),kil=step(.60,.5+.5*sin(p.y*9.+sin(p.x*5.+t)*2.+t*2.2));c=mix(c,vec3(1.,.90,.60),kil*exp(-s*s)*smoothstep(.30,.80,y)*.8);
c=mix(c,vec3(.80,.95,.90),smoothstep(.93,1.,y)*.7);gl_FragColor=vec4(c,1.);}`;

/** Menyalakan laut pada <canvas>. atas = dilihat dari atas (peta), selain itu dari pantai sampai cakrawala. */
export function pasangLaut(kanvas, { atas = false, matahari = 0.5 } = {}) {
  if (!kanvas) return () => {};
  let gl = null; try { gl = kanvas.getContext('webgl', { alpha: false, antialias: false, depth: false, powerPreference: 'low-power' }); } catch { gl = null; }
  const batal = () => { kanvas.remove(); return () => {}; }; if (!gl) return batal();
  const p = gl.createProgram(); for (const [j, s] of [[gl.VERTEX_SHADER, TITIK], [gl.FRAGMENT_SHADER, WARNA]]) { const x = gl.createShader(j); gl.shaderSource(x, s); gl.compileShader(x); gl.attachShader(p, x); }
  gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) return batal();
  gl.useProgram(p); gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const a = gl.getAttribLocation(p, 'a'); gl.enableVertexAttribArray(a); gl.vertexAttribPointer(a, 2, gl.FLOAT, false, 0, 0);
  const U = (n) => gl.getUniformLocation(p, n), ur = U('r'), ut = U('t'); gl.uniform1f(U('atas'), atas ? 1 : 0); gl.uniform1f(U('mx'), matahari);
  let id = 0, lihat = false, lalu = 0, waktu = 20, lama = 0, pelan = 0, skala = 1;
  const gambar = () => { gl.uniform2f(ur, kanvas.width, kanvas.height); gl.uniform1f(ut, waktu); gl.drawArrays(gl.TRIANGLES, 0, 3); };
  const ukur = () => { const w = kanvas.clientWidth, h = kanvas.clientHeight; if (!w || !h) return; const s = Math.min(1, Math.sqrt(420000 / (w * h))) * skala; kanvas.width = Math.max(2, Math.round(w * s)); kanvas.height = Math.max(2, Math.round(h * s)); gl.viewport(0, 0, kanvas.width, kanvas.height); gambar(); };
  const putar = (n) => {
    id = requestAnimationFrame(putar); if (n - lalu < 32) return; const d = Math.min(100, n - lalu); lalu = n; waktu += d / 1000; gambar();
    // Perangkat yang tersendat diberi gambar lebih kecil, lalu dihentikan bila masih berat.
    if (d > 70) { if (++pelan > 24) { pelan = 0; if (skala > 0.4) { skala *= 0.6; ukur(); } else { lama = 1; atur(); } } } else if (pelan) pelan--;
  };
  const atur = () => { const j = lihat && !lama && !diamSaja(); if (j && !id) id = requestAnimationFrame(putar); else if (!j && id) { cancelAnimationFrame(id); id = 0; } };
  const ro = new ResizeObserver(ukur); ro.observe(kanvas); ukur();
  const l1 = pantau(kanvas, (t) => { lihat = t; atur(); }), l2 = saatGerak(atur);
  return () => { lihat = false; atur(); ro.disconnect(); l1(); l2(); gl.getExtension('WEBGL_lose_context')?.loseContext(); };
}
