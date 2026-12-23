// The buildings of Data City. Each one gets a Kit placed on its plot; the front faces +z.

export const PLOTS = {
  meridian: [-10.4, -1.6], analytics: [10.2, -4.2], hospital: [9.6, 8], skills: [0.4, -9.8], career: [-9.4, 8], contact: [0, 11.2],
};

const steps = (k, w, z, color = "#EADCCB") => { for (let i = 0; i < 3; i += 1) k.box(w - i * 0.3, 0.1, 0.9 - i * 0.28, color, 0, 0.1 + i * 0.1, z - i * 0.02); };

function pavement(k, w, d, color = "#EFE3D3") { k.soft(w, 0.16, d, color, 0, 0, 0, 0.07); }

function bush(k, x, z, size = 0.26) { k.ball(size, "#6FA287", x, 0.16 + size * 0.7, z, 1); k.ball(size * 0.72, "#83B398", x + size * 0.8, 0.16 + size * 0.5, z + 0.05, 1); }

// Travel company: a small terminal with columns, a globe and luggage by the door.
export function meridianHouse(k) {
  pavement(k, 6.6, 5);
  k.soft(5.2, 2.1, 3.1, "#F6E7D7", 0, 0.14, -0.4);
  k.box(5.4, 0.16, 3.3, "#D9A98F", 0, 2.16, -0.4);
  k.hip(6, 0.95, 3.9, "#4F9488", 0, 2.32, -0.4, 0.55);
  k.box(3.1, 0.1, 1.95, "#3F7D73", 0, 3.27, -0.4);
  k.tube(0.42, 0.5, 0.2, "#F6E7D7", 0, 3.36, -0.4);
  k.ball(0.55, "#5C9FC4", 0, 4.08, -0.4, 3);
  k.add(new k.THREE.TorusGeometry(0.72, 0.035, 8, 40), "#E3B65A", 0, 4.08, -0.4, { rx: 0.5, ry: 0.5 });
  k.add(new k.THREE.TorusGeometry(0.56, 0.02, 6, 36), "#F6E7D7", 0, 4.08, -0.4, { rx: Math.PI / 2 });
  // Porch
  k.box(2.5, 0.16, 1.1, "#F6E7D7", 0, 1.86, 1.6);
  k.gable(2.7, 0.5, 1.2, "#4F9488", 0, 2.02, 1.6);
  [-1.05, -0.4, 0.4, 1.05].forEach((x) => { k.tube(0.08, 0.09, 1.72, "#FFF8EE", x, 0.16, 2.02, 14); k.box(0.24, 0.07, 0.24, "#E6CDB8", x, 0.14, 2.02); });
  k.soft(0.95, 1.25, 0.1, "#2F5E63", 0, 0.16, 1.17, 0.04);
  k.box(0.03, 1.15, 0.03, "#E3B65A", 0, 0.2, 1.23);
  steps(k, 2.5, 2.3);
  k.glaze("front", -1.85, 0.62, 1.16, 1.15, 1.05, 2, 1, 0.42, 0.9);
  k.glaze("front", 1.85, 0.62, 1.16, 1.15, 1.05, 2, 1, 0.42, 0.9);
  k.glaze("right", 2.6, 0.62, -0.4, 2.3, 1.05, 3, 1, 0.42, 0.9);
  k.glaze("left", -2.6, 0.62, -0.4, 2.3, 1.05, 3, 1, 0.42, 0.9);
  // Luggage
  k.soft(0.3, 0.42, 0.18, "#C4553F", 1.75, 0.16, 1.75, 0.04); k.box(0.12, 0.16, 0.03, "#3C4B50", 1.75, 0.58, 1.75);
  k.soft(0.36, 0.28, 0.2, "#E3B65A", 2.15, 0.16, 1.85, 0.04);
  bush(k, -2.6, 1.75); bush(k, 2.75, 1.5, 0.22);
}

