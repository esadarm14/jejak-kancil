// Langit luar angkasa: kabut bintang yang lembut, dipakai lab Bumi dan lab gerhana.
import { T } from './panggung.js';
import { pola } from './tekstur.js';

export const angkasa = () => {
  const o = new T.Mesh(new T.SphereGeometry(200, 32, 20), new T.ShaderMaterial({ side: T.BackSide, depthWrite: false, uniforms: pola(), vertexShader: 'varying vec3 v;void main(){v=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec3 v;uniform sampler2D uDr;
void main(){vec3 n=normalize(v),w=pow(abs(n),vec3(3.));w/=w.x+w.y+w.z;
#define D(s) (texture2D(uDr,n.zy*s).r*w.x+texture2D(uDr,n.xz*s+.37).r*w.y+texture2D(uDr,n.xy*s+.71).r*w.z)
float a=D(.55),b=D(1.3),p=dot(n,normalize(vec3(.05,.82,-.57))),pita=exp(-p*p*9.);float k=smoothstep(.3,.85,a*.65+b*.35);
vec3 c=vec3(.010,.018,.050)+vec3(.030,.055,.13)*pita*(.35+k)+vec3(.085,.035,.12)*pita*k*k+vec3(.0,.03,.05)*smoothstep(.55,.9,b)*.6;gl_FragColor=vec4(c*.42,1.);
#include <colorspace_fragment>
}` })); o.renderOrder = -2; return o;
};
