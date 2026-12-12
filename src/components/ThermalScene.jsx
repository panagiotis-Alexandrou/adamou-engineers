import { Component, useCallback, useEffect, useLayoutEffect, useMemo, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
/* ------------------------------------------------------------------ */
/* Sequence                                                            */
/* ------------------------------------------------------------------ */

const STEPS = [
  { id: "panels", name: "Insulated Panels", note: "Τοποθέτηση θερμομονωτικών πάνελ περιμετρικά." },
  { id: "floor", name: "Anti-slip Floor", note: "Τοποθέτηση ειδικών αντιολισθητικών δαπέδων." },
  { id: "door", name: "Cold Room Door", note: "Τοποθέτηση ψυκτικής πόρτας, ανοιγόμενης ή συρόμενης." },
  { id: "evaporator", name: "Evaporator", note: "Τοποθέτηση εξατμιστή. Εσωτερική ψυκτική μονάδα." },
  { id: "condenser", name: "Condensing Unit", note: "Τοποθέτηση συμπυκνωτικής μονάδας. Εξωτερική ψυκτική μονάδα." },
  { id: "piping", name: "Refrigerant Piping", note: "Ψυκτικές σωληνώσεις." },
  { id: "electrical", name: "Electrical", note: "Ηλεκτρολογικές εγκαταστάσεις, αισθητήρες παρακολούθησης θερμοκρασίας, φωτισμός κλπ." },
  { id: "shelves", name: "Storage Shelves", note: "Τοποθέτηση ειδικών αποθηκευτικών ραφιών, εάν χρειάζεται." },
  { id: "startup", name: "Testing & Start-up", note: "Έλεγχος και εκκίνηση." },
];

const LAST = STEPS.length - 1;
const LEAD = 0.4; // seconds of empty stage before step 1
const BUILD = 1.7; // each step eases in over this long
const PERIOD = 3.4; // step start to next step start (1.7s hold to read)
const END = LEAD + STEPS.length * PERIOD; // finished room rests from here

const clamp01 = (x) => (x < 0 ? 0 : x > 1 ? 1 : x);
const ease = (x) => {
  const v = clamp01(x);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
};
const progressAt = (t) => STEPS.map((_, i) => ease((t - LEAD - i * PERIOD) / BUILD));
const stepAt = (t) => Math.max(0, Math.min(LAST, Math.floor((t - LEAD) / PERIOD)));

const BASE_YAW = -0.42;
const BASE_PITCH = 0.24;
const PITCH_MIN = -0.05;
const PITCH_MAX = 0.36;
const HALF_W = 2.5; // framing, world units
const HALF_H = 1.6;

/* ------------------------------------------------------------------ */
/* Fallback                                                            */
/* ------------------------------------------------------------------ */

class SceneBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) return <FallbackMark />;
    return this.props.children;
  }
}

