import * as THREE from "three";
import { mergeGeometries as Fh } from "three/addons/utils/BufferGeometryUtils.js";
// Adapt the private motion study to a moving world. All coordinates in metres.
const {
  Vector3: L,
  Group: Sn,
  DataTexture: Is,
  RepeatWrapping: ki,
  LinearMipmapLinearFilter: hn,
  LinearFilter: He,
  MeshStandardMaterial: zs,
  DoubleSide: Ze,
  Mesh: Pe,
  SphereGeometry: Os,
  BoxGeometry: qn,
  CatmullRomCurve3: Yi,
  TubeGeometry: Bs,
  BufferGeometry: Ie,
  Float32BufferAttribute: ae,
} = THREE;
export function courier() {
  var fn = (...i) => new L(...i),
    rn = Math.PI,
    { sin: kt, cos: Xt, sqrt: Jh, abs: bi, min: nr, max: pn } = Math,
    rs = 2 * rn,
    js = (i) => nr(1, pn(0, i)),
    Mi = (i) => js(i) ** 2 * (3 - 2 * js(i)),
    Oh = (i, t, e) => i + (t - i) * e;
  var Fl = 361;
  function oa() {
    return ((Fl = (Fl * 16807) % 2147483647), Fl / 2147483647);
  }
  function De(i, t = 0, e = 0, n = 0) {
    let s = new Sn();
    return (i.add(s), s.position.set(t, e, n), s);
  }
  function Pg() {
    let t = new Uint8Array(262144);
    for (let n = 0; n < 256 * 256; n++) {
      let s =
        183 +
        46 * oa() +
        13 * kt((n * rn) / 2) +
        11 * Xt((Math.floor(n / 256) * rn) / 2);
      t.set([s, s, s, 255], 4 * n);
    }
    let e = new Is(t, 256, 256);
    return (
      (e.wrapS = e.wrapT = ki),
      e.repeat.set(3, 3),
      (e.generateMipmaps = !0),
      (e.minFilter = hn),
      (e.magFilter = He),
      (e.needsUpdate = !0),
      e
    );
  }
  var Bh = Pg();
  function ce(i, t = 0.87, e = 0, n = !1) {
    return new zs({
      color: i,
      roughness: t,
      metalness: e,
      ...(n ? { map: Bh, bumpMap: Bh, bumpScale: 0.001 } : {}),
      side: Ze,
    });
  }
  var ca = ce(14993566, 0.9, 0, !0),
    $h = ce(11835506, 0.9, 0, !0),
    In = ce(5321001, 0.74),
    Pn = ce(3678492, 0.59),
    zh = ce(2103574),
    ti = ce(13999438, 0.34, 0.7),
    Kn = ce(9921339, 0.52, 0.52),
    ia = ce(2506307, 0.88, 0, !0),
    kh = ce(3158324, 0.94, 0, !0),
    Vh = ce(4546657, 0.94, 0, !0),
    zl = ce(9711410, 0.91, 0, !0),
    ha = ce(6364710, 0.92, 0, !0),
    Un = ce(11759694, 0.69),
    Hh = ce(10310713, 0.74),
    as = ce(2300697, 0.97),
    ir = ce(3154203, 0.92),
    Lg = ce(9192504),
    Dg = ce(11442053),
    Ug = ce(1249040),
    Ng = ce(16770752);
  function Ei(i, t, e, n = 0, s = 0, r = 0) {
    let o = new Pe(t, e);
    return (
      o.position.set(n, s, r),
      i.add(o),
      (o.castShadow = o.receiveShadow = !0),
      o
    );
  }
  function Kt(i, t, e, n, s, r, o, a, c = 0, l = 0, h = 0) {
    let u = Ei(i, new Os(1, 20, 14), t, e, n, s);
    return (u.scale.set(r, o, a), u.rotation.set(c, l, h), u);
  }
  function ei(i, t, e, n, s, r, o, a) {
    return Ei(i, new qn(r, o, a), t, e, n, s);
  }
  function $e(i, t, e, n, s = !1) {
    let r = new Yi(
      n.map((o) => fn(...o)),
      s,
    );
    return Ei(i, new Bs(r, Math.max(9, n.length * 2), e, 7, s), t);
  }
  function me(i, t, e, n = 0, s = 40, r = null) {
    let o = [],
      a = [],
      c = [];
    for (let h = 0; h < e.length; h++) {
      let [u, f, p, g = 0, v = 0] = e[h];
      for (let m = 0; m <= s; m++) {
        let d = (m * rs) / s,
          E = h / (e.length - 1),
          T =
            1 +
            n *
              (kt(d * 9 + E * 2) +
                0.54 * Xt(d * 15 - E * 4) +
                0.48 * kt(d * 5 - E)),
          y = [v + f * T * kt(d), u, g + p * T * Xt(d)];
        if (
          (r && r(y, d, E, h), o.push(...y), a.push(m / s, E), m < s && h > 0)
        ) {
          let C = h * (s + 1) + m;
          c.push(C - s - 1, C - s, C, C, C - s, C + 1);
        }
      }
    }
    let l = new Ie();
    return (
      l.setAttribute("position", new ae(o, 3)),
      l.setAttribute("uv", new ae(a, 2)),
      l.setIndex(c),
      l.computeVertexNormals(),
      Ei(i, l, t)
    );
  }
  function Dn(i, t, e, n, s, r, o = 0, a = 0) {
    return me(
      i,
      t,
      [
        [e - r * 0.53, n * 0.97, s * 0.97, a],
        [e - r * 0.43, n, s, a],
        [e + r * 0.43, n, s, a],
        [e + r * 0.53, n * 0.97, s * 0.97, a],
      ],
      0.004,
      40,
      (c, l) => (c[1] += o * kt(l)),
    );
  }
  function Fg(i, t, e, n, s, r, o = 0, a = 0) {
    return $e(
      i,
      t,
      e,
      Array.from({ length: 36 }, (c, l) => {
        let h = (rs * l) / 36;
        return [kt(h) * s, n + o * kt(h), r * Xt(h) + a];
      }),
      !0,
    );
  }
  var Ln = new Sn(),
    ns = De(Ln),
    de = De(ns),
    ge = De(de, 0, 0.607, 0.026);
  me(
    de,
    ia,
    [
      [-0.08, 0.14, 0.106],
      [0.01, 0.167, 0.112],
      [0.12, 0.139, 0.108],
      [0.19, 0.152, 0.108],
      [0.29, 0.17, 0.12],
      [0.36, 0.198, 0.136, 0.01],
      [0.425, 0.213, 0.123],
      [0.474, 0.19, 0.103, -0.012],
      [0.52, 0.092, 0.084],
      [0.532, 0.051, 0.056],
    ],
    0.028,
    56,
  );
  me(de, Un, [
    [0.45, 0.069, 0.061],
    [0.55, 0.059, 0.059, 0.006],
    [0.638, 0.069, 0.072, 0.016],
  ]);
  for (let i of [-1, 1]) {
    $e(de, Kn, 0.005, [
      [0, 0.07, 0.111],
      [i * 0.025, 0.23, 0.118],
      [i * 0.055, 0.38, 0.147],
      [i * 0.096, 0.49, 0.078],
    ]);
    for (let t = 0; t < 4; t++)
      Kt(
        de,
        ti,
        i * (0.014 + t * 0.009),
        0.148 + t * 0.051,
        0.118 + t * 0.006,
        0.006,
        0.006,
        0.005,
      );
  }
  Dn(de, ha, 0.09, 0.158, 0.121, 0.133, -0.025);
  for (let i = 0; i < 4; i++)
    Dn(
      de,
      i % 2 ? zl : ha,
      0.048 + i * 0.028,
      0.166,
      0.127,
      0.037,
      0.019 - i * 0.014,
    );
  Dn(de, Pn, 0.053, 0.177, 0.14, 0.066, -0.016);
  for (let i of [0.028, 0.079]) Fg(de, Kn, 0.0022, i, 0.178, 0.14, -0.016);
  for (let i = -5; i <= 5; i++)
    Kt(
      de,
      ti,
      0.178 * kt(i * 0.27),
      0.053 - 0.016 * kt(i * 0.27),
      0.141 * Xt(i * 0.27),
      0.004,
      0.004,
      0.004,
    );
  ei(de, ti, 0, 0.053, 0.144, 0.073, 0.052, 0.009);
  ei(de, Pn, 0, 0.053, 0.15, 0.059, 0.039, 0.006);
  ei(de, ti, 0, 0.053, 0.156, 0.036, 0.006, 0.006);
  var ua = De(de, 0.173, 0.01, 0.056);
  ua.rotation.y = 1.1;
  me(ua, In, [
    [-0.09, 0.043, 0.024],
    [-0.079, 0.066, 0.034],
    [-0.032, 0.073, 0.038],
    [0.043, 0.067, 0.027],
    [0.049, 0.045, 0.009],
  ]);
  ei(ua, Pn, 0, 0.01, 0.035, 0.126, 0.055, 0.011);
  Kt(ua, ti, 0, -0.013, 0.044, 0.008, 0.008, 0.004);
  for (let i of [-1, 1]) {
    let t = [
      [-0.158, 0.063, i * 0.053],
      [-0.095, 0.19, i * 0.103],
      [0.015, 0.34, i * 0.149],
      [0.104, 0.455, i * 0.101],
      [0.148, 0.501, 0],
    ];
    $e(de, In, 0.024, t);
    for (let e of [-1, 1])
      $e(
        de,
        Kn,
        0.002,
        t.map(([n, s, r]) => [n + e * 0.018, s - e * 0.012, r + i * 0.015]),
      );
  }
  var Og = ei(de, ti, 0.068, 0.397, 0.147, 0.061, 0.041, 0.013);
  Og.rotation.z = -0.66;
  for (let i = 0; i < 6; i++) {
    let t = i / 5;
    me(
      de,
      i == 0 || i == 4 ? ha : zl,
      [
        [0.393 + t * 0.125, 0.168 - t * 0.077, 0.147 - t * 0.055],
        [0.411 + t * 0.125, 0.179 - t * 0.078, 0.162 - t * 0.054],
        [0.434 + t * 0.119, 0.16 - t * 0.068, 0.148 - t * 0.056],
      ],
      0.018,
      52,
      (e, n) => {
        e[1] += 0.041 * (1 - Xt(n)) * (1 - t) + 0.021 * kt(n + 0.84 * i);
      },
    );
  }
  me(
    ge,
    Un,
    [
      [-0.026, 0.028, 0.034, 0.04],
      [-0.016, 0.052, 0.061, 0.031],
      [0.007, 0.067, 0.079, 0.014],
      [0.032, 0.073, 0.085, 0.008],
      [0.059, 0.08, 0.092, 0.002],
      [0.078, 0.081, 0.094, 0.001],
      [0.092, 0.078, 0.091],
      [0.109, 0.079, 0.095],
      [0.126, 0.082, 0.099],
      [0.16, 0.082, 0.095],
      [0.195, 0.06, 0.062],
      [0.212, 0.028, 0.034],
      [0.217, 0, 0],
    ],
    0,
    64,
    (i, t, e, n) => {
      let s = pn(0, Xt(t)),
        r = i[0];
      i[2] +=
        s ** 2 *
        (0.009 * kt(t * 2) ** 2 -
          (n === 6 ? 0.006 : 0) * Math.exp(-((bi(r) - 0.033) ** 2) / 4e-4));
    },
  );
  var Kh = [];
  for (let i of [-1, 1]) {
    (Kt(ge, Un, i * 0.078, 0.066, -0.009, 0.014, 0.032, 0.018, 0.1),
      Kt(ge, Hh, i * 0.087, 0.063, -0.004, 0.006, 0.02, 0.012));
    let t = De(ge, i * 0.033, 0.09, 0.087);
    ((t.rotation.y = 0.27 * i),
      Kh.push(t),
      Kt(t, Dg, 0, 0, 0.001, 0.017, 0.0054, 0.005),
      Kt(t, Ug, 0, 0, 0.005, 0.0057, 0.006, 0.002),
      Kt(t, Ng, -0.0017, 0.002, 0.0068, 0.0012, 0.0012, 7e-4),
      $e(t, as, 0.0015, [
        [-0.017, 0, 0.002],
        [-0.007, 0.005, 0.005],
        [0.003, 0.0056, 0.005],
        [0.016, 5e-4, 0.002],
      ]),
      $e(t, Hh, 0.0012, [
        [-0.015, -0.002, 0.002],
        [0, -0.006, 0.004],
        [0.015, -0.002, 0.002],
      ]),
      $e(ge, as, 0.0044, [
        [i * 0.012, 0.106, 0.097],
        [i * 0.028, 0.11, 0.095],
        [i * 0.045, 0.109, 0.089],
        [i * 0.059, 0.105, 0.076],
      ]),
      Kt(
        ge,
        ir,
        i * 0.073,
        0.06,
        0.024,
        0.008,
        0.057,
        0.022,
        0.2,
        0,
        -0.1 * i,
      ));
  }
  me(
    ge,
    Un,
    [
      [0.042, 0.006, 0.006, 0.098],
      [0.048, 0.014, 0.012, 0.102],
      [0.056, 0.012, 0.015, 0.106],
      [0.074, 0.008, 0.012, 0.097],
      [0.105, 0.007, 0.006, 0.093],
      [0.113, 0.005, 0.002, 0.09],
    ],
    0,
    24,
  );
  for (let i of [-1, 1])
    (Kt(ge, Un, i * 0.011, 0.052, 0.103, 0.007, 0.006, 0.009),
      Kt(ge, ir, i * 0.012, 0.046, 0.109, 0.004, 0.0016, 0.003));
  me(
    ge,
    ir,
    [
      [-0.055, 0.009, 0.012, 0.066],
      [-0.049, 0.03, 0.029, 0.06],
      [-0.029, 0.056, 0.055, 0.046],
      [-0.004, 0.07, 0.07, 0.031],
      [0.022, 0.075, 0.078, 0.018],
      [0.05, 0.079, 0.078, 0.012],
      [0.056, 0.074, 0.074, 0.01],
    ],
    0.019,
    64,
    (i, t, e) => {
      ((i[1] -= e * e * 0.039 * pn(0, Xt(t)) ** 4),
        (i[2] -= 0.013 * pn(0, -Xt(t))));
    },
  );
  Kt(ge, Lg, 0, 0.018, 0.098, 0.021, 0.005, 0.006);
  $e(ge, as, 0.0014, [
    [-0.023, 0.019, 0.099],
    [0, 0.02, 0.104],
    [0.023, 0.019, 0.099],
  ]);
  for (let i of [-1, 1])
    (Kt(
      ge,
      as,
      i * 0.014,
      0.031,
      0.099,
      0.018,
      0.0065,
      0.009,
      0,
      0.11 * i,
      -0.27 * i,
    ),
      $e(ge, ir, 0.005, [
        [i * 0.021, 0.029, 0.098],
        [i * 0.028, 0.021, 0.097],
        [i * 0.036, 0.007, 0.089],
      ]));
  for (let i = 0; i < 150; i++) {
    let t = (oa() - 0.5) * 2.65,
      e = kt(t) * 0.066;
    $e(ge, i % 3 ? ir : as, 0.0011, [
      [e, 0.008, 0.03 + Xt(t) * 0.071],
      [e * 0.86, -0.015, 0.043 + Xt(t) * 0.061],
      [e * 0.59, -0.032 - oa() * 0.013, 0.055 + Xt(t) * 0.045],
    ]);
  }
  Kt(ge, as, 0, 0.105, -0.039, 0.089, 0.092, 0.075);
  Kt(ge, ca, 0, 0.174, -0.014, 0.103, 0.072, 0.118);
  for (let i = 0; i < 7; i++) {
    let t = i / 6,
      e = 0.107 + 0.012 * kt(rn * t) - 0.025 * t * t;
    me(
      ge,
      i == 0 ? $h : ca,
      [
        [0, e * 0.92, e * 1.12, -0.008],
        [0.01, e, e * 1.17, -0.008],
        [0.024, e * 0.99, e * 1.17, -0.008],
        [0.034, e * 0.92, e * 1.09, -0.008],
      ],
      0.009,
      58,
      (n, s) => {
        n[1] +=
          0.088 +
          0.017 * i +
          0.027 * Xt(s) +
          0.019 * kt(s + (i < 4 ? 0 : rn)) * (i > 4 ? 0.55 : 1) +
          0.006 * kt(2 * s + t * 3);
      },
    );
  }
  Kt(ge, ca, 0, 0.214, -0.008, 0.076, 0.033, 0.091);
  var Bg = De(de, -0.061, 0.511, -0.111),
    Ol = [];
  for (let i = 0; i < 8; i++) {
    let t = De(i ? Ol[i - 1] : Bg, 0, i ? -0.09 : 0, 0);
    if (
      (Ol.push(t),
      me(
        t,
        i === 7 ? ha : zl,
        [
          [-0.094, 0.088 + i * 0.003, 0.012, 0],
          [-0.045, 0.087 + i * 0.003, 0.014, 0],
          [0.005, 0.086 + i * 0.003, 0.012, 0],
        ],
        0,
        32,
        (e, n) => {
          ((e[2] += 0.012 * kt(5 * e[0] * 12 + i * 0.48)),
            i == 7 && (e[1] -= bi(e[0]) * 0.29));
        },
      ),
      i === 7)
    )
      for (let e = 0; e < 2; e++)
        Dn(t, Kn, -0.065 - e * 0.009, 0.112, 0.027, 0.003);
  }
  var kl = [];
  for (let i of [-1, 1]) {
    let t = De(Ln),
      e = De(Ln),
      n = De(Ln),
      s = De(Ln),
      r = De(Ln),
      o = De(Ln);
    (kl.push({ f: i, thigh: t, shin: e, foot: n, upper: s, fore: r, hand: o }),
      me(
        t,
        kh,
        [
          [-0.466, 0.058, 0.062],
          [-0.422, 0.078, 0.081],
          [-0.374, 0.074, 0.084],
          [-0.32, 0.088, 0.09],
          [-0.28, 0.085, 0.094],
          [-0.15, 0.095, 0.102],
          [-0.06, 0.091, 0.102],
          [0.018, 0.082, 0.085],
        ],
        0.043,
      ),
      me(
        t,
        ia,
        [
          [-0.279, 0.104, 0.121],
          [-0.227, 0.104, 0.12],
          [-0.179, 0.1, 0.118],
          [-0.08, 0.094, 0.119],
          [0.006, 0.094, 0.108],
          [0.058, 0.09, 0.1],
        ],
        0.033,
        48,
        (a, c, l) => {
          ((a[1] += (1 - l) * 0.058 * Xt(c)), (a[0] -= 0.013 * i * l));
        },
      ));
    for (let a = 0; a < 2; a++)
      me(
        t,
        a ? Kn : Vh,
        [
          [-0.28 + a * 0.026, 0.105, 0.124],
          [-0.269 + a * 0.022, 0.106, 0.124],
        ],
        0.023,
        48,
        (c, l) => (c[1] += 0.058 * Xt(l)),
      );
    (Kt(e, kh, 0, 0, 0, 0.074, 0.079, 0.08),
      Kt(e, In, 0, -0.032, 0.053, 0.063, 0.071, 0.036),
      Kt(e, Pn, 0, -0.03, 0.058, 0.056, 0.066, 0.034),
      me(
        e,
        Pn,
        [
          [-0.47, 0.051, 0.056],
          [-0.41, 0.054, 0.064],
          [-0.37, 0.05, 0.058],
          [-0.305, 0.047, 0.061],
          [-0.22, 0.056, 0.069, -0.01],
          [-0.14, 0.067, 0.077, -0.012],
          [-0.1, 0.068, 0.078, -0.01],
          [-0.066, 0.07, 0.074],
        ],
        0.017,
      ),
      Dn(e, In, -0.101, 0.075, 0.088, 0.062, -0.01, -0.007));
    for (let a = 0; a < 5; a++)
      Dn(
        e,
        a % 2 ? In : Pn,
        -0.174 - 0.046 * a,
        0.071 - 0.0048 * a,
        0.081 - 0.004 * a,
        0.032,
        0.024 * (a % 2 ? 1 : -1),
        -0.008,
      );
    for (let a of [0, 1])
      ei(
        e,
        ti,
        i * (0.068 - a * 0.017),
        -0.106 - a * 0.242,
        0,
        0.009,
        0.022,
        0.033,
      );
    (me(
      n,
      Pn,
      [
        [-0.076, 0.054, 0.136, 0.05],
        [-0.059, 0.06, 0.135, 0.05],
        [-0.026, 0.06, 0.132, 0.049],
        [-0.012, 0.059, 0.12, 0.038],
        [0.016, 0.056, 0.092, 0.015],
        [0.055, 0.054, 0.062, -0.003],
      ],
      0.008,
    ),
      me(n, zh, [
        [-0.09, 0.053, 0.131, 0.05],
        [-0.089, 0.059, 0.137, 0.05],
        [-0.07, 0.062, 0.14, 0.05],
        [-0.066, 0.06, 0.137, 0.05],
      ]),
      Kt(n, zh, 0, -0.088, 0.05, 0.054, 0.002, 0.133),
      Dn(n, In, 0.017, 0.061, 0.087, 0.031, 0, 0.008),
      Kt(s, ia, 0, -0.013, 0, 0.084, 0.086, 0.091));
    for (let a = 0; a < 3; a++) {
      let c = 0.023 - a * 0.031,
        l = 0.085 + a * 0.007;
      (me(
        s,
        a === 0 ? In : Pn,
        [
          [c - 0.038, l, 0.104],
          [c - 0.025, l + 0.002, 0.106],
          [c + 0.008, l - 0.009, 0.097],
        ],
        0.009,
        36,
        (h, u) => {
          ((h[1] += 0.024 * Xt(u * 2)), (h[0] += i * 0.006));
        },
      ),
        $e(
          s,
          Kn,
          0.0022,
          Array.from({ length: 25 }, (h, u) => {
            let f = (rs * u) / 25;
            return [
              l * kt(f) + i * 0.006,
              c - 0.035 + 0.024 * Xt(f * 2),
              0.105 * Xt(f),
            ];
          }),
          !0,
        ));
    }
    Kt(s, In, i * 0.008, 0.028, 0, 0.078, 0.061, 0.092);
    for (let a = -1; a <= 1; a++)
      Kt(
        s,
        ti,
        i * 0.105 * Xt(a * 0.55),
        -0.082 + 0.012 * a * a,
        0.11 * kt(a * 0.55),
        0.004,
        0.004,
        0.004,
      );
    me(
      s,
      ia,
      [
        [-0.305, 0.062, 0.068],
        [-0.266, 0.071, 0.071],
        [-0.224, 0.075, 0.077],
        [-0.136, 0.081, 0.083],
        [-0.071, 0.094, 0.092],
        [0.021, 0.078, 0.075],
        [0.052, 0.055, 0.058],
      ],
      0.039,
    );
    for (let a = 0; a < 3; a++)
      Dn(
        s,
        a === 1 ? Kn : Vh,
        -0.135 + a * 0.032,
        0.088 + a * 0.004,
        0.09 + a * 0.003,
        0.021,
        0.009,
      );
    (Kt(r, $h, 0, 0, 0, 0.064, 0.061, 0.064),
      me(
        r,
        ca,
        [
          [-0.264, 0.038, 0.044],
          [-0.19, 0.047, 0.05],
          [-0.16, 0.053, 0.053],
          [-0.119, 0.061, 0.061],
          [-0.101, 0.054, 0.062],
          [-0.068, 0.064, 0.062],
          [-0.048, 0.069, 0.069],
          [0.008, 0.062, 0.061],
        ],
        0.032,
      ),
      me(
        r,
        In,
        [
          [-0.257, 0.042, 0.044],
          [-0.228, 0.045, 0.045],
          [-0.1, 0.061, 0.064],
          [-0.084, 0.062, 0.064],
        ],
        0.012,
      ));
    for (let a = 0; a < 3; a++)
      Dn(
        r,
        a == 1 ? Pn : Kn,
        -0.106 - a * 0.066,
        0.064 - a * 0.009,
        0.066 - a * 0.009,
        a === 1 ? 0.028 : 0.012,
      );
    Kt(o, Un, 0, -0.038, 0, 0.029, 0.059, 0.043);
    for (let a = 0; a < 4; a++) {
      let c = 0.027 - a * 0.018;
      (Kt(
        o,
        Un,
        -i * 0.029,
        -0.129 + bi(a - 1) * 0.009,
        c + 0.002,
        0.009,
        0.009,
        0.009,
      ),
        $e(o, Un, 0.009, [
          [0, -0.066, c],
          [-i * 0.003, -0.097, c],
          [-i * 0.016, -0.126 + bi(a - 1) * 0.008, c],
          [-i * 0.029, -0.129 + bi(a - 1) * 0.009, c + 0.002],
        ]));
    }
    Kt(o, Un, -i * 0.024, -0.05, 0.037, 0.014, 0.04, 0.016, 0.3, 0, -0.24 * i);
  }
  function Vl(i) {
    let t = new Map();
    for (let e of [...i.children]) {
      if (!e.isMesh) {
        Vl(e);
        continue;
      }
      e.updateMatrix();
      let n = e.geometry.index ? e.geometry.toNonIndexed() : e.geometry.clone();
      (n.applyMatrix4(e.matrix),
        t.has(e.material) || t.set(e.material, []),
        t.get(e.material).push(n),
        i.remove(e));
    }
    for (let [e, n] of t) Ei(i, Fh(n), e);
  }
  Vl(Ln);
  let Si = 0;
  const Hg = fn(0, -1, 0);
  function na(i, t, e, n) {
    let s = e.clone().sub(t);
    (i.position.copy(t),
      (i.scale.y = s.length() / n),
      i.quaternion.setFromUnitVectors(Hg, s.normalize()));
  }
  function Wh(i, t, e, n, s) {
    let r = t.clone().sub(i),
      o = nr(n + s - 1e-4, pn(0.001, r.length()));
    r.normalize();
    let a = (n * n - s * s + o * o) / (2 * o);
    return i
      .clone()
      .addScaledVector(r, a)
      .addScaledVector(
        e.addScaledVector(r, -e.dot(r)).normalize(),
        Jh(pn(0, n * n - a * a)),
      );
  }
  function Gg(i, phase) {
    let t = Si === 3,
      e = Si === 2,
      n = Si === 0,
      s = [0.24, 0.91, 1.42, 0.51][Si],
      r = phase,
      o = rs * r,
      a = kt(o),
      c = Xt(o),
      l = kt(i * 3.1),
      h = n ? 0.018 * a : t ? 0.048 * a : e ? 0.017 * a : 0.033 * kt(o - 0.32),
      u = n
        ? 0.941 + 0.003 * l
        : t
          ? 0.895 + 0.025 * kt(2 * o)
          : e
            ? 0.9 - 0.05 * Xt(2 * o - 1.16)
            : 0.912 - 0.021 * Xt(2 * o - 0.51);
    (ns.position.set(h, u, t ? 0.13 : 0),
      ns.rotation.set(
        t ? -0.012 : 0.02,
        n ? 0.025 * c : (e ? 0.155 : 0.106) * c,
        n ? 0.025 * a : 0.044 * a,
      ),
      de.rotation.set(
        (t ? 0.18 : n ? -0.04 : e ? 0.29 : 0.045) + 0.012 * l,
        n ? -0.055 * c : t ? -0.16 * c : -(e ? 0.46 : 0.31) * c,
        -ns.rotation.z * 0.72 + 0.017 * a,
      ),
      ge.rotation.set(
        (t ? -0.53 : n ? 0.016 : e ? -0.21 : -0.03) + 0.022 * kt(2 * o),
        n ? 0.31 * kt(o * 0.53) : -0.64 * (ns.rotation.y + de.rotation.y),
        0.016 * a,
      ));
    for (let f of Kh)
      f.scale.y = 1 - 0.95 * pn(0, 1 - bi(((i + 1.6) % 3.27) - 0.08) / 0.08);
    (Ol.forEach((f, p) => {
      ((f.rotation.x =
        p === 0
          ? t
            ? 0.31
            : e
              ? 0.89
              : n
                ? 0.265
                : 0.49
          : (e ? -0.04 : -0.018) + 0.079 * kt(o * 2 - 0.82 * p)),
        (f.rotation.z = p === 0 ? -0.12 : 0.055 * kt(o - 0.43 * p)));
    }),
      Ln.updateMatrixWorld(true));
    for (let f of kl) {
      let { f: p, thigh: g, shin: v, foot: m, upper: d, fore: E, hand: T } = f,
        y = (r + (p < 0 ? 0.5 : 0)) % 1,
        C = rs * y,
        w = ns.localToWorld(fn(p * 0.099, 0, 0)),
        R = fn(p * 0.108, 0.09, 0),
        N = 0;
      if (n) ((R.x = p * 0.157), (R.z = -p * 0.096));
      else if (t) {
        let O = js((y - 0.54) / 0.46);
        (R.set(
          p * 0.187,
          0.642 - 0.632 * y + 0.632 * Mi(O),
          0.379 - 0.138 * kt(O * rn),
        ),
          (N = 0.31));
      } else {
        let O = e ? 0.357 : 0.608,
          G = e ? 0.693 : 0.677;
        if (y < O) {
          let X = y / O;
          ((R.z = G * (0.5 - X)),
            (N =
              (e ? -0.1 : -0.21) * (1 - Mi(X * 3)) +
              (e ? 0.94 : 0.54) * Mi((X - 0.63) / 0.37)),
            (R.y = 0.09 * Xt(N) + pn(0.184 * kt(N), -0.078 * kt(N))));
        } else {
          let X = (y - O) / (1 - O);
          ((R.z = (G * (0.5 * O - y + Mi(X))) / O),
            (R.y =
              Oh(e ? 0.202 : 0.172, e ? 0.097 : 0.105, Mi(X)) +
              (e ? 0.35 : 0.084) * kt(rn * X) ** 1.5 * (1.34 - X)),
            (N =
              Oh(e ? 0.94 : 0.54, e ? -0.1 : -0.21, Mi(X)) +
              (e ? 0.62 : 0.17) * kt(rs * X)));
        }
      }
      if (R.distanceTo(w) > 0.883) {
        let O = w.y - R.y,
          G = Jh(pn(1e-4, 0.883 * 0.883 - O * O - (R.x - w.x) ** 2));
        (O > 0.881 && (R.y = w.y - 0.881),
          (R.z = w.z + Math.sign(R.z - w.z) * nr(bi(R.z - w.z), G)));
      }
      let S = Wh(w, R, fn(0.085 * p, 0, 1), 0.447, 0.436);
      (na(g, w, S, 0.444),
        na(v, S, R, 0.436),
        m.position.copy(R),
        m.rotation.set(N, p * 0.105, 0),
        (m.visible = true));
      let M = de.localToWorld(fn(0.193 * p, 0.427, 0.002)),
        P,
        z;
      if (t) {
        let O = (y + 0.46) % 1,
          G = js((O - 0.56) / 0.44);
        ((z = fn(
          p * 0.26,
          1.968 - 0.632 * O + 0.632 * Mi(G),
          0.516 - 0.097 * kt(rn * G),
        )),
          (P = Wh(M, z, fn(p * 0.93, -0.7, -0.93), 0.306, 0.264)));
      } else {
        let O = n
            ? 0.059 * kt(C)
            : e
              ? 0.38 + 0.9 * Xt(C + 0.51)
              : 0.48 * Xt(C - 0.28),
          G = n ? 0.24 : e ? 1.37 : 0.37 - 0.22 * Xt(C);
        ((P = M.clone().add(fn(p * 0.042, -0.303 * Xt(O), -0.303 * kt(O)))),
          (z = P.clone().add(
            fn(
              -p * (e ? 0.108 : 0.036),
              -0.258 * Xt(O - G),
              -0.258 * kt(O - G),
            ),
          )));
      }
      (na(d, M, P, 0.302),
        na(E, P, z, 0.263),
        T.position.copy(z),
        T.quaternion.copy(E.quaternion),
        t
          ? T.rotation.set(-2.72, 0.1 * p, 0)
          : (T.rotateX(-0.09), T.rotateY(p * 0.25)));
    }
  }
  // Evaluate IK in local space and carry the pose on a separate world transform.
  const body = new THREE.Group();
  body.add(Ln);
  let phase = 0,
    clock = 0,
    old = 0,
    blend = 0;
  const links = [];
  Ln.traverse((o) => {
    if (o.isGroup) links.push([o, o.position.clone(), o.quaternion.clone()]);
  });
  return {
    body,
    animate(mode, dt, travel, vertical) {
      if (old !== mode) {
        for (let [o, p, q] of links) {
          p.copy(o.position);
          q.copy(o.quaternion);
        }
        blend = 1;
        old = mode;
      }
      Si = mode === 4 ? 2 : mode;
      clock += dt;
      phase +=
        mode === 0
          ? dt * 0.24
          : mode === 3
            ? travel / 0.632
            : mode === 4
              ? dt * 0.19
              : travel / (mode === 2 ? 1.94 : 1.18);
      Gg(clock, phase);
      if (mode === 4) {
        for (const { f, upper, fore, thigh, shin, foot, hand } of kl) {
          const hip = ns.localToWorld(fn(0.099 * f, 0, 0)),
            ankle = fn(0.1 * f, 0.24 - f * 0.115, 0.31 * f - 0.06),
            knee = Wh(hip, ankle, fn(0.1 * f, 0, 1), 0.447, 0.436);
          na(thigh, hip, knee, 0.444);
          na(shin, knee, ankle, 0.436);
          foot.position.copy(ankle);
          foot.rotation.set(0.45 - 0.34 * f, 0, 0);
          const shoulder = de.localToWorld(fn(0.193 * f, 0.427, 0.002)),
            elbow = shoulder.clone().add(fn(0.23 * f, -0.11, 0.16 * -f)),
            wrist = elbow.clone().add(fn(0.22 * f, 0.09, 0.11));
          na(upper, shoulder, elbow, 0.302);
          na(fore, elbow, wrist, 0.263);
          hand.position.copy(wrist);
          hand.quaternion.copy(fore.quaternion);
        }
      }
      blend = Math.max(0, blend - dt * 7);
      if (blend)
        for (const [o, p, q] of links) {
          o.position.lerp(p, blend);
          o.quaternion.slerp(q, blend);
        }
    },
  };
}