// Glass office with a bar chart on its roof.
export function analyticsStudio(k) {
  pavement(k, 6, 5);
  k.soft(4.6, 3.5, 3.2, "#3E6D80", 0, 0.14, -0.4, 0.06);
  k.box(4.8, 0.14, 3.4, "#F2DCC9", 0, 1.26, -0.4); k.box(4.8, 0.14, 3.4, "#F2DCC9", 0, 2.42, -0.4); k.box(4.9, 0.18, 3.5, "#C77A5D", 0, 3.58, -0.4);
  [0.36, 1.52, 2.68].forEach((y) => {
    k.glaze("front", 0, y, 1.2, 4.2, 0.7, 7, 1, 0.48, 0.7, null);
    k.glaze("right", 2.3, y, -0.4, 2.8, 0.7, 5, 1, 0.46, 0.7, null);
    k.glaze("left", -2.3, y, -0.4, 2.8, 0.7, 5, 1, 0.46, 0.7, null);
  });
  k.soft(1.5, 0.12, 0.9, "#C77A5D", 0, 1.1, 1.55, 0.04);
  k.box(0.9, 0.95, 0.08, "#20424F", 0, 0.14, 1.24);
  [["#73A999", 0.6], ["#E3B65A", 0.95], ["#73A999", 0.8], ["#E9967A", 1.35], ["#E9967A", 1.7]].forEach(([color, h], i) => k.soft(0.42, h, 0.42, color, -1.3 + i * 0.65, 3.76, -0.6, 0.05));
  k.box(3.6, 0.06, 0.8, "#F9EEE2", 0, 3.76, -0.6);
  bush(k, -2.5, 1.75); bush(k, 2.4, 1.75, 0.22);
}

// Practice hospital: two wings, a red cross, a helipad and an ambulance.
export function hospital(k) {
  pavement(k, 6.6, 5.2);
  k.soft(3, 3.1, 2.7, "#FBF6EF", -1, 0.14, -0.7); k.soft(2.7, 1.8, 2.3, "#EFE5DC", 1.7, 0.14, -0.5);
  k.box(3.12, 0.16, 2.82, "#908AA8", -1, 3.2, -0.7); k.box(2.8, 0.14, 2.42, "#908AA8", 1.7, 1.9, -0.5);
  k.soft(1.05, 1.05, 0.12, "#FFFFFF", -1, 2.02, 0.68, 0.1); k.box(0.24, 0.74, 0.08, "#CF4B3F", -1, 2.18, 0.74); k.box(0.74, 0.24, 0.08, "#CF4B3F", -1, 2.43, 0.74);
  k.glaze("front", -1.95, 0.6, 0.66, 0.5, 2.1, 1, 3, 0.4, 0.46); k.glaze("front", -0.05, 0.6, 0.66, 0.5, 2.1, 1, 3, 0.4, 0.46);
  k.glaze("front", 1.9, 0.55, 0.66, 1.9, 1.05, 4, 2, 0.32, 0.36); k.glaze("right", 3.05, 0.55, -0.5, 1.8, 1.05, 4, 2, 0.32, 0.36);
  k.glaze("left", -2.5, 0.6, -0.7, 2.1, 2.1, 4, 3, 0.34, 0.46);
  k.box(1.5, 0.12, 0.9, "#CF4B3F", -1, 1.24, 1.05); k.box(0.07, 1.1, 0.07, "#D9CEC4", -1.65, 0.14, 1.4); k.box(0.07, 1.1, 0.07, "#D9CEC4", -0.35, 0.14, 1.4);
  k.box(0.9, 0.95, 0.08, "#5B7F92", -1, 0.14, 0.67);
  k.tube(1, 1, 0.08, "#5D6A78", 1.7, 2.04, -0.5, 40); k.add(new k.THREE.TorusGeometry(0.82, 0.035, 6, 40), "#FFE3A1", 1.7, 2.13, -0.5, { rx: Math.PI / 2 });
  k.box(0.12, 0.03, 0.72, "#FFFFFF", 1.46, 2.12, -0.5); k.box(0.12, 0.03, 0.72, "#FFFFFF", 1.94, 2.12, -0.5); k.box(0.4, 0.03, 0.12, "#FFFFFF", 1.7, 2.12, -0.5);
  k.soft(1.25, 0.58, 0.56, "#FFFFFF", 1.7, 0.28, 1.65, 0.07); k.soft(0.36, 0.34, 0.52, "#FFFFFF", 2.44, 0.28, 1.65, 0.07); k.box(0.3, 0.2, 0.46, "#5B7F92", 2.36, 0.56, 1.65);
  k.box(1.27, 0.1, 0.58, "#CF4B3F", 1.7, 0.5, 1.65); k.box(0.2, 0.1, 0.3, "#4C8FD0", 1.9, 0.86, 1.65);
  [1.3, 2.3].forEach((x) => [1.38, 1.92].forEach((z) => k.tube(0.14, 0.14, 0.08, "#2D383D", x, 0.26, z, 14, { rx: Math.PI / 2 })));
  bush(k, -2.7, 1.8); bush(k, 0.35, 1.9, 0.2);
}

