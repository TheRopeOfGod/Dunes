import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function district(scene) {
  let seed = 928;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const buildings = [],
    bucket = new Map(),
    stone = 0xe0b989,
    ivory = 0xffdfaa,
    wood = 0x663b29,
    black = 0x341e1c,
    teal = 0x126568,
    red = 0x9e3325;
  function put(g, c, x, y, z, rx = 0, ry = 0, rz = 0) {
    g.applyMatrix4(
      new T.Matrix4().makeRotationFromEuler(new T.Euler(rx, ry, rz, "YXZ")),
    ).translate(x, y, z);
    if (!bucket.has(c)) bucket.set(c, []);
    bucket.get(c).push(g);
  }
  function box(c, x, y, z, w, h, d, ...rot) {
    put(new T.BoxGeometry(w, h, d), c, x, y, z, ...rot);
  }
  function cyl(c, x, y, z, r, h, k = 1) {
    put(new T.CylinderGeometry(r * k, r, h, 18), c, x, y, z);
  }
  function dome(x, y, z, r) {
    cyl(ivory, x, y + 0.35 * r, z, r * 0.92, r * 0.7);
    cyl(wood, x, y + 0.7 * r, z, r, 0.16 * r);
    put(
      new T.SphereGeometry(r, 28, 16, 0, Math.PI * 2, 0, Math.PI / 2),
      teal,
      x,
      y + 0.77 * r,
      z,
    );
    cyl(0xd79c40, x, y + 1.94 * r, z, 0.024 * r, 0.49 * r);
    put(new T.SphereGeometry(0.076 * r), 0xeab152, x, y + 2 * r, z);
  }
  function palm(x, z, h) {
    cyl(wood, x, h / 2, z, 0.2, h, 0.69);
    for (let i = 0; i < 11; i++) {
      let a = i * 2.4,
        len = 1.5 + random(),
        leaves = [0x476637, 0x34582c, 0x778040];
      for (let j = 0; j < 5; j++) {
        const f = (j + 0.5) / 5;
        box(
          leaves[i % 3],
          x + Math.sin(a) * len * f,
          h + Math.sin(f * 3) * 0.65 - f * 0.28,
          z + Math.cos(a) * len * f,
          0.06 + Math.sin(f * 3) * 0.44,
          0.085,
          len * 0.24,
          0.15 - 0.78 * Math.cos(f * 3),
          a,
        );
      }
    }
  }
  function house(x, z, h, w = 7.6, d = 7.6, far = false) {
    const clay = [0xc4956b, 0xd4a379, 0xe3bb8c, 0xc99669, 0xe4c499][
      Math.floor(random() * 5)
    ];
    box(clay, x, h / 2 - 0.08, z, w, h - 0.16, d);
    box(ivory, x, h - 0.1, z, w + 0.14, 0.2, d + 0.14);
    if (far) return;
    buildings.push({ x, z, h, w, d });
    box(wood, x, h - 0.35, z, w + 0.06, 0.12, d + 0.06);
    for (const dir of [-1, 1]) {
      const front = z + dir * (d / 2 + 0.03);
      for (let a of [-2.2, 0, 2.2]) {
        if (!a) {
          box(wood, x, 1.15, front, 1.34, 2.3, 0.14);
          box(black, x, 2.29, front, 1.65, 0.21, 0.23);
          for (let b of [-0.47, 0, 0.47])
            box(black, x + b, 1.1, front + dir * 0.08, 0.042, 2, 0.03);
          if (h < 5.8) continue;
        }
        let y = a === 0 ? h - 1.6 : 1.96;
        box(black, x + a, y, front, 1.05, 1.36, 0.1);
        box(wood, x + a, y - 0.71, front, 1.32, 0.16, 0.29);
        for (let b = -2; b <= 2; b++)
          box(wood, x + a + b * 0.18, y, front + dir * 0.09, 0.068, 1.38, 0.05);
      }
      for (let a of [-2, 1.9]) {
        const edge = x + dir * (w / 2 + 0.031);
        box(black, edge, h - 1.56, z + a, 0.12, 1.26, 0.91);
        for (let k = -1; k <= 1; k++)
          box(
            wood,
            edge + dir * 0.077,
            h - 1.56,
            z + a + k * 0.23,
            0.08,
            1.3,
            0.066,
          );
        box(wood, edge, h - 2.22, z + a, 0.31, 0.14, 1.16);
      }
      for (let j = -3; j <= 3; j++)
        box(wood, x + j, h - 0.57, front, 0.126, 0.15, 0.41);
    }
    // Painted runner with a woven edge, visible from the next roof.
    const fabric = random() < 0.5 ? red : teal;
    box(fabric, x - 1.82, h + 0.012, z, 2.22, 0.024, 3.8);
    for (let k of [-1, 1]) {
      box(ivory, x - 1.82 + k * 0.97, h + 0.028, z, 0.047, 0.01, 3.6);
      box(ivory, x - 1.82, h + 0.028, z + 1.67 * k, 2.04, 0.01, 0.067);
    }
    for (let k = -1; k <= 1; k++)
      box(
        0xd6a763,
        x - 1.82,
        h + 0.028,
        z + k,
        0.61,
        0.014,
        0.61,
        0,
        Math.PI / 4,
      );
    if (random() < 0.54) {
      box(fabric, x + 1.18, h - 0.91, z + d / 2 + 0.073, 1.17, 1.82, 0.044);
      box(
        ivory,
        x + 1.18,
        h - 0.96,
        z + d / 2 + 0.11,
        0.47,
        0.47,
        0.025,
        0,
        0,
        0.785,
      );
    }
  }
  box(0xba8d62, 0, -0.17, 0, 240, 0.3, 235);
  for (let i = -2; i <= 2; i++)
    for (let j = -3; j <= 3; j++) {
      let h = 3.6 + Math.floor(random() * 5) * 0.8;
      if (i === 0 && j >= 0) h = [4.6, 6.3, 4, 4][j];
      if (i === 2 && j === -2) h = 7;
      if (i === -2 && j === 0) h = 6.4;
      if (i === 0 && j === -3) h = 5;
      house(i * 10, j * 10, h);
    }
  for (let i = -8; i <= 8; i++)
    for (let j = -8; j <= 8; j++) {
      if ((Math.abs(i) < 3 && Math.abs(j) < 4) || i === 3 || i === 4) continue;
      const x = i * 10,
        z = j * 10,
        h = 4 + random() * 8;
      house(x, z, h, 8, 8, true);
      if (random() < 0.14) dome(x, h, z, 2 + random() * 1.8);
      if (random() < 0.24) palm(x + 4.5, z + 4.3, h + 1);
    }
  for (let [x, z] of [
    [-13, -45],
    [11, -46],
    [46, -19],
    [-35, 18],
    [45, 40],
    [-50, -25],
  ]) {
    box(stone, x, 5, z, 4, 10, 4);
    cyl(stone, x, 15, z, 1.9, 11, 0.76);
    for (let y of [10, 16, 20]) {
      cyl(wood, x, y, z, 2.04, 0.31);
      cyl(ivory, x, y + 0.28, z, 2.2, 0.26);
    }
    dome(x, 20.56, z, 1.62);
  }
  dome(0, 10, -49, 7.6);
  for (let i = -3; i <= 3; i++) palm(24.8, i * 10 + 3.9, 7 + 3 * random());
  for (let i of [-25, -15, -5, 5, 15, 25])
    for (let x of [-25, 25]) {
      cyl(wood, x, 4, i, 0.057, 8);
      for (let n = 0; n < 19; n++) {
        let q = n / 18;
        box(
          n % 3 === 0 ? red : teal,
          x + Math.sign(x) * (-1 - q * 7.7),
          7.8 - 0.6 * Math.sin(q * 3.14),
          i,
          0.33,
          0.32,
          0.045,
          0,
          0,
          0.1,
        );
      }
    }
  box(0x398b95, 36, 0.03, 0, 19, 0.085, 180);
  for (let z = -68; z < 80; z += 0.8)
    box(0x79b0af, 29 + random() * 14, 0.079, z, random() * 2, 0.01, 0.04);
  for (let c of [26, 46]) box(ivory, c, 0.2, 0, 0.6, 0.4, 130);
  for (let [c, gs] of bucket) {
    let geo = mergeGeometries(gs);
    const m = new T.Mesh(
      geo,
      new T.MeshStandardMaterial({ color: c, roughness: 0.92 }),
    );
    m.castShadow = true;
    m.receiveShadow = true;
    scene.add(m);
    gs.forEach((g) => g.dispose());
  }
  return buildings;
}
