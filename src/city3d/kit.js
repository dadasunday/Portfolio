import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

// Collects simple coloured shapes and joins them into one mesh, so a detailed building
// still costs the graphics card a single draw call. `y` is always the bottom of a shape.
export class Kit {
  constructor(x = 0, z = 0, windows = null) {
    this.origin = [x, z];
    this.windows = windows;
    this.parts = [];
  }

  add(geometry, color, x, y, z, { rx = 0, ry = 0, rz = 0 } = {}) {
    const part = geometry.index ? geometry.toNonIndexed() : geometry.clone();
    geometry.dispose();
    for (const name of Object.keys(part.attributes)) if (name !== "position" && name !== "normal") part.deleteAttribute(name);
    part.morphAttributes = {};
    part.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(rx, ry, rz)).setPosition(this.origin[0] + x, y, this.origin[1] + z));
    const { r, g, b } = new THREE.Color(color);
    const count = part.attributes.position.count;
    const colors = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) colors.set([r, g, b], i * 3);
    part.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    this.parts.push(part);
    return this;
  }

  box(w, h, d, color, x, y, z, turn) { return this.add(new THREE.BoxGeometry(w, h, d), color, x, y + h / 2, z, turn); }

  soft(w, h, d, color, x, y, z, radius = 0.08, turn = undefined) {
    return this.add(new RoundedBoxGeometry(w, h, d, 2, Math.min(radius, w / 2.1, h / 2.1, d / 2.1)), color, x, y + h / 2, z, turn);
  }

  tube(top, bottom, h, color, x, y, z, sides = 24, turn = undefined) { return this.add(new THREE.CylinderGeometry(top, bottom, h, sides), color, x, y + h / 2, z, turn); }

  ball(radius, color, x, y, z, detail = 2) { return this.add(new THREE.IcosahedronGeometry(radius, detail), color, x, y, z); }

  // A gabled roof whose ridge runs along x.
  gable(w, h, d, color, x, y, z) {
    const shape = new THREE.Shape([new THREE.Vector2(-d / 2, 0), new THREE.Vector2(d / 2, 0), new THREE.Vector2(0, h)]);
    const roof = new THREE.ExtrudeGeometry(shape, { depth: w, bevelEnabled: false });
    roof.translate(0, 0, -w / 2);
    return this.add(roof, color, x, y, z, { ry: Math.PI / 2 });
  }

  // Four sloping sides that meet at a flat top.
  hip(w, h, d, color, x, y, z, top = 0.45) {
    const roof = new THREE.CylinderGeometry(Math.SQRT1_2 * top, Math.SQRT1_2, 1, 4, 1).toNonIndexed();
    roof.rotateY(Math.PI / 4);
    roof.scale(w, h, d);
    roof.computeVertexNormals();
    return this.add(roof, color, x, y + h / 2, z);
  }

  // A grid of windows on one wall. `side` is the way the wall faces; x, y, z is its bottom centre.
  glaze(side, x, y, z, width, height, columns, rows, w = 0.3, h = 0.38, frame = "#FFF8EE") {
    const angle = { front: 0, right: Math.PI / 2, back: Math.PI, left: -Math.PI / 2 }[side];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const across = columns === 1 ? 0 : (column / (columns - 1) - 0.5) * (width - w);
        const wx = x + Math.cos(angle) * across;
        const wz = z - Math.sin(angle) * across;
        const wy = y + (rows === 1 ? height / 2 - h / 2 : (row / (rows - 1)) * (height - h));
        if (frame) this.box(w + 0.09, h + 0.09, 0.06, frame, wx, wy - 0.045, wz, { ry: angle });
        this.windows.push({ x: this.origin[0] + wx + Math.sin(angle) * 0.03, y: wy + h / 2, z: this.origin[1] + wz + Math.cos(angle) * 0.03, angle, w, h });
      }
    }
    return this;
  }

  build(material, { cast = true, receive = true } = {}) {
    const mesh = new THREE.Mesh(mergeGeometries(this.parts), material);
    this.parts.forEach((part) => part.dispose());
    mesh.castShadow = cast;
    mesh.receiveShadow = receive;
    return mesh;
  }
}