// One coloured level per skill group, then credentials on top.
export function skillsTower(k, colors) {
  pavement(k, 4.6, 4.6);
  k.soft(3.1, 0.8, 3.1, "#F4E6D6", 0, 0.14, 0, 0.08); k.box(0.9, 0.6, 0.08, "#2F5E63", 0, 0.14, 1.56);
  let y = 0.94;
  colors.forEach((color, i) => {
    const w = 2.5 - i * 0.24;
    k.box(w + 0.26, 0.14, w + 0.26, color, 0, y, 0);
    k.soft(w, 1.02, w, "#FBF2E7", 0, y + 0.14, 0, 0.06);
    ["front", "right", "left"].forEach((side) => {
      const out = w / 2;
      k.glaze(side, side === "right" ? out : side === "left" ? -out : 0, y + 0.36, side === "front" ? out : 0, w - 0.35, 0.58, 4, 1, 0.3, 0.58, null);
    });
    y += 1.16;
  });
  k.box(1.7, 0.14, 1.7, "#386F70", 0, y, 0); k.hip(1.5, 0.9, 1.5, "#4F9488", 0, y + 0.14, 0, 0.12);
  k.tube(0.03, 0.05, 1.3, "#E3B65A", 0, y + 1, 0, 8); k.ball(0.14, "#FFD98F", 0, y + 2.35, 0, 2);
  bush(k, -1.7, 1.75); bush(k, 1.7, 1.75, 0.22);
}

// Each block is a role, climbing from left to right.
export function careerCenter(k, roleCount) {
  pavement(k, 6.4, 4.8);
  const width = 5.2 / roleCount;
  for (let i = 0; i < roleCount; i += 1) {
    const x = -2.6 + width * (i + 0.5);
    const h = 1.25 + i * 0.72;
    k.soft(width - 0.04, h, 2.7, ["#EBCFB6", "#E6BD9D", "#DDA987", "#D29673"][i % 4], x, 0.14, -0.4, 0.06);
    k.box(width + 0.05, 0.14, 2.85, "#9A5B45", x, h + 0.12, -0.4);
    k.glaze("front", x, 0.5, 0.96, width - 0.4, h - 0.62, 2, i + 1, 0.32, 0.4);
  }
  const top = 1.25 + (roleCount - 1) * 0.72;
  k.glaze("right", 2.6, 0.5, -0.4, 2, top - 0.62, 4, roleCount, 0.32, 0.4);
  const x = 2.6 - width / 2;
  k.tube(0.025, 0.035, 1.1, "#6E5A52", x, top + 0.26, -0.4, 8); k.box(0.6, 0.36, 0.03, "#C4553F", x + 0.32, top + 0.96, -0.4);
  bush(k, -2.7, 1.6); bush(k, 2.7, 1.7, 0.2); bush(k, 0, 1.7, 0.2);
}

export function contactGate(k) {
  k.soft(5.4, 0.14, 2.2, "#EFE3D3", 0, 0, 0, 0.06);
  [-1.25, 1.25].forEach((x) => {
    k.soft(0.62, 2, 0.62, "#F1DFCD", x, 0.12, 0, 0.06); k.box(0.8, 0.14, 0.8, "#386F70", x, 2.1, 0);
    for (let i = 0; i < 6; i += 1) k.soft(0.09, 0.72, 0.07, "#FFF8EE", Math.sign(x) * (1.75 + i * 0.17), 0.12, 0, 0.03);
    k.box(1.05, 0.07, 0.05, "#FFF8EE", Math.sign(x) * 2.18, 0.56, 0);
  });
  k.add(new k.THREE.TorusGeometry(1.25, 0.17, 10, 32, Math.PI), "#4F9488", 0, 2.2, 0);
  k.soft(1, 0.64, 0.12, "#FFF8EE", 0, 2.36, 0, 0.05);
  k.box(0.58, 0.05, 0.04, "#C4553F", -0.22, 2.74, 0.08, { rz: -0.5 }); k.box(0.58, 0.05, 0.04, "#C4553F", 0.22, 2.74, 0.08, { rz: 0.5 });
  k.tube(0.05, 0.05, 0.6, "#6E5A52", -1.95, 0.12, 0.75, 8); k.soft(0.36, 0.42, 0.44, "#C4553F", -1.95, 0.68, 0.75, 0.12);
}