function FallbackMark() {
  return (
    <div className="hero-fallback" aria-hidden="true">
      <img className="hero-fallback-mark" src="/mark.png" alt="" width="120" height="148" />
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Model                                                               */
/* ------------------------------------------------------------------ */

const INK_LINE = "#cfd8e2";
const SEAM_LINE = "#4d5a68";
const METAL = "#b4bfcb";

const lineMat = (color) => new THREE.LineBasicMaterial({ color });

/** Flat [a, b, a, b, ...] vertex pairs -> segments split into `steps` pieces so drawRange reveals smoothly. */
function segments(pairs, material, steps = 1) {
  const out = [];
  const a = new THREE.Vector3();
  const b = new THREE.Vector3();
  const p = new THREE.Vector3();
  const q = new THREE.Vector3();
  for (let i = 0; i < pairs.length; i += 2) {
    a.fromArray(pairs[i]);
    b.fromArray(pairs[i + 1]);
    for (let s = 0; s < steps; s++) {
      p.lerpVectors(a, b, s / steps);
      q.lerpVectors(a, b, (s + 1) / steps);
      out.push(p.x, p.y, p.z, q.x, q.y, q.z);
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute("position", new THREE.Float32BufferAttribute(out, 3));
  const mesh = new THREE.LineSegments(geometry, material);
  mesh.userData.total = out.length / 3;
  return mesh;
}

function pairsFromEdges(boxGeometry, angle = 1) {
  const edges = new THREE.EdgesGeometry(boxGeometry, angle);
  const attr = edges.getAttribute("position");
  const pairs = [];
  for (let i = 0; i < attr.count; i++) pairs.push([attr.getX(i), attr.getY(i), attr.getZ(i)]);
  edges.dispose();
  boxGeometry.dispose();
  return pairs;
}

function translatePairs(pairs, x, y, z) {
  return pairs.map(([px, py, pz]) => [px + x, py + y, pz + z]);
}

function rectPairs(x0, x1, z0, z1, y) {
  const c = [
    [x0, y, z0],
    [x1, y, z0],
    [x1, y, z1],
    [x0, y, z1],
  ];
  const out = [];
  for (let i = 0; i < 4; i++) out.push(c[i], c[(i + 1) % 4]);
  return out;
}

function circlePairs(radius, y, count) {
  const out = [];
  for (let i = 0; i < count; i++) {
    const a0 = (i / count) * Math.PI * 2;
    const a1 = ((i + 1) / count) * Math.PI * 2;
    out.push([Math.cos(a0) * radius, y, Math.sin(a0) * radius], [Math.cos(a1) * radius, y, Math.sin(a1) * radius]);
  }
  return out;
}

function rectPolyline(x0, x1, z0, z1, y, per) {
  const pts = [];
  const side = (ax, az, bx, bz) => {
    for (let i = 0; i < per; i++) {
      const k = i / per;
      pts.push(new THREE.Vector3(ax + (bx - ax) * k, y, az + (bz - az) * k));
    }
  };
  side(x0, z0, x1, z0);
  side(x1, z0, x1, z1);
  side(x1, z1, x0, z1);
  side(x0, z1, x0, z0);
  pts.push(pts[0].clone());
  return pts;
}

function polyline(points, material) {
  const geometry = new THREE.BufferGeometry().setFromPoints(points);
  const line = new THREE.Line(geometry, material);
  line.userData.total = points.length;
  return line;
}

const setDraw = (line, p) => {
  const n = Math.floor((line.userData.total * clamp01(p)) / 2) * 2;
  line.geometry.setDrawRange(0, n);
  line.visible = n >= 2;
};

const setDrawPoly = (line, p) => {
  const t = clamp01(p);
  const n = t >= 1 ? line.userData.total : Math.floor(line.userData.total * t);
  line.geometry.setDrawRange(0, n);
  line.visible = n >= 2;
};

const grow = (object, axis, p) => {
  object.visible = p > 0.001;
  object.scale[axis] = Math.max(p, 0.001);
};

function buildColdRoom(radial) {
  const W = 2.7;
  const H = 1.85;
  const D = 2.15;
  const parts = {};

  const offset = new THREE.Group();
  offset.position.set(-0.475, -0.95, 0);
  const pivot = new THREE.Group();
  pivot.add(offset);

  /* 1 Floor */
  const floor = new THREE.Group();
  const slabFill = new THREE.Mesh(
    new THREE.BoxGeometry(4.1, 0.1, 2.6),
    new THREE.MeshStandardMaterial({ color: "#1d2630", roughness: 0.95, metalness: 0, transparent: true, opacity: 0 }),
  );
  slabFill.position.set(0.55, -0.05, 0);
  const slabEdges = segments(translatePairs(pairsFromEdges(new THREE.BoxGeometry(4.1, 0.1, 2.6)), 0.55, -0.05, 0), lineMat(INK_LINE), 8);
  const roomLine = segments(rectPairs(-W / 2, W / 2, -D / 2, D / 2, 0.004), lineMat("#6f7e8d"), 6);
  floor.add(slabFill, slabEdges);
  offset.add(floor, roomLine);
  const deck = new THREE.Group();
  const deckFill = new THREE.Mesh(
    new THREE.BoxGeometry(W - 0.12, 0.045, D - 0.12).translate(0, 0.028, 0),
    new THREE.MeshStandardMaterial({ color: "#465462", roughness: 0.72, metalness: 0.08, transparent: true, opacity: 0 }),
  );
  const tread = [];
  for (let x = -W / 2 + 0.28; x < W / 2 - 0.05; x += 0.42) tread.push([x, 0.052, -D / 2 + 0.1], [x, 0.052, D / 2 - 0.1]);
  for (let z = -D / 2 + 0.28; z < D / 2 - 0.05; z += 0.4) tread.push([-W / 2 + 0.1, 0.052, z], [W / 2 - 0.1, 0.052, z]);
  const deckLines = segments(tread, lineMat("#9aabbd"), 3);
  deck.add(deckFill, deckLines);
  offset.add(deck);
  Object.assign(parts, { floor, slabFill, slabEdges, roomLine, deck, deckFill, deckLines });

  /* 2 Shell */
  const shell = new THREE.Group();
  const shellFill = new THREE.Mesh(
    new THREE.BoxGeometry(W, H, D).translate(0, H / 2, 0),
    new THREE.MeshStandardMaterial({
      color: "#2a3643",
      roughness: 1,
      metalness: 0,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
      depthWrite: false,
    }),
  );
  const shellEdges = segments(translatePairs(pairsFromEdges(new THREE.BoxGeometry(W, H, D)), 0, H / 2, 0), lineMat(INK_LINE));
  const seamPairs = [];
  const vertical = (x, z) => seamPairs.push([x, 0, z], [x, H, z]);
  [-1.05, 0.45, 0.9].forEach((x) => vertical(x, D / 2));
  [-0.9, -0.45, 0, 0.45, 0.9].forEach((x) => vertical(x, -D / 2));
  [-0.54, 0, 0.54].forEach((z) => {
    vertical(W / 2, z);
    vertical(-W / 2, z);
  });
  [-0.45, 0.45].forEach((x) => seamPairs.push([x, H, -D / 2], [x, H, D / 2]));
  const seams = segments(seamPairs, lineMat(SEAM_LINE));
  shell.add(shellFill, shellEdges, seams);
  offset.add(shell);
  Object.assign(parts, { shell, shellFill });

  /* 3 Door */
  const door = new THREE.Group();
  door.position.set(-0.75, 0.02, D / 2);
  const leafPivot = new THREE.Group();
  const leaf = new THREE.Mesh(
    new THREE.BoxGeometry(0.9, 1.5, 0.07).translate(0.45, 0.75, 0.035),
    new THREE.MeshStandardMaterial({ color: "#2a3541", roughness: 0.8, metalness: 0.1 }),
  );
  const leafEdges = segments(translatePairs(pairsFromEdges(new THREE.BoxGeometry(0.9, 1.5, 0.07)), 0.45, 0.75, 0.035), lineMat(INK_LINE));
  const frame = segments(translatePairs(pairsFromEdges(new THREE.BoxGeometry(1.02, 1.58, 0.03)), 0.45, 0.79, 0.015), lineMat("#8ea0b3"));
  leafPivot.add(leaf, leafEdges, frame);
  const handle = new THREE.Group();
  handle.position.set(0.78, 0.78, 0.07);
  const metal = new THREE.MeshStandardMaterial({ color: METAL, roughness: 0.4, metalness: 0.35 });
  const plate = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.016), metal);
  plate.position.z = 0.008;
  const grip = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.24, 0.034), metal);
  grip.position.z = 0.04;
  handle.add(plate, grip);
  door.add(leafPivot, handle);
  offset.add(door);
  Object.assign(parts, { door, leafPivot, handle });

  /* 4 Coil (evaporator) */
  const coil = new THREE.Group();
  coil.position.set(0, 1.6, 0);
  const pipeMat = new THREE.MeshStandardMaterial({ color: "#d3dce5", roughness: 0.4, metalness: 0.3 });
  const plateMat = new THREE.MeshStandardMaterial({ color: "#8996a4", roughness: 0.6, metalness: 0.25 });
  // Pipes run front to back so their spacing reads from the camera; the header sits at the back wall.
  const pipeCount = 7;
  const pipeGeometry = new THREE.CylinderGeometry(0.03, 0.03, 1.7, radial).rotateX(Math.PI / 2).translate(0, 0, 0.85);
  const pipes = [];
  for (let i = 0; i < pipeCount; i++) {
    const pipe = new THREE.Mesh(pipeGeometry, pipeMat);
    pipe.position.set(-0.95 + (i * 1.9) / (pipeCount - 1), 0, -0.85);
    coil.add(pipe);
    pipes.push(pipe);
  }
  const header = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 2.05, radial).rotateZ(Math.PI / 2), pipeMat);
  header.position.set(0, 0, -0.85);
  const endPlate = new THREE.Mesh(new THREE.BoxGeometry(2.05, 0.12, 0.02), plateMat);
  endPlate.position.set(0, 0, 0.85);
  const stub = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.4, radial).rotateZ(Math.PI / 2), pipeMat);
  stub.position.set(1.2, 0, -0.85);
  coil.add(header, endPlate, stub);
  offset.add(coil);
  const control = new THREE.Group();
  control.position.set(1.05, 1.2, D / 2);
  const panelMat = new THREE.MeshStandardMaterial({ color: "#1c2833", roughness: 0.45, metalness: 0.25 });
  const panel = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.2, 0.045), panelMat);
  const screen = new THREE.Mesh(
    new THREE.BoxGeometry(0.16, 0.08, 0.012),
    new THREE.MeshStandardMaterial({ color: "#7ec8ff", emissive: "#2f6dff", emissiveIntensity: 0.55, roughness: 0.35 }),
  );
  screen.position.set(0, 0.02, 0.028);
  control.add(panel, screen);
  offset.add(control);
  const lampMat = new THREE.MeshStandardMaterial({
    color: "#f7f9fc",
    emissive: "#d7e6ff",
    emissiveIntensity: 0,
    roughness: 0.3,
  });
  const lights = [-0.5, 0.45].map((x) => {
    const lamp = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.035, 0.14), lampMat);
    lamp.position.set(x, 1.7, 0.1);
    return lamp;
  });
  const sensor = new THREE.Mesh(
    new THREE.SphereGeometry(0.035, 12, 10),
    new THREE.MeshStandardMaterial({ color: "#9fd0ff", emissive: "#3d7dff", emissiveIntensity: 0.15, roughness: 0.4 }),
  );
  sensor.position.set(1.2, 1.25, D / 2 - 0.04);
  const electrical = new THREE.Group();
  electrical.add(...lights, sensor);
  offset.add(electrical);
  const rackPairs = (x0, x1, z0, z1, h) => {
    const pairs = [];
    [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].forEach(([x, z]) => pairs.push([x, 0.06, z], [x, h, z]));
    [0.48, 0.92, 1.32].forEach((y) => {
      pairs.push([x0, y, z0], [x1, y, z0], [x1, y, z0], [x1, y, z1], [x1, y, z1], [x0, y, z1], [x0, y, z1], [x0, y, z0]);
    });
    return pairs;
  };
  const racks = new THREE.Group();
  racks.add(segments([...rackPairs(-1.15, -0.4, -0.95, -0.58, 1.42), ...rackPairs(0.25, 1.05, -0.95, -0.58, 1.42)], lineMat(INK_LINE)));
  offset.add(racks);
  Object.assign(parts, { coil, pipes, header, endPlate, stub, control, electrical, lights, sensor, lampMat, racks });

  /* 5 Set points */
  const setpoints = new THREE.Group();
  const temps = [
    ["#4c8dff", 1.28],
    ["#8a5cff", 0.95],
    ["#ff5b73", 0.62],
  ].map(([color, y]) => polyline(rectPolyline(-1.22, 1.22, -0.95, 0.95, y, 14), lineMat(color)));
  temps.forEach((line) => setpoints.add(line));
  offset.add(setpoints);
  Object.assign(parts, { setpoints, temps });

  /* 6 Condenser */
  const condenser = new THREE.Group();
  condenser.position.set(1.95, 0, 0.05);
  const rise = new THREE.Group();
  const body = new THREE.Mesh(
    new THREE.BoxGeometry(0.72, 0.8, 0.72).translate(0, 0.4, 0),
    new THREE.MeshStandardMaterial({ color: "#1f2933", roughness: 0.7, metalness: 0.2 }),
  );
  const bodyEdges = segments(translatePairs(pairsFromEdges(new THREE.BoxGeometry(0.72, 0.8, 0.72)), 0, 0.4, 0), lineMat(INK_LINE));
  const louvres = [];
  for (let y = 0.14; y < 0.7; y += 0.07) {
    louvres.push([-0.28, y, 0.362], [0.28, y, 0.362]);
    louvres.push([0.362, y, -0.28], [0.362, y, 0.28]);
  }
  rise.add(body, bodyEdges, segments(louvres, lineMat("#6f7e8d")));
  const fan = new THREE.Group();
  fan.position.y = 0.8;
  const shroudGeometry = new THREE.CylinderGeometry(0.28, 0.28, 0.09, radial * 2, 1, true).translate(0, 0.045, 0);
  const shroud = segments(pairsFromEdges(shroudGeometry, 30), lineMat(INK_LINE));
  const guardPairs = [...circlePairs(0.1, 0.09, 24), ...circlePairs(0.19, 0.09, 32)];
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    guardPairs.push([Math.cos(a) * 0.04, 0.09, Math.sin(a) * 0.04], [Math.cos(a) * 0.28, 0.09, Math.sin(a) * 0.28]);
  }
  const guard = segments(guardPairs, lineMat("#8ea0b3"));
  const blades = new THREE.Group();
  blades.position.y = 0.05;
  const bladeMat = new THREE.MeshStandardMaterial({ color: "#8996a4", roughness: 0.55, metalness: 0.3, side: THREE.DoubleSide });
  const bladeGeometry = new THREE.BoxGeometry(0.17, 0.008, 0.065).translate(0.13, 0, 0);
  for (let i = 0; i < 5; i++) {
    const blade = new THREE.Mesh(bladeGeometry, bladeMat);
    blade.rotation.y = (i / 5) * Math.PI * 2;
    blade.rotateX(0.32);
    blades.add(blade);
  }
  const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.05, radial), bladeMat);
  blades.add(hub);
  fan.add(shroud, guard, blades);
  condenser.add(rise, fan);
  const runMat = lineMat("#9aabbd");
  // Two refrigerant lines leave the unit, climb outside the wall, and enter beside the coil header.
  const runs = [0, 1].map((i) =>
    polyline(
      [
        new THREE.Vector3(1.59, 0.5 + i * 0.1, -0.02 + i * 0.1),
        new THREE.Vector3(1.47 - i * 0.05, 0.5 + i * 0.1, -0.02 + i * 0.1),
        new THREE.Vector3(1.47 - i * 0.05, 1.64 - i * 0.08, -0.02 + i * 0.1),
        new THREE.Vector3(1.47 - i * 0.05, 1.64 - i * 0.08, -0.85),
        new THREE.Vector3(1.35, 1.64 - i * 0.08, -0.85),
      ],
      runMat,
    ),
  );
  offset.add(condenser, ...runs);
  Object.assign(parts, { condenser, rise, fan, blades, runs });

  const apply = (p) => {
    const [panels, floorP, doorP, evap, unit, pipesP, power, shelves, start] = p;
    // 1 Insulated panels around the perimeter
    setDraw(roomLine, panels);
    grow(shell, "y", panels);
    shellFill.material.opacity = 0.3 * clamp01(panels * 2);
    // 2 Anti-slip floor inside the room, and the pad it sits on
    parts.floor.visible = floorP > 0.001;
    setDraw(slabEdges, floorP);
    slabFill.material.opacity = 0.95 * clamp01(floorP * 1.2);
    deck.visible = floorP > 0.001;
    deckFill.material.opacity = 0.96 * clamp01(floorP * 1.15);
    setDraw(deckLines, floorP);
    // 3 Hinged cold-room door
    door.visible = doorP > 0.001;
    grow(leafPivot, "x", clamp01(doorP / 0.7));
    grow(handle, "x", clamp01((doorP - 0.7) / 0.3));
    handle.scale.set(handle.scale.x, handle.scale.x, handle.scale.x);
    // 4 Evaporator inside, on the ceiling
    coil.visible = evap > 0.001;
    grow(header, "x", clamp01(evap / 0.35));
    pipes.forEach((pipe, i) => grow(pipe, "z", clamp01((evap - (i / (pipeCount - 1)) * 0.45) / 0.55)));
    grow(endPlate, "y", clamp01((evap - 0.6) / 0.4));
    grow(stub, "x", clamp01((evap - 0.55) / 0.45));
    // 5 Condensing unit outside
    condenser.visible = unit > 0.001;
    grow(rise, "y", clamp01(unit / 0.55));
    const fanP = clamp01((unit - 0.42) / 0.58);
    fan.visible = fanP > 0.001;
    fan.scale.set(Math.max(fanP, 0.001), Math.max(fanP, 0.001), Math.max(fanP, 0.001));
    blades.visible = fanP > 0.8;
    // 6 Refrigerant lines from the outdoor unit into the room
    runs.forEach((line, i) => setDrawPoly(line, (pipesP - i * 0.08) / 0.85));
    // 7 Controller, lights, and a temperature sensor
    grow(control, "y", power);
    electrical.visible = power > 0.12;
    lights.forEach((lamp) => {
      lamp.visible = power > 0.28;
    });
    lampMat.emissiveIntensity = power > 0.28 ? 0.25 + 0.85 * clamp01((power - 0.28) / 0.6) : 0;
    sensor.visible = power > 0.62;
    // 8 Storage racks, when the room needs them
    grow(racks, "y", shelves);
    // 9 Temperature check, then the fan is free to turn
    setpoints.visible = start > 0.001;
    temps.forEach((line, i) => setDrawPoly(line, (start - i * 0.16) / 0.55));
  };

  const dispose = () => {
    pivot.traverse((node) => {
      if (node.geometry) node.geometry.dispose();
      const material = node.material;
      if (Array.isArray(material)) material.forEach((m) => m.dispose());
      else if (material) material.dispose();
    });
  };

  apply(STEPS.map(() => 0));
  return { pivot, blades, apply, dispose };
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

