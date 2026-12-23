import{t as e}from"./Base.astro_astro_type_script_index_0_lang.CvdFWLJY.js";var t=13,n=9,r=e.camino,i=e.puerta,a=r.reduce((e,t,n)=>(e.push(n?e[n-1]+Math.hypot(t[0]-r[n-1][0],t[1]-r[n-1][1]):0),e),[]),o=a[a.length-1],s=e=>{let t=1;for(;t<r.length-1&&a[t]<e;)t++;let n=(e-a[t-1])/(a[t]-a[t-1]),i=r[t-1],o=r[t];return[i[0]+(o[0]-i[0])*n,i[1]+(o[1]-i[1])*n]},c=`
uniform vec3 uOjo, uDer, uArr, uAde; uniform vec2 uProy; uniform vec2 uLuz;
vec4 ver(vec3 p){ vec3 v = p - uOjo; float z = dot(v, uAde); return vec4(dot(v, uDer) * uProy.x, dot(v, uArr) * uProy.y, 0., z); }`,l=`
float h1(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float ru(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(h1(i), h1(i + vec2(1,0)), f.x), mix(h1(i + vec2(0,1)), h1(i + vec2(1,1)), f.x), f.y); }`,u=`#version 300 es
precision highp float;`,d=`${u}
in vec2 a; out vec2 v; void main(){ v = a; gl_Position = vec4(a, 0., 1.); }`,f=`${u}
in vec2 v; out vec4 o;
uniform vec3 uOjo, uDer, uArr, uAde; uniform vec2 uProy; uniform vec2 uLuz; uniform vec4 uPlaza; uniform float uAlto;
${l}
void main(){
  vec3 dir = uAde + uDer * v.x / uProy.x + uArr * v.y / uProy.y;
  vec2 w = uOjo.xy + dir.xy * (uOjo.z / max(-dir.z, .02));
  vec2 u = w / 1.3;
  float px = max(length(dFdx(u)), length(dFdy(u)));
  float hilos = 1. - smoothstep(.2, .5, px), sarga = 1. - smoothstep(.45, 1.15, px);
  // urdimbre índigo, trama cruda: 3 pasan por arriba y 1 por abajo, corrido de a uno
  vec2 c = floor(u), f = fract(u) - .5;
  float m = mod(c.x + c.y, 4.);
  float trama = step(2.5, m);
  float largo = (m + f.y + .5) / 3.;
  vec3 nU = vec3(-f.x * 1.5, -(largo - .5) * -1.1, 1.);
  vec3 nT = vec3(f.x * -.9, -f.y * 1.7, 1.);
  vec3 n = normalize(mix(nU, nT, trama));
  float borde = mix(1. - 3.2 * f.x * f.x, 1. - 3.4 * f.y * f.y, trama) * mix(.72 + .28 * sin(3.14159 * clamp(largo, 0., 1.)), 1., trama);
  float tw = trama > .5 ? u.y * 5. + u.x * 2.2 : u.x * 5. + u.y * 2.2;
  float fibra = .8 + .2 * smoothstep(-.6, .9, sin(tw * 3.14159)) + .3 * (ru(vec2(u.x * 11., u.y * 3.1)) - .5) + .22 * (ru(u * 13.) - .5);
  float veta = ru(vec2(c.x * .9, w.y * .035)) * .6 + ru(vec2(w.x * .11, w.y * .012)) * .4;
  float lavado = ru(w * .0065) * .6 + ru(w * .017 + 7.) * .4;
  vec3 indigo = mix(vec3(.078, .135, .255), vec3(.2, .305, .48), clamp(veta * .62 + lavado * .75 - .3, 0., 1.));
  vec3 crudo = mix(vec3(.5, .54, .6), vec3(.7, .72, .74), lavado);
  float diag = .5 + .5 * cos((u.x + u.y - .5) * 1.5708);
  vec3 lejos = mix(indigo, crudo, .13) * mix(1., .8 + .36 * diag, sarga);
  vec3 L = normalize(vec3(uLuz, .85));
  float d = clamp(dot(n, L), 0., 1.) * 1.28;
  vec3 cerca = mix(indigo * 1.06, crudo, trama * .68) * borde * fibra * d;
  vec3 col = mix(lejos, cerca * 1.28 + indigo * .1, hilos);
  col += vec3(.5, .56, .66) * hilos * smoothstep(.74, .95, ru(vec2(w.x * 3.1 + w.y * 1.7, w.y * 3.4 - w.x * 1.3))) * .11;
  // la plaza: un recorte de jean más claro, cosido encima
  vec2 q = w - uPlaza.xy; float cs = cos(-.205), sn = sin(-.205); q = vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y);
  vec2 e = abs(q) - uPlaza.zw; float sd = length(max(e, 0.)) + min(max(e.x, e.y), 0.) - 3.;
  float fleco = sd + (h1(floor(vec2(q.x + q.y, q.x - q.y) * .8)) - .5) * 2.6;
  float dentro = 1. - smoothstep(-.6, .6, fleco);
  col = mix(col * (1. - .5 * (1. - smoothstep(0., 7., length(max(e + vec2(2., -2.), 0.)) - 3.))), col, dentro);
  col = mix(col, col * 1.9 + vec3(.05, .07, .09), dentro);
  // ondulación suave de la tela
  vec2 g = vec2(ru(w * .008 + vec2(.35, 0.)) - ru(w * .008 - vec2(.35, 0.)), ru(w * .008 + vec2(0., .35)) - ru(w * .008 - vec2(0., .35)));
  col *= 1. + dot(g, uLuz) * .85;
  float lejania = length(w - uOjo.xy) / uAlto;
  col *= mix(1.12, .5, smoothstep(.35, 2.6, lejania)) * (1. - .22 * dot(v, v) * .5);
  o = vec4(pow(col, vec3(.92)), 1.);
}`,p=`${u}
in vec2 v; out vec4 o; uniform float uVelo; uniform vec2 uCaja; ${l}
void main(){
  float y = (1. - v.y) * .5 + uVelo; vec2 q = vec2(v.x * uCaja.x / uCaja.y, y * 2.);
  float nube = ru(q * 1.7 + 3.) * .65 + ru(q * 4.3) * .35 - .5;
  float t = clamp((y - .015) / (.66 + nube * .3), 0., 1.);
  float a = 1. - t * t * t * (t * (t * 6. - 15.) + 10.);
  o = vec4(vec3(52., 49., 47.) / 255., clamp(a + (h1(gl_FragCoord.xy) - .5) / 90. * a * (1. - a) * 4., 0., 1.));
}`,m=`${u}
in vec2 a; in vec4 i0; in vec3 i1; // x, y, ángulo, largo | nace, tipo, azar
uniform float uS, uOnda, uSombra; ${c}
out vec2 p; out float L, W; flat out float tipo, azar;
void main(){
  tipo = i1.y; azar = i1.z;
  float k = tipo > .5 ? clamp((uS - i1.x - 1.6) / i0.w, 0., 1.) : smoothstep(0., 60., uOnda - i1.x);
  L = i0.w * k; W = tipo > .5 ? 2.35 : 1.55;
  float s = uSombra;
  vec2 q = vec2(mix(-W - s * 2.2, L + W + s * 2.2, a.x * .5 + .5), a.y * (W + s * 2.2));
  p = q; float cs = cos(i0.z), sn = sin(i0.z);
  vec2 w = i0.xy + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y) - s * normalize(uLuz) * W * .55;
  gl_Position = k < .02 ? vec4(2., 2., 2., 1.) : ver(vec3(w, 0.));
}`,h=`${u}
in vec2 p; in float L, W; flat in float tipo, azar; out vec4 o; uniform float uSombra; uniform vec2 uLuz; ${l}
void main(){
  float x = clamp(p.x, 0., L); vec2 e = vec2(p.x - x, p.y); float r = length(e);
  if (uSombra > .5) { float s = 1. - smoothstep(W * .55, W + 2.1, r); float hoyo = max(1. - smoothstep(0., W * 1.25, length(p)), 1. - smoothstep(0., W * 1.25, length(p - vec2(L, 0.)))); o = vec4(0., .005, .02, clamp(s * .62 + hoyo * .5, 0., .85)); return; }
  float aa = fwidth(r); float al = 1. - smoothstep(W - aa, W + aa * .5, r); if (al < .01) discard;
  float v = p.y / W, c = sqrt(max(0., 1. - min(1., r * r / (W * W))));
  // dos cabos retorcidos
  float t = p.x * 1.05 + v * 1.5 + azar * 6.; float cabo = abs(sin(t));
  float punta = smoothstep(-W, W * 1.5, p.x) * smoothstep(-W, W * 1.5, L - p.x);
  float fino = 1. - smoothstep(.35, 1.1, fwidth(p.x) * 1.05);
  vec3 col = tipo > .5 ? mix(vec3(.8, .04, .075), vec3(.98, .13, .14), azar) : mix(vec3(.72, .4, .11), vec3(.92, .58, .21), azar);
  float pelo = .88 + .24 * h1(floor(vec2(t * 7., v * 6. + p.x * 2.)));
  float luz = .42 + .66 * c + .16 * v * uLuz.y;
  luz *= mix(1., (.52 + .56 * pow(cabo, .6)) * pelo, fino) * (.6 + .4 * punta);
  col = col * luz + vec3(1., .86, .7) * pow(c, 9.) * pow(cabo, 5.) * .2 * fino;
  o = vec4(col, al);
}`,g=`${u}
in vec2 a; in vec4 i0; ${c} out vec2 p; out vec2 w; flat out float L;
void main(){ vec2 d = i0.zw - i0.xy; L = length(d); d /= max(L, .001); p = vec2(mix(-1.4, L + 1.4, a.x * .5 + .5), a.y * 1.9); w = i0.xy + d * p.x + vec2(-d.y, d.x) * p.y; gl_Position = ver(vec3(w, 0.)); }`,_=`${u}
in vec2 p; in vec2 w; flat in float L; out vec4 o; uniform float uOnda; ${l}
void main(){
  float r = length(vec2(p.x - clamp(p.x, 0., L), p.y));
  vec2 c = floor(w / 1.3); float m = mod(c.x + c.y, 4.); // la tiza agarra en lo alto de la sarga
  float px = fwidth(w.x) + fwidth(w.y), g = mix(.62, (.5 + .4 * step(m, 1.5)) * smoothstep(.12, .8, ru(w * 3.1) * .6 + ru(w * 7.3) * .5), 1. - smoothstep(.4, 1.2, px));
  float al = (1. - smoothstep(.8, 1.9, r)) * g * (.55 + .6 * ru(w * .11));
  o = vec4(.88, .91, .95, al * .62 * (1. - .75 * smoothstep(0., 80., uOnda - length(w))));
}`,v=`${u}
in vec2 a; in vec4 i0; in vec4 i1; in vec4 i2; // centro, ángulo, nace | medio ancho, medio alto, -, - | recorte uv
uniform vec3 uLev; ${c} out vec2 uv; out vec2 p; flat out float nace; flat out vec2 lado;
void main(){ vec2 q = a * i1.xy * (1. + uLev.x * .55); p = a * i1.xy; float cs = cos(i0.z), sn = sin(i0.z); uv = mix(i2.xy, i2.zw, vec2(a.x, -a.y) * .5 + .5); nace = i0.w; lado = i1.xy;
  gl_Position = ver(vec3(i0.xy + vec2(cs * q.x - sn * q.y, sn * q.x + cs * q.y) - uLev.yz, 0.)); }`,y=`${u}
in vec2 uv; in vec2 p; flat in float nace; flat in vec2 lado; out vec4 o; uniform sampler2D uT; uniform float uOnda, uSombra; uniform vec2 uLuz; ${l}
void main(){
  float m = texture(uT, uv).r;
  float cosido = smoothstep(0., 50., uOnda - nace);
  if (uSombra > .5) { o = vec4(0., .005, .02, smoothstep(.15, .6, m) * .6 * cosido); return; }
  vec2 e = 1.2 / vec2(textureSize(uT, 0));
  vec2 g = vec2(texture(uT, uv + vec2(e.x, 0.)).r - texture(uT, uv - vec2(e.x, 0.)).r, texture(uT, uv - vec2(0., e.y)).r - texture(uT, uv + vec2(0., e.y)).r);
  float px = fwidth(p.x) + fwidth(p.y), fino = 1. - smoothstep(.25, .8, px);
  float raso = mix(.92, .74 + .3 * pow(abs(sin(p.x * 3.6 + p.y * 1.1)), .7), fino);
  vec3 hilo = vec3(.95, .93, .88) * raso * (1. + dot(g, uLuz) * -.55);
  float grano = mix(.6, .15 + .95 * smoothstep(.15, .8, ru(p * 3.1) * .6 + ru(p * 7.3) * .5), fino);
  float al = smoothstep(.42, .58, m);
  o = mix(vec4(.88, .91, .95, al * grano * .75), vec4(hilo, al), cosido);
}`,b=`${u}
in vec2 uv; in vec2 p; flat in float nace; flat in vec2 lado; out vec4 o; uniform sampler2D uT; uniform float uSombra, uFuerza; uniform vec2 uLuz; ${l}
void main(){
  if (uSombra > .5) { float s = 0.; for (int i = 0; i < 9; i++) s += textureLod(uT, uv + (vec2(i % 3, i / 3) - 1.) * .012 * (1. + uFuerza * 2.), 2.).a; o = vec4(0., .005, .02, s / 9. * .7 * (1. - uFuerza * .5)); return; }
  vec4 c = texture(uT, uv); if (c.a < .02) discard; c.rgb /= c.a;
  vec2 e = 2.2 / vec2(textureSize(uT, 0));
  float al = textureLod(uT, uv + vec2(e.x, 0.), 1.).a - textureLod(uT, uv - vec2(e.x, 0.), 1.).a, av = textureLod(uT, uv - vec2(0., e.y), 1.).a - textureLod(uT, uv + vec2(0., e.y), 1.).a;
  float lum = dot(c.rgb, vec3(.3, .6, .1)), claro = smoothstep(.4, .7, lum);
  float px = fwidth(p.x) + fwidth(p.y), fino = 1. - smoothstep(.2, .62, px);
  float f = mix(p.x * .5 + p.y * 5., p.x * 5. - p.y * .8, claro);
  float raso = .5 + .5 * sin(f) * (.8 + .4 * h1(floor(vec2(f / 6.283, 1.))));
  vec3 col = c.rgb * mix(1., .8 + .24 * raso, fino) + (1. - claro) * raso * .07 * fino + (1. - claro) * .015;
  col *= 1. - dot(vec2(al, av), uLuz) * .5;
  o = vec4(col, c.a) ;
}`,x=`${u}
in vec2 uv; in vec2 p; flat in float nace; flat in vec2 lado; out vec4 o; uniform float uSombra, uFuerza; uniform vec2 uLuz; ${l}
void main(){
  float R = lado.x * .8, r = length(p) / R, aa = fwidth(r);
  if (uSombra > .5) { o = vec4(0., .005, .02, (1. - smoothstep(.8, 1.22 + uFuerza * .1, r)) * .7); return; }
  float al = 1. - smoothstep(1. - aa, 1. + aa * .3, r); if (al < .01) discard;
  vec2 n = p / max(length(p), .001); float aro = smoothstep(.98, .86, r) - smoothstep(.74, .66, r);
  float pend = (smoothstep(.84, 1., r) * 1. - smoothstep(.62, .72, r) * (1. - smoothstep(.74, .84, r)) * .9);
  float luz = .86 + dot(n * pend, uLuz) * .62 + aro * .07;
  vec2 q = abs(p / R); float hoyo = length(q - .2) ;
  vec3 col = vec3(.84, .055, .1) * luz;
  col += vec3(1., .75, .7) * smoothstep(.26, 0., length(p / R - normalize(uLuz) * .8)) * .5;
  col = mix(col, vec3(.12, .0, .015), 1. - smoothstep(.085, .085 + aa * 1.5, hoyo));
  // hilo en cruz
  vec2 z = p / R; float a1 = abs(z.x - z.y) * .7071, a2 = abs(z.x + z.y) * .7071, len = length(z);
  float cr = min(a1, a2); float hi = (1. - smoothstep(.052, .052 + aa * 1.4, cr)) * step(len, .29);
  col = mix(col, vec3(.96, .92, .85) * (.7 + .3 * sqrt(max(0., 1. - pow(cr / .055, 2.)))), hi);
  o = vec4(col, al);
}`,S=`${u}
in vec2 a; uniform vec4 uAg; uniform float uSombra, uLevanta; ${c} out vec2 p; flat out float L;
void main(){ vec2 d = uAg.zw - uAg.xy; L = length(d); d /= L; p = vec2(mix(-3., L + 2., a.x * .5 + .5), a.y * 3.6);
  vec2 w = uAg.xy + d * p.x + vec2(-d.y, d.x) * p.y - uSombra * normalize(uLuz) * (1.5 + uLevanta * 26.); gl_Position = ver(vec3(w, 0.)); }`,C=`${u}
in vec2 p; flat in float L; out vec4 o; uniform float uSombra, uLevanta, uOjoS, uVer; uniform vec2 uLuz;
void main(){
  float k = clamp(p.x / L, 0., 1.);
  float an = 1.62 * smoothstep(-.02, .05, k) * (1. - smoothstep(.55, 1., k) * .93) * (p.x < 0. || p.x > L ? 0. : 1.);
  float r = abs(p.y) / max(an, .001), aa = fwidth(p.y);
  float s = mod(uOjoS + p.x, ${t}.); float dentro = uLevanta > .02 ? 0. : smoothstep(${n}.0 - .3, ${n}.0, s) * (1. - smoothstep(${t}.0 - .3, ${t}.0, s));
  dentro *= step(6., p.x);
  if (uSombra > .5) { o = vec4(0., .005, .02, (1. - smoothstep(an * .5, an + 1.3 + uLevanta * 2., abs(p.y))) * step(0., p.x) * step(p.x, L) * .6 * (1. - dentro) * uVer); return; }
  float al = (1. - smoothstep(an - aa, an + aa * .4, abs(p.y))) * (1. - dentro); if (al < .01) discard;
  float v = p.y / an, c = sqrt(max(0., 1. - v * v));
  float br = pow(max(0., 1. - abs(v - .32)), 7.) * 1.1 + pow(max(0., 1. - abs(v + .55)), 12.) * .35;
  vec3 col = mix(vec3(.2, .22, .26), vec3(.78, .8, .84), c * .75) + br * vec3(1., .98, .94) * .6;
  float ojo = length(vec2(max(abs(p.x - 3.4) - 1.5, 0.), p.y)); col = mix(vec3(.05, .06, .1), col, smoothstep(.5, .5 + aa * 1.5, ojo));
  float cer = min(abs(s - ${n}.0), min(s, ${t}. - s)); col *= .5 + .5 * smoothstep(0., 1.6, cer + step(p.x, 6.) * 3.);
  o = vec4(col, al * uVer);
}`,ee=`${u}
in vec2 a; uniform vec2 uC[4]; uniform float uSombra; ${c} out float v; out float l;
void main(){ float t = a.x, m = 1. - t; vec2 q = m*m*m*uC[0] + 3.*m*m*t*uC[1] + 3.*m*t*t*uC[2] + t*t*t*uC[3];
  vec2 d = normalize(3.*m*m*(uC[1]-uC[0]) + 6.*m*t*(uC[2]-uC[1]) + 3.*t*t*(uC[3]-uC[2]) + 1e-4); v = a.y; l = t * 30.;
  gl_Position = ver(vec3(q + vec2(-d.y, d.x) * a.y * (1.15 * (1. - .5 * smoothstep(.86, 1., t)) + uSombra * 1.1) - uSombra * normalize(uLuz) * 2.2, 0.)); }`,w=`${u}
in float v, l; out vec4 o; uniform float uSombra, uVer;
void main(){ if (uSombra > .5) { o = vec4(0., .005, .02, (1. - smoothstep(.2, 1., abs(v))) * .5 * uVer); return; } float c = sqrt(max(0., 1. - v * v)); o = vec4(vec3(.92, .09, .11) * (.45 + .6 * c) * (.72 + .34 * pow(abs(sin(l * 1.5 + v * 1.4)), .6)), smoothstep(0., .25, c) * uVer); }`;function T(r,a,c){let l=r.getContext(`webgl2`,{antialias:!0,alpha:!1,powerPreference:`high-performance`});if(!l)return null;let u=(e,t)=>{let n=l.createShader(e);return l.shaderSource(n,t),l.compileShader(n),n},T=(e,t)=>{let n=l.createProgram();if(l.attachShader(n,u(l.VERTEX_SHADER,e)),l.attachShader(n,u(l.FRAGMENT_SHADER,t)),[`a`,`i0`,`i1`,`i2`].forEach((e,t)=>l.bindAttribLocation(n,t,e)),l.linkProgram(n),!l.getProgramParameter(n,l.LINK_STATUS))throw Error(l.getShaderInfoLog(l.getAttachedShaders(n)[0])||l.getShaderInfoLog(l.getAttachedShaders(n)[1])||l.getProgramInfoLog(n)||`shader`);let r={};for(let e=0;e<l.getProgramParameter(n,l.ACTIVE_UNIFORMS);e++){let t=l.getActiveUniform(n,e).name;r[t.replace(`[0]`,``)]=l.getUniformLocation(n,t)}return{p:n,u:r}},E=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,E),l.bufferData(l.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),l.STATIC_DRAW);let D=(e,t,n=E)=>{let r=l.createVertexArray();l.bindVertexArray(r),l.bindBuffer(l.ARRAY_BUFFER,n),l.enableVertexAttribArray(0),l.vertexAttribPointer(0,2,l.FLOAT,!1,0,0);let i=t.reduce((e,t)=>e+t,0);if(e){l.bindBuffer(l.ARRAY_BUFFER,l.createBuffer()),l.bufferData(l.ARRAY_BUFFER,new Float32Array(e),l.STATIC_DRAW);let n=0;t.forEach((e,t)=>{l.enableVertexAttribArray(t+1),l.vertexAttribPointer(t+1,e,l.FLOAT,!1,i*4,n*4),l.vertexAttribDivisor(t+1,1),n+=e})}return{vao:r,n:e?e.length/i:0}},O=7,k=()=>(O=O*16807%0x7fffffff)/0x7fffffff,A=[],j=[],M=(e,r,i)=>{let a=2;for(let o=1;o<e.length;o++){let[s,c]=[e[o-1],e[o]],l=Math.hypot(c[0]-s[0],c[1]-s[1]);if(l<.5)continue;let u=(c[0]-s[0])/l,d=(c[1]-s[1])/l,f=a;for(;f+n*.6<l;f+=t){let e=[s[0]+u*f-d*r,s[1]+d*f+u*r];A.push(e[0],e[1],Math.atan2(d,u)+(k()-.5)*.05,Math.min(n,l-f)-1.6+k()*.7,i(e)+k()*26,0,k())}a=Math.max(0,f-l)}},N=e=>Math.hypot(e[0]-i[0],e[1]-i[1]);for(let t of e.calles){for(let e=1;e<t.p.length;e++)j.push(...t.p[e-1],...t.p[e]);t.a?(M(t.p,3.1,N),M(t.p,-3.1,N)):M(t.p,0,N)}let P=e.plaza,F=e=>[Math.min(...P.map(t=>t[e])),Math.max(...P.map(t=>t[e]))],[te,ne]=F(0),[re,ie]=F(1),I=[(te+ne)/2,(re+ie)/2],L=[50,50];{let e=Math.cos(.205),t=Math.sin(.205);M([[-1,-1],[1,-1],[1,1],[-1,1],[-1,-1]].map(([n,r])=>{let i=n*(L[0]-4),a=r*(L[1]-4);return[I[0]+i*e-a*t,I[1]+i*t+a*e]}),0,()=>-400)}let R=D(A,[4,3]),z=[];for(let e=0;e<o-5;e+=t){let t=s(e+1.6),r=s(Math.min(o,e+n-1.6));z.push(t[0],t[1],Math.atan2(r[1]-t[1],r[0]-t[0]),Math.hypot(r[0]-t[0],r[1]-t[1]),e,1,k())}let ae=D(z,[4,3]),oe=D(j,[4]),B=document.createElement(`canvas`);B.width=2048,B.height=1152;let V=B.getContext(`2d`);V.fillStyle=`#000`,V.fillRect(0,0,2048,1152),V.fillStyle=`#fff`,V.font=`800 88px Archivo, Arial`,V.textBaseline=`middle`;let H=[],U=new Map,W=8,G=0,K=17/88,q=(e,t,n,r,i,a=1)=>{if(!U.has(e)){let t=Math.ceil(V.measureText(e).width)+20;W+t>2040&&(W=8,G+=128),V.fillText(e,W+10,G+64+4),U.set(e,[W,G,t]),W+=t+8}let[o,s,c]=U.get(e),l=r;l>Math.PI/2&&(l-=Math.PI),l<-Math.PI/2&&(l+=Math.PI);let u=t-Math.sin(l)*i,d=n+Math.cos(l)*i;H.push(u,d,l,N([u,d])+20,c*K*a/2,128*K*a/2,0,0,o/2048,s/1152,(o+c)/2048,(s+128)/1152)};for(let t of e.nombres)q(t.t,t.x,t.y,t.g,14);q(`Plaza`,I[0]-3,I[1]+12,.205,0,1.15),q(`Pringles`,I[0]+2,I[1]-12,.205,0,1.15);let se=D(H,[4,4,4]),J=e=>{let t=l.createTexture();l.bindTexture(l.TEXTURE_2D,t),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!0),l.texImage2D(l.TEXTURE_2D,0,l.RGBA,l.RGBA,l.UNSIGNED_BYTE,e),l.generateMipmap(l.TEXTURE_2D),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR_MIPMAP_LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE);let n=l.getExtension(`EXT_texture_filter_anisotropic`);return n&&l.texParameterf(l.TEXTURE_2D,n.TEXTURE_MAX_ANISOTROPY_EXT,4),t},ce=J(B),le=J(a),Y=112*a.height/a.width,ue=D([i[0]+6,i[1]+34+Y,.05,0,112,Y,0,0,0,0,1,1],[4,4,4]),de=D([i[0],i[1],.3,0,21,21,0,0,0,0,1,1],[4,4,4]),X=D(null,[]),Z=l.createBuffer();l.bindBuffer(l.ARRAY_BUFFER,Z),l.bufferData(l.ARRAY_BUFFER,new Float32Array(Array.from({length:50},(e,t)=>[Math.floor(t/2)/24,t%2?1:-1]).flat()),l.STATIC_DRAW);let et=D(null,[],Z),Q={tela:T(d,f),velo:T(d,p),pun:T(m,h),tiza:T(g,_),letras:T(v,y),parche:T(v,b),boton:T(v,x),aguja:T(S,C),cabo:T(ee,w)};l.enable(l.BLEND);let $=e=>{e.preventDefault(),c()};return r.addEventListener(`webglcontextlost`,$),{dibujar:(e,i)=>{l.viewport(0,0,r.width,r.height);let a=r.width/r.height,c=1/Math.tan(15*Math.PI/180),u=e.alto/2*c,d=Math.cos(e.gira),f=Math.sin(e.gira),p=Math.cos(e.inclina),m=Math.sin(e.inclina),h=[m*-f,m*d,-p],g=[p*-f,p*d,m],_=[d,f,0],v=[e.x-h[0]*u,e.y-h[1]*u,-h[2]*u],y=(t,n={})=>{l.useProgram(t.p);for(let[r,i]of Object.entries({uOjo:v,uDer:_,uArr:g,uAde:h,uProy:[c/a,c],uLuz:e.luz,uS:e.s,uOnda:e.onda,uSombra:0,...n})){let e=t.u[r];e&&(typeof i==`number`?l.uniform1f(e,i):r===`uC`||i.length===2?l.uniform2fv(e,i):i.length===3?l.uniform3fv(e,i):l.uniform4fv(e,i))}},b=e=>{l.bindVertexArray(e.vao),l.drawArraysInstanced(l.TRIANGLE_STRIP,0,4,e.n)};l.disable(l.BLEND),y(Q.tela,{uPlaza:[I[0],I[1],L[0]-3,L[1]-3],uAlto:e.alto}),l.bindVertexArray(X.vao),l.drawArrays(l.TRIANGLE_STRIP,0,4),l.enable(l.BLEND),l.blendFunc(l.SRC_ALPHA,l.ONE_MINUS_SRC_ALPHA),y(Q.tiza),b(oe);let x=(e,t,n={},r={})=>{y(e,{...n,...r,uSombra:1}),b(t),y(e,n),b(t)};x(Q.pun,R),l.bindTexture(l.TEXTURE_2D,ce);let S=Math.hypot(...e.luz),C=t=>[0,e.luz[0]/S*t,e.luz[1]/S*t];if(x(Q.letras,se,{uLev:[0,0,0]},{uLev:C(1.1)}),x(Q.pun,ae),e.aguja>.001){let r=1-e.aguja,a=Math.min(e.s,o-1),c=s(a),u=s(a+42),d=Math.hypot(u[0]-c[0],u[1]-c[1]),f=(u[0]-c[0])/d,p=(u[1]-c[1])/d,m=c[0]+f*r*50-p*r*30,h=c[1]+p*r*50+f*r*30,g=1-Math.max(0,r-.6)/.4,_={uAg:[m,h,m+f*42,h+p*42],uLevanta:r,uOjoS:a,uVer:g},v=s(Math.max(-13,Math.floor(a/t)*t-t)+n-1),b=9+Math.sin(i*.9)*1.6,x={uC:[...v,v[0]+f*13-p*b*2.1,v[1]+p*13+f*b*2.1,m-f*34-p*b*2.6,h-p*34+f*b*2.6,m+f*3.4,h+p*3.4],uVer:g*Math.min(1,e.aguja*3)},S=e=>{y(Q.cabo,e),l.bindVertexArray(et.vao),l.drawArrays(l.TRIANGLE_STRIP,0,50)};l.bindVertexArray(X.vao),y(Q.aguja,{..._,uSombra:1}),l.drawArrays(l.TRIANGLE_STRIP,0,4),S({...x,uSombra:1}),l.bindVertexArray(X.vao),y(Q.aguja,_),l.drawArrays(l.TRIANGLE_STRIP,0,4),S(x)}if(e.boton>.001){let t=1-e.boton;x(Q.boton,de,{uLev:[t*1.6,0,0],uFuerza:t},{uLev:C(3+t*40)})}if(e.parche>.001){let t=1-e.parche;l.bindTexture(l.TEXTURE_2D,le),x(Q.parche,ue,{uLev:[t*1.5,0,0],uFuerza:t},{uLev:[t*1.5,C(4+t*70)[1],C(4+t*70)[2]]})}e.velo<.85&&(y(Q.velo,{uVelo:e.velo,uCaja:[r.width,r.height]}),l.bindVertexArray(X.vao),l.drawArrays(l.TRIANGLE_STRIP,0,4))},tamano:(e=2)=>{let t=Math.round(r.clientWidth*e),n=Math.round(r.clientHeight*e);(r.width!==t||r.height!==n)&&(r.width=t,r.height=n)},largo:o,punto:s,soltar(){r.removeEventListener(`webglcontextlost`,$),l.getExtension(`WEBGL_lose_context`)?.loseContext()}}}async function E(e,t=1400){let n=e.cloneNode(!0),r=n.querySelector(`.lg-hat`);r&&(document.documentElement.classList.contains(`navidad`)?r.style.display=`block`:r.remove()),n.querySelectorAll(`[transform],[style]`).forEach(e=>{e!==r&&(e.removeAttribute(`transform`),e.removeAttribute(`style`))}),n.removeAttribute(`class`),n.setAttribute(`xmlns`,`http://www.w3.org/2000/svg`);let i=e.viewBox.baseVal,a=Math.round(t*(i.height+48)/(i.width+48));n.setAttribute(`viewBox`,`${i.x-24} ${i.y-24} ${i.width+48} ${i.height+48}`),n.setAttribute(`width`,String(t)),n.setAttribute(`height`,String(a));let o=new Image;o.src=`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(n))}`,await o.decode();let s=document.createElement(`canvas`);return s.width=t,s.height=a,s.getContext(`2d`).drawImage(o,0,0,t,a),s}export{T as crearEscena,E as logoBordado,s as puntoEn};