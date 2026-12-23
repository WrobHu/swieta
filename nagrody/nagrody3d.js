/* Nagrody 3D: obracane modele nagród. Jeden wspólny kontekst WebGL2 rysuje wszystkie widoki.
   Użycie:  var v = Nagrody3D.pokaz(element, 'milka');   v.zmien('reeses');   v.usun();
   Bez WebGL2 (albo gdy tekstura się nie wczyta) w elemencie zostaje zwykły obrazek z cieniem 3D. */
var Nagrody3D = (function () {
  'use strict';
  var LISTA = {
    grinch: {
        nazwa: "The Grinch, laska cukrowa",
        typ: "pudelko",
        w: 0.4681,
        h: 1,
        d: 0.125,
        bok: [
            0.03,
            0.36
        ],
        polysk: 0.8
    },
    baileys: {
        nazwa: "Baileys Creams",
        typ: "pudelko",
        w: 1,
        h: 0.3719,
        d: 0.21,
        polysk: 0.8
    },
    milka: {
        nazwa: "Milka Nussini 5×",
        typ: "torebka",
        w: 1,
        h: 0.5783,
        d: 0.13,
        polysk: 1
    },
    mms: {
        nazwa: "M&M’s Peanut",
        typ: "torebka",
        w: 0.6645,
        h: 1,
        d: 0.24,
        polysk: 1
    },
    reeses: {
        nazwa: "Reese’s Big Cup King Size",
        typ: "torebka",
        w: 1,
        h: 0.4722,
        d: 0.16,
        polysk: 1
    },
    biscoff: {
        nazwa: "Lotus Biscoff Vanilla",
        typ: "torebka",
        w: 1,
        h: 0.2644,
        d: 0.2,
        skos: 14,
        polysk: 0.8
    },
    smarties: {
        nazwa: "Smarties 3×",
        typ: "rurki",
        os: "y",
        ile: 3,
        s: 0.16,
        w: 0.8314,
        h: 1,
        polysk: 0.9
    },
    /* jedna rurka wyjęta z trójpaku: ta sama tekstura, tylko środkowa jej część */
    rurka: {
        nazwa: "Smarties, jedna rurka",
        typ: "rurki",
        tex: "smarties",
        os: "y",
        ile: 1,
        z: 3,
        od: 1,
        s: 0.16,
        w: 0.2771,
        h: 1,
        polysk: 0.9
    },
    lentilky: {
        nazwa: "Lentilky",
        typ: "rurki",
        os: "x",
        ile: 1,
        s: 0.101,
        w: 1,
        h: 0.175,
        skos: 20,
        polysk: 0.9
    }
};
  var WYS = {"milka":{"gw":72,"gh":42,"h":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwgCAAAAAAAAAAAAAAICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABhweBgAAAAAAAAAAAAANICIuNjQrKCkqKywsLCsdFRUVFRUVFRUVFRUWFhYWFhYWFhYWFhYcHSEZFRUVFSIsLSwsKysuOT07ODtFMAkAAAAAAAAAAAAAF0hebnl+f4GFiIqMjY6MfHNzc3R0dXV1dnZ2dnd3d3d3d3d3dnZ3fn6CeXR0c3SCjY6NjIqIh4iGgXpxYz0LAAAAAAAAAAAAABxbeYqWnqSprbCztre5ubi4uLm6uru8vL29vb2+vr6+vr6+vr29vb29vbu6ubm4ubm5t7WzsK2qpZ+WiXVHDQAAAAAAAAAAAAAgZ4mcqLK5vsLGyczOz9DR0tPT1NXV1tbX19fY2NjY2NjY2NjY19fX1tbV1NPT0tHQz83LycbCvrixp5iCTw4AAAAAAAAAAAAAI3CUqLW/xszR1Nfa3N3f4OHi4uPk5OXl5ubm5+fn5+fn5+fn5ubm5uXl5OPj4uHg393c2dfU0MvFvbOjjFUPAAAAAAAAAAAAACV3nLG/ydDW2t7h4+Xn6Onq6+zt7e7u7+/v7/Dw8PDw8PDw8O/v7+/u7u3t7Ovq6ejn5ePg3dnVz8a8rJNaEAAAAAAAAAAAAAAnfKO4xtDX3eHl6Ors7e/w8fLy8/P09PT19fX19fb29vb29fX19fX19PTz8/Lx8fDv7ezq5+Tg3NbOwrOZXhEAAAAAAAAAAAAAKICovszW3eLn6u3v8fLz9PX29vf3+Pj4+fn5+fn5+fn5+fn5+fn5+Pj49/f29vX08/Lw7uzp5uHb08i4nmERAAAAAAAAAAAAACmErMLQ2uHn6+7w8vT19vf4+fn6+vr7+/v7+/v7/Pz8/Pz7+/v7+/v7+vr6+fn49/b19PLw7erl39jNvKJkEgAAAAAAAAAAAAAqh7DG1N7l6u7x8/X3+Pn5+vv7+/z8/Pz9/f39/f39/f39/f39/f38/Pz8+/v7+vn49/b18/Dt6ePb0MCmZhIAAAAAAAAAAAAAK4qzydfh5+zw8/X3+Pn6+/z8/P39/f39/v7+/v7+/v7+/v7+/v7+/f39/f38/Pv7+vn49/Xy7+vm3tPDqWgTAAAAAAAAAAAAACyMtcvZ4+ru8vX3+Pr7+/z9/f39/v7+/v7+/v7+/v7+/v7+/v7+/v7+/v79/f38/Pv6+fj29PHt6ODWxqtpEwAAAAAAAAAAAAAtjrfO2+Xr8PT2+Pr7/Pz9/f7+/v7+/v7////////////////////+/v7+/v7+/f38+/v5+Pbz7+ri2MitaxMAAAAAAAAAAAAALY+5z93m7fH19/n6+/z9/f7+/v7+/////////////////////////////v7+/v79/fz7+vn39PDr5NnJr2wTAAAAAAAAAAAAAC2Qu9He6O7y9vj6+/z9/f7+/v7//////////////////////////////////v7+/v39/Pv59/Xx7OXby7BtFAAAAAAAAAAAAAAukbzS3+jv8/b5+vz8/f7+/v7////////////////////////////////////+/v7+/fz7+vj28u3m3MyxbhQAAAAAAAAAAAAALpK90+Dp7/T3+fv8/f3+/v7///////////////////////////////////////7+/v39/Pr59vPu593Nsm4UAAAAAAAAAAAAAC6TvdPh6vD09/n7/P3+/v7////////////////////////////////////////+/v79/fz7+fbz7ufdzbNvFAAAAAAAAAAAAAAuk77T4erw9Pf6+/z9/v7+//////////////////////////////////////////7+/v38+/n38+/o3s6zbxQAAAAAAAAAAAAALpO+1OHq8PT3+vv8/f7+/v/////////////////////////////////////////+/v79/Pv59/Pv6N7Os28UAAAAAAAAAAAAAC6TvtTh6vD09/r7/P3+/v7//////////////////////////////////////////v7+/fz7+ffz7+jezrNvFAAAAAAAAAAAAAAuk73T4erw9Pf5+/z9/v7+//////////////////////////////////////////7+/v38+/n38+7o3c6zbxQAAAAAAAAAAAAALpK90+Dp7/T3+fv8/f3+/v7///////////////////////////////////////7+/v39/Pv59vPu593Ns28UAAAAAAAAAAAAAC6SvNLf6e/z9vn6/P39/v7+/v/////////////////////////////////////+/v79/Pv6+Pby7ebczLJuFAAAAAAAAAAAAAAukbvR3uju8vb4+vv8/f3+/v7+///////////////////////////////////+/v79/fz7+vj18u3m28uxbRQAAAAAAAAAAAAALY+5z93m7fL19/n7/Pz9/f7+/v7///////////////////////////////7+/v79/fz8+/n39PHs5drKsG0UAAAAAAAAAAAAAC2OuM7c5ezw9Pb4+vv8/P39/v7+/v7+/////////////////////////v7+/v79/f38+/r49vPw6uPZya5rEwAAAAAAAAAAAAAsjLbM2uPq7/L19/n6+/z8/f39/v7+/v7+/v7+/v////////7+/v7+/v7+/v79/fz8+/r59/Xy7unh18esahMAAAAAAAAAAAAAK4qzydfh6O3w8/b3+fr7+/z8/f39/f7+/v7+/v7+/v7+/v7+/v7+/v79/f39/Pz7+/r59/bz8Ozn39TEqmkTAAAAAAAAAAAAACqHsMbU3uXq7vHz9ff4+fr6+/v8/Pz9/f39/f39/f39/f39/f39/f39/fz8/Pv7+vn49/b08e7q5N3SwqdnEgAAAAAAAAAAAAAphKzC0Nrh5+vu8fP09vf4+fn6+vv7+/v8/Pz8/Pz8/Pz8/Pz8/Pz8+/v7+/r6+fj39vXz8e/r5+HZzr6kZRIAAAAAAAAAAAAAKIGovszW3ePn6u3v8fP09fb39/j4+fn5+fr6+vr6+vr6+vr6+vr6+vn5+fj49/f29fTy8O7r6OPd1cq6oGIRAAAAAAAAAAAAACd8o7jG0Njd4uXo6+3u8PHy8/T09fX29vb29/f39/f39/f39/f39/f29vb19fTz8vHw7uzq5+Pf2NDFtZxfEQAAAAAAAAAAAAAld5yxv8nQ1tve4uTm6Orr7O3u7+/w8PHx8fLy8vLy8vLy8vLy8vLy8vHx8PDv7u3s6unn5OHd2NLKv6+WWxAAAAAAAAAAAAAAI3CTp7W/xszR1djb3d/h4uTl5ubn6Ojp6erq6urq6+vr6+vr6+vr6+rq6uno5+bl5OPh39zZ1dDKwrenj1cPAAAAAAAAAAAAACBmh5qnsbi+w8fKzc/R09XW19jZ2tvc3N3d3d7e3t7e3t7e39/f39/f397e3dzb2tjX1dPRzsrFv7esnYZRDgAAAAAAAAAAAAAcWneIk5yjqK2xtLe5vL2/wMLDxMXFxsfHyMjIyMnJycnJycrKy8zNzc3MzMvKycjGxcPCwL25ta+nnY96Sg0AAAAAAAAAAAAAFURaZ3B3fIGFiIuNj5GTlJaXmJmampubnJydnZ2dnZ6enp6eoKOpq6ysq6uqqainpqWkpaWjn5uWj4Z6aD8LAAAAAAAAAAAAAAYVHCAjJScoKSssLC0uLi8vMDAwMTExMTEyMjIyMjIyMjIyMjM9TVBQUFBQT09OTk1NUV5kZGJfW1dRSj4mBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMNEhIRERAPDg0LBwEAAAAAAA=="},"reeses":{"gw":72,"gh":34,"h":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgkEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcmMCkkJicpKiolJi0uLi4uJxkVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFBQUFBQTExMSEhEQDxAVDwMAAAAAAAAAAAAAAAAAAAALO19sc3l/g4aIhIeQkpOUk4t7dnZ2dnZ2dnZ2dnZ2dnZ2dXV1dHRzc3JxcG9ubGpoZmNfW1VRTTIJAAAAAAAAAAAAAAAAAAAADUh2ipafpqyws7a5vL6/wMC/vr29vb6+vr6+vr6+vr6+vr29vLy7urq4t7a0srCtqqainJWNgW5DDAAAAAAAAAAAAAAAAAAAAA5RhZyqtLzCx8vO0NPV1tfY2NjY2NnZ2dnZ2tra2trZ2dnZ2NjX19bV1NPRz83LyMXBvLaupJaATg4AAAAAAAAAAAAAAAAAAAAPV5Cot8LK0NXZ3N/h4+Tl5ubn5+jo6Ojp6enp6enp6eno6Ojn5+bl5eTi4eDe29nV0s3GvrOkjFUPAAAAAAAAAAAAAAAAAAAAEFyYscHM1Nrf4+bo6uzt7u/w8PDx8fHy8vLy8vLy8vLy8vHx8fDw7+7t7Ovq6Obj4NzY0cm+rpVbEAAAAAAAAAAAAAAAAAAAABFgnrjI09vh5uns7/Dy8/T19fb29/f39/f4+Pj4+Pj49/f39/b29vX09PPy8O/t6+jk39nRxracXxEAAAAAAAAAAAAAAAAAAAASY6O9zdnh5uvu8fP19vf4+Pn5+vr6+vv7+/v7+/v7+/v7+/r6+vn5+Pj39vX08vDt6uXf18y7oWIRAAAAAAAAAAAAAAAAAAAAEmamwdLd5erv8vT29/n6+vv7/Pz8/P39/f39/f39/f39/f38/Pz8+/v6+vn49/Xz8e3p49vQwKVlEgAAAAAAAAAAAAAAAAAAABJoqcTV4Ojt8fT2+Pn6+/z8/f39/f7+/v7+/v7+/v7+/v7+/v79/f39/Pz7+vn49vPw7Off1MOoZxIAAAAAAAAAAAAAAAAAAAATaazH1+Lq7/P2+Pr7/Pz9/f7+/v7+/v7////////////+/v7+/v7+/v39/Pv6+fj18u7p4dbGq2kTAAAAAAAAAAAAAAAAAAAAE2quydnk6/H09/n7/P39/v7+/v/////////////////////////+/v7+/f38+/r59/Tw6+PYyK1qEwAAAAAAAAAAAAAAAAAAABNrr8ra5e3y9fj6+/z9/v7+/v/////////////////////////////+/v79/fz7+vj18ezl2smuaxMAAAAAAAAAAAAAAAAAAAATbLDL2+bt8vb5+vz9/f7+/v////////////////////////////////7+/v38/Pr49vLt5tvKr2wTAAAAAAAAAAAAAAAAAAAAE2ywy9zm7vP2+fv8/f3+/v/////////////////////////////////+/v79/fz6+fby7ebby7BsEwAAAAAAAAAAAAAAAAAAABNssMvc5u7z9vn7/P39/v7//////////////////////////////////v7+/f38+vn28u3m28uwbBMAAAAAAAAAAAAAAAAAAAATbLDL2+bt8vb4+vz9/f7+/v////////////////////////////////7+/v38/Pr49vLt5tvKr2wTAAAAAAAAAAAAAAAAAAAAE2uvytrl7PL1+Pr7/P3+/v7+//////////////////////////////7+/v39/Pv6+PXx7OXaya5rEwAAAAAAAAAAAAAAAAAAABNqrcjZ5Ovw9Pf5+vz8/f7+/v7+/////////////////////////v7+/v39/Pv6+ff08Ovj2MitahMAAAAAAAAAAAAAAAAAAAATaavG1+Lp7/P2+Pn7/Pz9/f7+/v7+/v7////////////+/v7+/v7+/v39/Pv6+fj18u7p4dbGq2kTAAAAAAAAAAAAAAAAAAAAEmepxNTf5+3x9Pb4+fr7/Pz9/f39/v7+/v7+/v7+/v7+/v7+/v39/f38/Pv6+fj28/Ds59/Uw6hnEgAAAAAAAAAAAAAAAAAAABJlpsDR3OTq7vH09ff4+fr7+/v8/Pz8/f39/f39/f39/f39/Pz8/Pv7+vr5+Pf18/Ht6ePb0MClZRIAAAAAAAAAAAAAAAAAAAARY6K8zNjg5ert8PL09fb3+Pn5+fr6+vv7+/v7+/v7+/v7+/r6+vn5+Pj39vX08vDt6uXf18y7oWIRAAAAAAAAAAAAAAAAAAAAEV+dtsfS2uDl6Ovt7/Hy8/T19fb29/f39/f4+Pj4+Pf39/f39vb29fT08/Lw7+3r6OTf2dHGtpxfEQAAAAAAAAAAAAAAAAAAABBblq+/ytLY3eHk5ujq6+3u7u/w8PHx8fLy8vLy8vLy8vLx8fHw8O/u7ezr6ujm4+Dc2NHJvq6VWhAAAAAAAAAAAAAAAAAAAAAPVo6mtcDIztLW2dze4OHj5OXm5ufn6Ojo6enp6enp6eno6Ojn5+bl5eTi4eDe29nV0c3GvrOkjFUPAAAAAAAAAAAAAAAAAAAADk+DmaexuL7CxsnMztDR09TV1tfX2NjZ2dnZ2tra2dnZ2dnY2NfX1tXU09HPzcvIxcG8tq6kloBNDgAAAAAAAAAAAAAAAAAAAAxFc4aTm6CkqKuusLO0tre5uru7vL29vb6+vr6+vr6+vr69vby8u7q6uLe2tLKwraqmopyVjIBtQgwAAAAAAAAAAAAAAAAAAAAJNVdlbnRuZWdpa2xub3BxcnNzdHV1dXZ2dnZ2dnZ2dnZ2dXV1dHRzc3JxcG9ubGpoZmNfW1VNRC0IAAAAAAAAAAAAAAAAAAAAAxAbHyIjHBISExMTFBQUFBQVFRUVFRUVFRUVFRUVFRUVFRUVFRUVFRUUFBQUFBMTExISERAPDg0MAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},"biscoff":{"gw":72,"gh":19,"h":"AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFEhgcHiAhIiMjJCQkJSUlJSUlJSUlJSUlJSUjFxERGyQlJSUlJSUlJSUlJSUlJCQjIh0SDw4ODQ8dHw0AAAAAAAAAAAAAAAAAETlPXGRqbnJ0dnh5ent7fHx9fX1+fn5+fX18eGpiYm96fH1+fn5+fX19fXx8e3p5d3VsXVdUUU9OVFAzDwAAAAAAAAAAAAAAAA9GbX+KkpidoKOlp6ipqqusrK2tra2ura2trKqop6epq6ytra6ura2trayrq6qpp6WinpmVkIyGgHhrUyQAAAAAAAAAAAAAAAAXWIGVoquyt7u+wcPFxsfIycnKysvLy8vLy8rJyMjIycnKy8vLy8vLysrJycjHxcTBv7u3s66oopmOfWMsAAAAAAAAAAAAAAACLnGRpbO8xMnO0dTW2Nrb3N3d3t7f39/f39/f3t7e3t7e39/f39/f397e3dzb2tnX1dLPy8fCu7OpnIptMAAAAAAAAAAAAAAADEqDn7K/ydDW297h5Obn6Orq6+zs7O3t7e3t7e3s7Ozs7e3t7e3t7ezs6+vq6ejn5ePg3dnVz8jAtaaSczMAAAAAAAAAAAAAASJmkaq7yNLZ3+To6u3v8PLz8/T19fX29vb29vb29vb29vb29vb29vb19fT08/Lx8O7s6ebi3tjRyL2tmHg1AAAAAAAAAAAAAAtDfJyyws/Y3+Xq7fDz9Pb3+Pn6+vv7+/v8/Pz8/Pz8/Pz8/Pz8+/v7+/r6+fn49/X08u/s6OTe187Cspx7NgAAAAAAAAAAAAAhYYmkuMfS2+Po7fDz9ff5+vv8/P39/f7+/v7+/v7+/v7+/v7+/v7+/v39/fz7+/r49/Xy7+zn4drQxLSefDYAAAAAAAAAAAAAL26RqbvJ1Nzj6e3x9Pb4+fr7/P39/v7+/v7////////////////+/v7+/f38/Pv6+ff18/Ds5+La0cW1nnw3AAAAAAAAAAAAADJzlKq7yNPb4ufr7/L09vf4+fr7+/z8/P39/f39/f39/f39/f39/f38/Pz7+/r5+Pf18/Hu6ubg2c/Ds517NgAAAAAAAAAAAAAyc5OouMXP193i5+rt7/Hz9PX29vf3+Pj4+fn5+fn5+fn5+fn5+fn4+Pj39/b19fTy8e/s6ebh29TLv6+ZeTUAAAAAAAAAAAAAMXCOo7K+yM/V29/i5efp6+zt7u/v8PDw8fHx8fLy8vLy8vLy8fHx8fDw8O/u7u3s6unn5eLe2tTNxLiplHQzAAAAAAAAAAAAAC9qh5qotL3Eys/T1tnb3d/g4eLj4+Tk5OXl5ebm5ufn5+fm5ubl5eXk5OTj4uLh4N/d29nW087Jwrqun4ttLwAAAAAAAAAAAAAqX3qMmqSss7m+wsXIyszNz9DQ0dLS0tPT09TU1dXW1tbW1dXU1NPT09LS0dHQz87NzMrIxcK+ubOroJJ+XyYAAAAAAAAAAAAAH0tkdoONlJqgpqqtsLGztLW2t7e4uLm5ubq6uru8vb6+vby7u7q6ubm5uLi3t7a1tLOxr62qp6OdlYt9akIQAAAAAAAAAAAAAAkcMk1eZmxxeICFiIqLjY6Oj5CQkZGRkZKSkpOTlZibm5mWlJOSkpKRkZGQkJCPjo6Ni4qIhoOAe3VqXEkfAgAAAAAAAAAAAAAAAAQTHB8gIio3Ojs8PT4+Pj8/Pz8/QEBAQEBAQUJOWFlSRUFAQEBAQEA/Pz8/Pz4+Pj08PDs6ODYzKBwUBQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACA8PCwIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA="},"mms":{"gw":48,"gh":72,"h":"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"}};
  var baza = 'nagrody/', RAD = Math.PI / 180, FOV = Math.tan(13 * RAD), D = 6;
  var gl = null, cv = null, prog = null, loc = {}, modele = {}, widoki = [], raf = 0, martwe = false;
  var spokoj = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  var VS = '#version 300 es\nin vec3 p; in vec3 n; in vec3 t; uniform mat3 R; uniform vec3 T; uniform vec4 C; out vec3 vn; out vec3 vp; out vec3 vt;' +
    'void main(){ vec3 q = R * (p * C.z); vp = q + T; vn = R * n; vt = t; float w = C.w - vp.z; gl_Position = vec4(vp.x / C.x, vp.y / C.y, (w - C.w) * .3 * w / C.w, w / C.w); gl_Position.z = clamp((w - C.w) * .25, -.98, .98) * gl_Position.w; }';
  var FS = '#version 300 es\nprecision highp float; in vec3 vn; in vec3 vp; in vec3 vt; uniform sampler2D s; uniform float cam; uniform float gloss; uniform float tyl; out vec4 o;' +
    'void main(){ vec4 c = texture(s, vt.xy); float a = c.a; if (a < .02) discard; vec3 k = c.rgb / a; if (vt.z > .99) { vec4 m = textureLod(s, vt.xy, 5.5); k = m.rgb / max(m.a, .05); } float e = max(fwidth(a), .001); a = clamp((a - .5) / e * .8 + .5, 0., 1.); if (a < .02) discard;' +
    'vec3 n = normalize(vn); if (tyl > .5) n = -n; vec3 v = normalize(vec3(0., 0., cam) - vp); vec3 l = normalize(vec3(-.24, .6, .84)); float d = max(dot(n, l), 0.) / .791;' +
    'float sh = .48 + .52 * d; k *= mix(min(sh, 1.), sh, .4) * mix(1., .72, vt.z);' +
    'vec3 h1 = normalize(l + v); float sp = pow(max(dot(n, h1), 0.), 46.) * .3 * gloss; vec3 h2 = normalize(normalize(vec3(.75, .25, .55)) + v); sp += pow(max(dot(n, h2), 0.), 30.) * .16 * gloss;' +
    'float rim = pow(1. - max(dot(n, v), 0.), 3.); k += sp * vec3(1., .97, .9) + rim * .07 * vec3(.75, .9, 1.); o = vec4(min(k, 1.) * a, a); }';

  /* ---------- siatki ---------- */
  function siatka() { return { v: [], i: [], n: 0 }; }
  function wierz(m, p, n, t) { m.v.push(p[0], p[1], p[2], n[0], n[1], n[2], t[0], t[1], t[2] || 0); return m.n++; }
  function czworo(m, P, N, T) { var a = wierz(m, P[0], N[0], T[0]), b = wierz(m, P[1], N[1], T[1]), c = wierz(m, P[2], N[2], T[2]), d = wierz(m, P[3], N[3], T[3]); m.i.push(a, b, c, a, c, d); }
  function norm(a) { var l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }
  function pudelko(o) {
    var m = siatka(), W = o.w / 2, H = o.h / 2, Z = o.d / 2, b = .006, E = .012;
    var uv = function (x, y, s) { if (o.bok) return [o.bok[0], o.bok[1], s || 0]; return [Math.min(1 - E, Math.max(E, .5 + x / o.w)), Math.min(1 - E, Math.max(E, .5 - y / o.h)), s || 0]; };
    var F = [0, 0, 1], B = [0, 0, -1];
    czworo(m, [[-W + b, H - b, Z], [-W + b, -H + b, Z], [W - b, -H + b, Z], [W - b, H - b, Z]], [F, F, F, F], [[b / o.w, b / o.h, 0], [b / o.w, 1 - b / o.h, 0], [1 - b / o.w, 1 - b / o.h, 0], [1 - b / o.w, b / o.h, 0]]);
    czworo(m, [[W - b, H - b, -Z], [W - b, -H + b, -Z], [-W + b, -H + b, -Z], [-W + b, H - b, -Z]], [B, B, B, B], [uv(W, H, 1), uv(W, H, 1), uv(W, H, 1), uv(W, H, 1)]);
    [[[-W, H], [-W, -H], [-1, 0]], [[-W, -H], [W, -H], [0, -1]], [[W, -H], [W, H], [1, 0]], [[W, H], [-W, H], [0, 1]]].forEach(function (s) {
      var p = s[0], q = s[1], n = [s[2][0], s[2][1], 0], g = norm([n[0], n[1], 1]), r = norm([n[0], n[1], -1]);
      var pi = [p[0] - Math.sign(p[0]) * b, p[1] - Math.sign(p[1]) * b], qi = [q[0] - Math.sign(q[0]) * b, q[1] - Math.sign(q[1]) * b], cien = s[2][1] > 0 ? .2 : .95, up = uv(p[0], p[1], cien), uq = uv(q[0], q[1], cien), fp = [.5 + p[0] / o.w, .5 - p[1] / o.h, .15], fq = [.5 + q[0] / o.w, .5 - q[1] / o.h, .15];
      czworo(m, [[pi[0], pi[1], Z], [p[0], p[1], Z - b], [q[0], q[1], Z - b], [qi[0], qi[1], Z]], [F, g, g, F], o.bok ? [up, up, uq, uq] : [fp, fp, fq, fq]);
      czworo(m, [[p[0], p[1], Z - b], [p[0], p[1], b - Z], [q[0], q[1], b - Z], [q[0], q[1], Z - b]], [n, n, n, n], [up, up, uq, uq]);
      czworo(m, [[p[0], p[1], b - Z], [pi[0], pi[1], -Z], [qi[0], qi[1], -Z], [q[0], q[1], b - Z]], [n, r, r, n], [up, up, uq, uq]);
    });
    return m;
  }
  /* rurki sześciokątne: os 'x' (jedna, leżąca) albo 'y' (kilka obok siebie) */
  function rurki(o) {
    var m = siatka(), s = o.s, a = .8660254 * s, N = o.ile, Z = o.z || N, od = o.od || 0, E = .012;
    for (var k = 0; k < N; k++) {
      var c = (k - (N - 1) / 2) * 2 * a, u0 = (k + od) / Z, u1 = (k + od + .5) / Z, u2 = (k + od + 1) / Z, e = .02 / Z;
      var K = [[c - a, s / 2, u0], [c, s, u1], [c + a, s / 2, u2], [c + a, -s / 2, u2 - e], [c, -s, u1], [c - a, -s / 2, u0 + e]];
      for (var j = 0; j < 6; j++) {
        var p = K[j], q = K[(j + 1) % 6]; if (N > 1 && ((j === 2 && k < N - 1) || (j === 5 && k > 0))) continue;
        var f = j < 2 ? 0 : 1, tp = j < 2 ? p[2] : (j === 5 ? u0 + e : u2 - e), tq = j < 2 ? q[2] : tp;
        var nx = q[1] - p[1], nz = -(q[0] - p[0]), n = norm([-nx, 0, -nz]); if (n[0] * (p[0] + q[0] - 2 * c) + n[2] * (p[1] + q[1]) < 0) n = [-n[0], 0, -n[2]];
        plat(p, q, n, tp, tq, f);
      }
      [1, -1].forEach(function (z) { var P = K.map(function (p) { return wierz(m, os([p[0], z * .5, p[1]]), os([0, z, 0], 1), tex(u0 + e + (p[0] - c + a) / (2 * a) * (u2 - u0 - 2 * e), z > 0 ? E : 1 - E, .7)); }); for (var j = 1; j < 5; j++) m.i.push(P[0], P[j], P[j + 1]); });
    }
    function os(p) { return o.os === 'x' ? [-p[1], -p[0], p[2]] : p; }
    function tex(u, v, f) { return o.os === 'x' ? [v, u, f] : [u, v, f]; }
    function plat(p, q, n, tp, tq, f) {
      var nn = os(n), g = 6; /* podział wzdłuż, żeby połysk był gładki */
      for (var i = 0; i < g; i++) { var y0 = .5 - i / g, y1 = .5 - (i + 1) / g, v0 = i / g, v1 = (i + 1) / g;
        czworo(m, [os([p[0], y0, p[1]]), os([p[0], y1, p[1]]), os([q[0], y1, q[1]]), os([q[0], y0, q[1]])], [nn, nn, nn, nn], [tex(tp, v0, f), tex(tp, v1, f), tex(tq, v1, f), tex(tq, v0, f)]); }
    }
    return m;
  }
  function torebka(o, id) {
    var g = WYS[id], b = atob(g.h), m = siatka(), X = g.gw, Y = g.gh, h = function (x, y) { x = Math.max(0, Math.min(X, x)); y = Math.max(0, Math.min(Y, y)); return b.charCodeAt(y * (X + 1) + x) / 255; };
    [1, -1].forEach(function (z) {
      var st = m.n, T = o.d / 2 * z;
      for (var y = 0; y <= Y; y++) for (var x = 0; x <= X; x++) {
        var n = norm([-(h(x + 1, y) - h(x - 1, y)) * o.d / 2 * X / (2 * o.w), (h(x, y + 1) - h(x, y - 1)) * o.d / 2 * Y / (2 * o.h), 1]);
        wierz(m, [(x / X - .5) * o.w, (.5 - y / Y) * o.h, T * h(x, y) + z * .0015], [n[0], n[1], n[2] * z], [x / X, y / Y, z < 0 ? 1 : 0]);
      }
      for (y = 0; y < Y; y++) for (x = 0; x < X; x++) { var a = st + y * (X + 1) + x, c = a + X + 1; if (z > 0) m.i.push(a, c, c + 1, a, c + 1, a + 1); else m.i.push(a, c + 1, c, a, a + 1, c + 1); }
      if (z > 0) m.przod = m.i.length;
    });
    return m;
  }

  /* ---------- WebGL ---------- */
  function start() {
    if (gl || martwe) return !!gl;
    cv = document.createElement('canvas');
    try { gl = cv.getContext('webgl2', { alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'low-power' }); } catch (e) {}
    if (!gl) { martwe = true; return false; }
    cv.addEventListener('webglcontextlost', function (e) { e.preventDefault(); gl = null; modele = {}; widoki.forEach(function (w) { w.gotowy = false; }); });
    cv.addEventListener('webglcontextrestored', function () { gl = cv.getContext('webgl2'); uklad(); widoki.forEach(function (w) { wczytaj(w); }); });
    uklad(); return !!prog;
  }
  function uklad() {
    function sh(t, s) { var x = gl.createShader(t); gl.shaderSource(x, s); gl.compileShader(x); if (!gl.getShaderParameter(x, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(x)); return x; }
    prog = gl.createProgram(); gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
    gl.bindAttribLocation(prog, 0, 'p'); gl.bindAttribLocation(prog, 1, 'n'); gl.bindAttribLocation(prog, 2, 't'); gl.linkProgram(prog); gl.useProgram(prog);
    ['R', 'T', 'C', 's', 'cam', 'gloss', 'tyl'].forEach(function (k) { loc[k] = gl.getUniformLocation(prog, k); });
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.clearColor(0, 0, 0, 0);
  }
  function model(id, gotowe, blad) {
    var M = modele[id]; if (M && M.tex) { gotowe(M); return; }
    if (M) { M.czeka.push(gotowe); return; }
    M = modele[id] = { czeka: [gotowe] };
    var im = new Image(); im.decoding = 'async';
    im.onerror = function () { delete modele[id]; blad(); };
    im.onload = function () {
      if (!gl) return;
      var o = LISTA[id], s = o.typ === 'pudelko' ? pudelko(o) : o.typ === 'rurki' ? rurki(o) : torebka(o, id);
      try {
        M.tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, M.tex); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
        var af = gl.getExtension('EXT_texture_filter_anisotropic'); if (af) gl.texParameterf(gl.TEXTURE_2D, af.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(8, gl.getParameter(af.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
      } catch (e) { delete modele[id]; blad(); return; }
      M.vao = gl.createVertexArray(); gl.bindVertexArray(M.vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(s.v), gl.STATIC_DRAW);
      for (var i = 0; i < 3; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(s.i), gl.STATIC_DRAW);
      M.n = s.i.length; M.przod = s.przod || 0; M.o = o; var c = M.czeka; M.czeka = []; c.forEach(function (f) { f(M); });
    };
    im.src = baza + (LISTA[id].tex || id) + '.webp';
  }
  function rysuj(w, yaw, pit, unos, W, H) {
    var M = w.model, o = M.o, as = W / H, V = D * FOV, sk = (o.skos || 0) * RAD, cr = Math.cos(sk), sr = Math.sin(sk), k = Math.min(w.wyp * V * as / ((o.w * cr + o.h * sr) / 2), w.wyp * V / ((o.h * cr + o.w * sr) / 2 + .02));
    if (cv.width < W || cv.height < H) { cv.width = Math.max(cv.width, W); cv.height = Math.max(cv.height, H); }
    var cy = Math.cos(yaw), sy = Math.sin(yaw), cx = Math.cos(pit), sx = Math.sin(pit);
    gl.viewport(0, cv.height - H, W, H); gl.scissor(0, cv.height - H, W, H); gl.enable(gl.SCISSOR_TEST); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    /* R = obrót góra-dół × obrót lewo-prawo × skos w płaszczyźnie */
    gl.uniformMatrix3fv(loc.R, false, [cy * cr, sx * sy * cr + cx * sr, -cx * sy * cr + sx * sr, -cy * sr, -sx * sy * sr + cx * cr, cx * sy * sr + sx * cr, sy, -sx * cy, cx * cy]);
    gl.uniform3f(loc.T, 0, unos * V, 0); gl.uniform4f(loc.C, V * as, V, k, D); gl.uniform1f(loc.cam, D); gl.uniform1f(loc.gloss, o.polysk);
    gl.bindVertexArray(M.vao); gl.bindTexture(gl.TEXTURE_2D, M.tex);
    if (M.przod) { gl.uniform1f(loc.tyl, 0); gl.drawElements(gl.TRIANGLES, M.n - M.przod, gl.UNSIGNED_SHORT, M.przod * 2); gl.drawElements(gl.TRIANGLES, M.przod, gl.UNSIGNED_SHORT, 0); }
    else { gl.uniform1f(loc.tyl, 0); gl.drawElements(gl.TRIANGLES, M.n, gl.UNSIGNED_SHORT, 0); }
    w.x.clearRect(0, 0, W, H); w.x.drawImage(cv, 0, 0, W, H, 0, 0, W, H);
  }

  /* ---------- widoki ---------- */
  function klatka(ts) {
    raf = 0; var zyje = false;
    widoki.forEach(function (w) {
      if (!w.gotowy || !w.widac || !gl) return;
      var dt = Math.min(.05, (ts - (w.ts || ts)) / 1000); w.ts = ts;
      if (!w.trzyma) {
        w.t += dt; w.wraca = Math.min(1, w.wraca + dt / 1.1);
        var g = Math.max(0, w.wraca), e = g * g * (3 - 2 * g), cy = spokoj ? -24 * RAD : Math.sin(w.t * .75 - .9) * 30 * RAD, cp = spokoj ? 9 * RAD : (8 + Math.sin(w.t * .5) * 5) * RAD;
        w.vy *= Math.exp(-dt * 4); w.y0 = ogr(w.y0 + w.vy * dt, 62); w.yaw = w.y0 + (cy - w.y0) * e; w.pit = w.p0 + (cp - w.p0) * e;
      }
      var we = Math.min(1, (w.we += dt / .75)), s = 1 - Math.pow(1 - we, 3);
      var r = w.c.getBoundingClientRect(), q = Math.min(2, window.devicePixelRatio || 1), W = Math.round(w.c.clientWidth * q), H = Math.round(w.c.clientHeight * q);
      if (!W || !H) return;
      if (w.c.width !== W || w.c.height !== H) { w.c.width = W; w.c.height = H; }
      rysuj(w, w.yaw + (spokoj ? 0 : (1 - s) * -1.3), w.pit, spokoj ? 0 : Math.sin(w.t * 1.15) * .018, W, H);
      w.c.style.opacity = spokoj ? 1 : Math.min(1, we * 2.2);
      if (!spokoj || w.trzyma || w.wraca < 1 || we < 1) zyje = true;
    });
    if (zyje) ruszaj();
  }
  function ogr(v, st) { return Math.max(-st * RAD, Math.min(st * RAD, v)); }
  function ruszaj() { if (!raf && !document.hidden) raf = requestAnimationFrame(klatka); }
  document.addEventListener('visibilitychange', function () { widoki.forEach(function (w) { w.ts = 0; }); ruszaj(); });
  function wczytaj(w) {
    var id = w.id; w.gotowy = false;
    if (!start()) { obrazek(w); return; }
    model(id, function (M) { if (w.id !== id || w.koniec) return; w.model = M; w.gotowy = true; w.we = 0; w.t = 0; w.wraca = 1; w.ts = 0; widac(w, true); ruszaj(); }, function () { obrazek(w); });
  }
  function widac(w, model) { w.c.style.display = model ? 'block' : 'none'; w.im.style.display = model ? 'none' : 'block'; }
  function obrazek(w) { widac(w, false); w.im.src = baza + w.id + '-3d.webp'; w.im.alt = LISTA[w.id].nazwa; }
  function pokaz(el, id, opcje) {
    opcje = opcje || {};
    var w = { id: id, el: el, c: document.createElement('canvas'), im: new Image(), wyp: opcje.wypelnienie || .8, t: 0, yaw: 0, pit: 0, y0: 0, p0: 0, vy: 0, wraca: 1, we: 0, widac: true };
    w.x = w.c.getContext('2d'); w.c.style.cssText = 'display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab'; w.im.style.cssText = 'display:none;width:100%;height:100%;object-fit:contain';
    w.c.setAttribute('role', 'img'); w.c.setAttribute('aria-label', LISTA[id].nazwa); el.appendChild(w.c); el.appendChild(w.im);
    var lx = 0, ly = 0, lt = 0;
    w.c.addEventListener('pointerdown', function (e) { w.trzyma = true; w.vy = 0; lx = e.clientX; ly = e.clientY; lt = e.timeStamp; w.y0 = w.yaw; w.p0 = w.pit; try { w.c.setPointerCapture(e.pointerId); } catch (x) {} w.c.style.cursor = 'grabbing'; ruszaj(); });
    w.c.addEventListener('pointermove', function (e) { if (!w.trzyma) return; var dx = (e.clientX - lx) * .011, dt = Math.max(8, e.timeStamp - lt) / 1000; w.yaw = ogr(w.yaw + dx, 62); w.vy = w.vy * .6 + dx / dt * .4; if (e.pointerType === 'mouse') w.pit = Math.max(-28 * RAD, Math.min(34 * RAD, w.pit + (e.clientY - ly) * .008)); lx = e.clientX; ly = e.clientY; lt = e.timeStamp; });
    function pusc() { if (!w.trzyma) return; w.trzyma = false; w.y0 = w.yaw; w.p0 = w.pit; w.wraca = -.6; w.ts = 0; w.vy = Math.max(-5, Math.min(5, w.vy)); w.c.style.cursor = 'grab'; ruszaj(); }
    w.c.addEventListener('pointerup', pusc); w.c.addEventListener('pointercancel', pusc);
    if (window.IntersectionObserver) { w.io = new IntersectionObserver(function (l) { w.widac = l[l.length - 1].isIntersecting; w.ts = 0; ruszaj(); }); w.io.observe(el); }
    w.ro = window.ResizeObserver ? new ResizeObserver(ruszaj) : null; if (w.ro) w.ro.observe(el);
    widoki.push(w); wczytaj(w);
    return {
      zmien: function (n) { if (!LISTA[n] || n === w.id) return; w.id = n; w.c.setAttribute('aria-label', LISTA[n].nazwa); w.trzyma = false; wczytaj(w); },
      usun: function () { w.koniec = true; widoki.splice(widoki.indexOf(w), 1); if (w.io) w.io.disconnect(); if (w.ro) w.ro.disconnect(); w.c.remove(); w.im.remove(); },
      poza: function (yaw, pit, W, H) { w.c.width = W; w.c.height = H; rysuj(w, yaw * RAD, pit * RAD, 0, W, H); return w.c; },
      gotowy: function () { return w.gotowy; }
    };
  }
  return { pokaz: pokaz, lista: LISTA, folder: function (f) { baza = f; }, wczytajWczesniej: function (ids) { ids.forEach(function (id) { new Image().src = baza + (LISTA[id].tex || id) + '.webp'; }); } };
})();