function CameraRig() {
  const camera = useThree((state) => state.camera);
  const size = useThree((state) => state.size);
  useLayoutEffect(() => {
    const aspect = Math.max(size.width, 1) / Math.max(size.height, 1);
    const tan = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    const distance = Math.max(HALF_H / tan, HALF_W / (tan * aspect)) * 1.12;
    camera.position.set(0, 0.7, distance);
    camera.lookAt(0, 0, 0);
    camera.updateProjectionMatrix();
  }, [camera, size]);
  return null;
}

function Assembly({ sim, radial }) {
  const gl = useThree((state) => state.gl);
  const invalidate = useThree((state) => state.invalidate);
  const model = useMemo(() => buildColdRoom(radial), [radial]);

  useEffect(() => () => model.dispose(), [model]);

  useEffect(() => {
    sim.wake = invalidate;
    return () => {
      sim.wake = null;
    };
  }, [sim, invalidate]);

  // Drag turns the model. A press that never travels is left alone so links and taps are unaffected.
  useEffect(() => {
    const el = gl.domElement;
    const drag = { id: null, x: 0, y: 0, moved: false };

    const release = (event) => {
      if (drag.id === null) return;
      if (event?.pointerId != null && event.pointerId !== drag.id) return;
      const id = drag.id;
      const wasDrag = drag.moved;
      drag.id = null;
      drag.moved = false;
      if (el.hasPointerCapture?.(id)) {
        try {
          el.releasePointerCapture(id);
        } catch {
          /* already released */
        }
      }
      if (wasDrag) {
        sim.dragging = false;
        sim.onDrag?.(false);
        invalidate();
      }
    };
    const down = (event) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      if (drag.id !== null) return;
      drag.id = event.pointerId;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.moved = false;
    };
    const move = (event) => {
      if (event.pointerId !== drag.id) return;
      if (event.pointerType === "mouse" && (event.buttons & 1) === 0) {
        release(event);
        return;
      }
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!drag.moved) {
        if (Math.hypot(dx, dy) < (event.pointerType === "mouse" ? 5 : 8)) return;
        drag.moved = true;
        try {
          el.setPointerCapture(event.pointerId);
        } catch {
          /* pointer already gone */
        }
        sim.dragging = true;
        sim.onDrag?.(true);
      }
      sim.yaw += dx * 0.0075;
      sim.pitch = THREE.MathUtils.clamp(sim.pitch + dy * 0.0035, PITCH_MIN - BASE_PITCH, PITCH_MAX - BASE_PITCH);
      drag.x = event.clientX;
      drag.y = event.clientY;
      invalidate();
    };
    const onBlur = () => release();

    el.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", release);
    el.addEventListener("lostpointercapture", release);
    window.addEventListener("blur", onBlur);
    return () => {
      el.removeEventListener("pointerdown", down);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", release);
      el.removeEventListener("lostpointercapture", release);
      window.removeEventListener("blur", onBlur);
      if (drag.id !== null && el.hasPointerCapture?.(drag.id)) {
        try {
          el.releasePointerCapture(drag.id);
        } catch {
          /* already released */
        }
      }
      drag.id = null;
      if (sim.dragging) {
        sim.dragging = false;
        sim.onDrag?.(false);
      }
    };
  }, [gl, invalidate, sim]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.1);

    // Time-based progress. Scroll never touches this; drag and the pause button freeze it.
    if (sim.reduced) sim.t = END;
    else if (!sim.held && !sim.dragging && !sim.done) sim.t = Math.min(sim.t + delta, END);

    const done = sim.t >= END;
    const step = done ? LAST : stepAt(sim.t);
    if (done !== sim.done) sim.done = done;
    if (step !== sim.lastStep || done !== sim.lastDone) {
      sim.lastStep = step;
      sim.lastDone = done;
      sim.onStatus?.({ step, done });
    }
    model.apply(done ? STEPS.map(() => 1) : progressAt(sim.t));

    // Twist is kept after release; only eased toward its target.
    const k = 1 - Math.exp(-delta * 12);
    sim.curYaw += (sim.yaw - sim.curYaw) * k;
    sim.curPitch += (sim.pitch - sim.curPitch) * k;
    model.pivot.rotation.y = BASE_YAW + sim.curYaw;
    model.pivot.rotation.x = BASE_PITCH + sim.curPitch;

    // Condenser fan turns once it is built, and holds still while the user turns the model.
    const fanBuilt = done || sim.t > LEAD + LAST * PERIOD + BUILD * 0.25;
    if (fanBuilt && !sim.reduced && !sim.dragging && !sim.held) model.blades.rotation.y += delta * 2.4;

    if (sim.reduced && (Math.abs(sim.yaw - sim.curYaw) > 0.0005 || Math.abs(sim.pitch - sim.curPitch) > 0.0005)) {
      sim.wake?.();
    }
  });

  return <primitive object={model.pivot} />;
}

function Scene({ sim, active, simple, reduced, compact }) {
  return (
    <Canvas
      flat
      camera={{ position: [0, 0.5, 7], fov: 30, near: 0.1, far: 60 }}
      dpr={simple ? 1 : [1, 1.5]}
      gl={{ antialias: true, alpha: false, powerPreference: "high-performance" }}
      frameloop={active ? (reduced ? "demand" : "always") : "never"}
      onCreated={({ gl }) => gl.setClearColor(compact ? "#10243a" : "#0c1014", 1)}
    >
      <CameraRig />
      <ambientLight intensity={0.8} />
      <directionalLight position={[3, 4, 5]} intensity={1.15} color="#f2f5f8" />
      <directionalLight position={[-4, 1.5, -2]} intensity={0.25} color="#dfe6ee" />
      <Assembly sim={sim} radial={simple ? 10 : 16} />
    </Canvas>
  );
}

/* ------------------------------------------------------------------ */
/* Build key                                                           */
/* ------------------------------------------------------------------ */

function BuildKey({ status, held, dragging, reduced, onToggle }) {
  const { step, done } = status;
  const state = done ? "done" : dragging ? "turning" : held ? "paused" : "building";
  const label = { done: "Done", turning: "Turning", paused: "Paused", building: "Building" }[state];
  const note = done ? "Ο θάλαμος είναι έτοιμος. Σύρετε για να τον δείτε από κοντά." : STEPS[step].note;
  const progress = done ? "Complete" : `Step ${step + 1} of ${STEPS.length}`;

  return (
    <aside className="build-key" aria-label="Cold room build" data-state={state}>
      <div className="build-key-bar">
        <p className="build-key-title">
          Build <span>{progress}</span>
        </p>
        <p className="build-key-state">{label}</p>
        {reduced ? null : (
          <button type="button" className="key-btn" onClick={onToggle}>
            {done ? "Replay" : held ? "Continue" : "Pause"}
          </button>
        )}
      </div>
      <ol>
        {STEPS.map((item, index) => {
          const isNow = !done && index === step;
          const isDone = done || index < step;
          return (
            <li
              key={item.id}
              data-step={item.id}
              className={isNow ? "is-now" : isDone ? "is-done" : ""}
              aria-current={isNow ? "step" : undefined}
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              {item.name}
            </li>
          );
        })}
      </ol>
      <p className="build-key-note" lang="el">{note}</p>
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Stage                                                               */
/* ------------------------------------------------------------------ */

const motionQuery = "(prefers-reduced-motion: reduce)";

function useMedia(query, initial = false) {
  const [matches, setMatches] = useState(() => (typeof window === "undefined" ? initial : window.matchMedia(query).matches));
  useEffect(() => {
    const list = window.matchMedia(query);
    const onChange = () => setMatches(list.matches);
    onChange();
    list.addEventListener("change", onChange);
    return () => list.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

function Stage({ active, compact = false, onStatus }) {
  const reduced = useMedia(motionQuery);
  const simple = useMedia("(max-width: 900px)");
  const [sim] = useState(() => ({
    t: reduced ? END : 0,
    held: false,
    dragging: false,
    done: reduced,
    reduced,
    yaw: 0,
    pitch: 0,
    curYaw: 0,
    curPitch: 0,
    lastStep: -1,
    lastDone: null,
    wake: null,
    onStatus: null,
    onDrag: null,
  }));
  const [status, setStatus] = useState(() => (reduced ? { step: LAST, done: true } : { step: 0, done: false }));
  const [held, setHeld] = useState(false);
  const [dragging, setDragging] = useState(false);

  // Callbacks live on the shared object so the render loop never re-renders React per frame.
  sim.onStatus = (next) =>
    setStatus((prev) => {
      if (prev.step === next.step && prev.done === next.done) return prev;
      onStatus?.(next);
      return next;
    });
  sim.onDrag = setDragging;

  // Preference changes at runtime: reduced shows the finished room; clearing it replays once from the start.
  useLayoutEffect(() => {
    if (sim.reduced === reduced) return;
    sim.reduced = reduced;
    sim.held = false;
    setHeld(false);
    sim.lastStep = -1;
    sim.lastDone = null;
    if (reduced) {
      sim.t = END;
      sim.done = true;
      setStatus({ step: LAST, done: true });
    } else {
      sim.t = 0;
      sim.done = false;
      setStatus({ step: 0, done: false });
    }
    sim.wake?.();
  }, [reduced, sim]);

  const toggle = useCallback(() => {
    if (sim.done) {
      sim.t = 0;
      sim.done = false;
      sim.held = false;
      sim.lastStep = -1;
      sim.lastDone = null;
      setHeld(false);
      setStatus({ step: 0, done: false });
    } else {
      sim.held = !sim.held;
      setHeld(sim.held);
    }
    sim.wake?.();
  }, [sim]);

  const onKeyDown = (event) => {
    const turn = { ArrowLeft: [-0.1, 0], ArrowRight: [0.1, 0], ArrowUp: [0, -0.05], ArrowDown: [0, 0.05] }[event.key];
    if (!turn) return;
    event.preventDefault();
    sim.yaw += turn[0];
    sim.pitch = THREE.MathUtils.clamp(sim.pitch + turn[1], PITCH_MIN - BASE_PITCH, PITCH_MAX - BASE_PITCH);
    sim.wake?.();
  };

  return (
    <>
      <div
        className="stage-view"
        data-dragging={dragging ? "true" : "false"}
        role="group"
        aria-label="Cold room model. Drag, or use the arrow keys, to turn it."
        tabIndex={0}
        onKeyDown={onKeyDown}
      >
        <Scene sim={sim} active={active} simple={simple} reduced={reduced} compact={compact} />
      </div>
      {compact ? (
        <p className="room-hint">
          <span>
            <strong>{status.done ? "Ready" : STEPS[status.step].name}</strong>
            <span lang="el">{status.done ? "Ο θάλαμος είναι έτοιμος." : STEPS[status.step].note}</span>
          </span>
          {reduced ? null : (
            <button type="button" onClick={toggle}>
              {status.done ? "Replay" : held ? "Continue" : "Pause"}
            </button>
          )}
        </p>
      ) : (
        <BuildKey status={status} held={held} dragging={dragging} reduced={reduced} onToggle={toggle} />
      )}
    </>
  );
}

export default function ThermalField({ active = true, compact = false, onStatus }) {
  return (
    <SceneBoundary>
      <Stage active={active} compact={compact} onStatus={onStatus} />
    </SceneBoundary>
  );
}
