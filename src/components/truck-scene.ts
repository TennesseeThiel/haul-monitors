import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { BED, itemById, type ItemId } from '../data/pricing';
import type { Placed } from '../data/pack';
import { motionOk } from '../lib/motion';

/** The crew's truck. 1 unit = 1 foot, and the bed floor is y = 0. */

const COLOR = {
  orange: 0xee7b1d,
  orangeDeep: 0xd9640d,
  burnt: 0xb94c06,
  ink: 0x3a1a0a,
  cream: 0xfff1de,
  peach: 0xfbd7ac,
  sage: 0x6f8f72,
  slate: 0x4f6d7a,
  card: 0xd9a066,
  white: 0xfffaf3,
  seam: 0xb9ab9b,
  rust: 0x7d4a2c,
  steel: 0x6d6259,
  chrome: 0xd3cdc6,
  rim: 0xe6cb9f,
};

const materials = new Map<number, THREE.MeshStandardMaterial>();
const mat = (color: number) => {
  let m = materials.get(color);
  if (!m) materials.set(color, (m = new THREE.MeshStandardMaterial({ color, roughness: 0.78 })));
  return m;
};

function box(w: number, h: number, d: number, color: number, x = 0, y = 0, z = 0, radius = 0.08) {
  const r = Math.min(radius, w / 2.1, h / 2.1, d / 2.1);
  const mesh = new THREE.Mesh(new RoundedBoxGeometry(w, h, d, 3, r), mat(color));
  mesh.position.set(x, y, z);
  mesh.castShadow = mesh.receiveShadow = true;
  return mesh;
}

/** Each item is drawn centred on x/z with its base at y = 0. */
function buildItem(id: ItemId): THREE.Group {
  const g = new THREE.Group();
  const [l, w, h] = itemById[id].size;
  switch (id) {
    case 'couch':
      g.add(box(l, 1.1, w, COLOR.slate, 0, 0.75, 0, 0.2));
      g.add(box(l, h - 0.4, 0.8, COLOR.slate, 0, h / 2 + 0.2, -w / 2 + 0.4, 0.25));
      for (const s of [-1, 1]) {
        g.add(box(0.8, 1.9, w, COLOR.slate, s * (l / 2 - 0.4), 1.15, 0, 0.3));
        g.add(box(2.6, 0.5, 2, 0x64838f, s * 1.33, 1.5, 0.35, 0.18));
      }
      break;
    case 'mattress':
      g.add(box(l, h, 0.9, COLOR.cream, 0, h / 2, 0, 0.3));
      g.add(box(l + 0.03, 0.09, 0.93, COLOR.sage, 0, h * 0.3, 0, 0.04));
      g.add(box(l + 0.03, 0.09, 0.93, COLOR.sage, 0, h * 0.7, 0, 0.04));
      break;
    case 'fridge':
      g.add(box(l, h, w - 0.2, COLOR.cream, 0, h / 2, -0.1, 0.14));
      g.add(box(l - 0.1, h * 0.62, 0.16, 0xffffff, 0, h * 0.33, w / 2 - 0.15, 0.07));
      g.add(box(l - 0.1, h * 0.31, 0.16, 0xffffff, 0, h * 0.82, w / 2 - 0.15, 0.07));
      g.add(box(0.1, 1.2, 0.14, COLOR.ink, -0.95, h * 0.48, w / 2, 0.04));
      g.add(box(0.1, 0.7, 0.14, COLOR.ink, -0.95, h * 0.78, w / 2, 0.04));
      break;
    case 'washer': {
      g.add(box(l - 0.1, h, w - 0.1, COLOR.cream, 0, h / 2, 0, 0.14));
      g.add(box(l - 0.3, 0.35, 0.1, COLOR.sage, 0, h - 0.35, w / 2 - 0.05, 0.04));
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.13, 12, 36), mat(COLOR.ink));
      ring.position.set(0, h * 0.44, w / 2 - 0.02);
      const glass = new THREE.Mesh(new THREE.CircleGeometry(0.7, 36), mat(COLOR.slate));
      glass.position.set(0, h * 0.44, w / 2 - 0.03);
      g.add(ring, glass);
      break;
    }
    case 'dresser':
      g.add(box(l, h, w - 0.1, COLOR.burnt, 0, h / 2, -0.05, 0.08));
      for (let row = 0; row < 3; row++)
        for (const s of [-1, 1]) {
          const y = 0.55 + row * 0.92;
          g.add(box(l / 2 - 0.2, 0.76, 0.1, COLOR.orangeDeep, (s * l) / 4, y, w / 2 - 0.08, 0.04));
          g.add(box(0.4, 0.1, 0.12, COLOR.cream, (s * l) / 4, y, w / 2, 0.04));
        }
      break;
    case 'desk':
      g.add(box(l, 0.22, w, COLOR.card, 0, h - 0.11, 0, 0.06));
      for (const x of [-1, 1])
        for (const z of [-1, 1])
          g.add(box(0.24, h - 0.2, 0.24, COLOR.burnt, x * (l / 2 - 0.25), (h - 0.2) / 2, z * (w / 2 - 0.25), 0.05));
      break;
    case 'tv':
      g.add(box(l, h - 0.3, 0.25, COLOR.ink, 0, h / 2 + 0.15, 0, 0.06));
      g.add(box(l - 0.25, h - 0.55, 0.05, 0x5b7480, 0, h / 2 + 0.15, 0.13, 0.02));
      g.add(box(1.6, 0.12, 0.9, COLOR.ink, 0, 0.06, 0, 0.04));
      g.add(box(0.3, 0.4, 0.2, COLOR.ink, 0, 0.25, 0, 0.04));
      break;
    case 'box':
      g.add(box(l - 0.08, h, w - 0.08, COLOR.card, 0, h / 2, 0, 0.05));
      g.add(box(l - 0.06, h + 0.02, 0.28, COLOR.cream, 0, h / 2, 0, 0.03));
      break;
    case 'bag': {
      const geo = new THREE.SphereGeometry(0.95, 24, 18);
      const p = geo.attributes.position!;
      for (let i = 0; i < p.count; i++) {
        const y = p.getY(i);
        const a = Math.atan2(p.getZ(i), p.getX(i));
        const k = 1 + 0.05 * Math.sin(a * 7) * (y > 0 ? 1.4 : 0.6);
        p.setXYZ(i, p.getX(i) * k, y > 0 ? y * 0.8 : Math.max(y, -0.62), p.getZ(i) * k);
      }
      geo.computeVertexNormals();
      const body = new THREE.Mesh(geo, mat(COLOR.ink));
      body.position.y = 0.62;
      body.castShadow = body.receiveShadow = true;
      const knot = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.5, 9), mat(COLOR.ink));
      knot.position.y = 1.52;
      knot.rotation.x = Math.PI;
      const tie = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.05, 8, 18), mat(COLOR.orange));
      tie.position.y = 1.34;
      tie.rotation.x = Math.PI / 2;
      g.add(body, knot, tie);
      break;
    }
    case 'yard':
      // Fixed offsets, so a pile looks the same every time.
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4;
        const r = 0.36 * Math.sqrt(i);
        const s = 0.85 - r * 0.2;
        const leaf = new THREE.Mesh(new THREE.IcosahedronGeometry(s, 1), mat(i % 3 ? COLOR.sage : 0x87a67c));
        leaf.position.set(Math.cos(a) * r, s * 0.7 + (1.4 - r) * 0.45, Math.sin(a) * r);
        leaf.castShadow = leaf.receiveShadow = true;
        g.add(leaf);
      }
      for (let i = 0; i < 5; i++) {
        const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 2.4, 7), mat(COLOR.burnt));
        twig.position.set(Math.cos(i * 1.3) * 0.7, 1.35, Math.sin(i * 1.3) * 0.7);
        twig.rotation.set(Math.sin(i * 2) * 0.9, 0, Math.cos(i * 1.7));
        twig.castShadow = true;
        g.add(twig);
      }
      break;
  }
  return g;
}

function badgeTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 512;
  const ctx = c.getContext('2d')!;
  const disc = (r: number, color: string) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(256, 256, r, 0, Math.PI * 2);
    ctx.fill();
  };
  disc(254, '#ee7b1d');
  disc(214, '#fbd7ac');
  ctx.fillStyle = '#b94c06';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '900 104px "Archivo Variable", Arial Black, sans-serif';
  ctx.fillText('HAUL', 256, 210, 380);
  ctx.font = '900 64px "Archivo Variable", Arial Black, sans-serif';
  ctx.fillText('MONITORS', 256, 302, 380);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}

const GROUND = -3.45;
const CENTER = -4.7;
const CAB = BED.length / 2 + 0.45;
const REAR_AXLE = CAB - 5.6;
const FRONT_AXLE = CAB + 7.1;

/** Modelled on the crew's own white F-350 stake bed. */
function buildTruck() {
  const body = new THREE.Group();
  const wheels: THREE.Object3D[] = [];
  const L = BED.length;
  const W = BED.width;
  const half = W / 2 + 0.16;

  // Steel deck with a white edge.
  body.add(box(L + 0.2, 0.2, W + 0.2, COLOR.rust, 0, -0.11, 0, 0.03));
  for (const s of [-1, 1]) {
    body.add(box(L + 0.5, 0.46, 0.22, COLOR.white, 0, -0.27, s * (half + 0.08), 0.06));
    body.add(box(0.36, 0.2, 0.08, COLOR.orange, L / 2 - 0.3, -0.27, s * (half + 0.2), 0.03));
    body.add(box(0.36, 0.2, 0.08, 0xb3261a, -L / 2 + 0.3, -0.27, s * (half + 0.2), 0.03));
    // Four corrugated rails with daylight between them, on five posts.
    for (const y of [0.42, 1.4, 2.38, 3.5])
      for (const rib of [-1, 0, 1]) body.add(box(L, 0.2, 0.12, COLOR.white, 0, y + rib * 0.185, s * half, 0.055));
    for (let i = 0; i < 5; i++)
      body.add(box(0.24, 3.8, 0.12, COLOR.white, -L / 2 + 0.95 + i * 2.02, 1.88, s * (half + 0.12), 0.03));
  }
  body.add(box(0.2, 4, W + 0.55, COLOR.white, L / 2 + 0.15, 1.8, 0, 0.05));
  const gate = box(0.18, 3.5, W - 0.2, COLOR.steel, -L / 2 - 0.75, 1.35, 0, 0.04);
  gate.rotation.z = 0.06;
  body.add(gate);
  body.add(box(1.1, 0.24, 2.6, COLOR.ink, -L / 2 - 0.4, -0.75, 0, 0.05));

  // Cab and hood, extruded from the side profile with a real wheel arch.
  const cabW = 6.1;
  const profile = new THREE.Shape();
  profile.moveTo(0, -1.75);
  profile.lineTo(0, 2.55);
  profile.quadraticCurveTo(0.05, 3, 0.5, 3);
  profile.lineTo(2.75, 3);
  profile.quadraticCurveTo(3.1, 3, 3.3, 2.72);
  profile.lineTo(4.65, 1.2);
  profile.lineTo(8.8, 0.86);
  profile.quadraticCurveTo(9.35, 0.8, 9.4, 0.3);
  profile.lineTo(9.4, -1.2);
  profile.lineTo(8.72, -1.45);
  profile.absarc(7.1, GROUND + 1.36, 1.68, 0.36, Math.PI - 0.2, false);
  profile.lineTo(5.3, -1.75);
  profile.closePath();
  const cab = new THREE.Mesh(
    new THREE.ExtrudeGeometry(profile, {
      depth: cabW - 0.3,
      bevelEnabled: true,
      bevelSize: 0.12,
      bevelThickness: 0.15,
      bevelSegments: 5,
      curveSegments: 24,
    }),
    mat(COLOR.white),
  );
  cab.position.set(CAB, 0, -(cabW - 0.3) / 2);
  cab.castShadow = cab.receiveShadow = true;
  body.add(cab);

  const pane = new THREE.Shape();
  pane.moveTo(0.75, 1.3);
  pane.lineTo(4.15, 1.3);
  pane.lineTo(3.02, 2.62);
  pane.lineTo(0.75, 2.62);
  pane.closePath();
  const glass = new THREE.MeshStandardMaterial({ color: 0x35505c, roughness: 0.25, side: THREE.DoubleSide });
  const badge = new THREE.MeshStandardMaterial({ map: badgeTexture(), transparent: true, roughness: 0.8 });
  const side = cabW / 2;
  for (const s of [-1, 1]) {
    const win = new THREE.Mesh(new THREE.ShapeGeometry(pane), glass);
    win.position.set(CAB, 0, s * (side + 0.012));
    body.add(win);
    body.add(box(0.1, 1.36, 0.05, COLOR.white, CAB + 2.95, 1.94, s * (side + 0.02), 0.02));
    for (const x of [0.5, 4.5]) body.add(box(0.045, 2.75, 0.03, COLOR.seam, CAB + x, -0.2, s * (side + 0.005), 0.01));
    body.add(box(0.45, 0.1, 0.1, COLOR.ink, CAB + 1.05, 0.85, s * (side + 0.04), 0.03));
    const door = new THREE.Mesh(new THREE.CircleGeometry(0.98, 48), badge);
    door.position.set(CAB + 2.5, -0.35, s * (side + 0.02));
    if (s < 0) door.rotation.y = Math.PI;
    body.add(door);
    body.add(box(0.14, 0.95, 0.6, COLOR.ink, CAB + 3.75, 1.75, s * (side + 0.75), 0.05));
    for (const y of [1.45, 2.05]) body.add(box(0.06, 0.06, 0.75, COLOR.steel, CAB + 3.75, y, s * (side + 0.35), 0.02));
    body.add(box(0.12, 0.46, 0.85, COLOR.cream, CAB + 9.5, 0.12, s * 2.3, 0.05));
    body.add(box(0.12, 0.24, 0.85, COLOR.orange, CAB + 9.5, -0.28, s * 2.3, 0.05));
  }
  const run = 1.35;
  const rise = 1.52;
  const windshield = new THREE.Mesh(new THREE.PlaneGeometry(cabW - 0.75, Math.hypot(run, rise) - 0.25), glass);
  windshield.rotation.order = 'YXZ';
  windshield.rotation.set(-Math.atan2(run, rise), Math.PI / 2, 0);
  windshield.position.set(CAB + 3.98 + 0.1, 1.96 + 0.09, 0);
  body.add(windshield);
  body.add(box(0.1, 0.62, 3.4, COLOR.ink, CAB + 9.5, 0, 0, 0.04));
  for (const y of [-0.14, 0.12]) body.add(box(0.14, 0.07, 3.4, COLOR.steel, CAB + 9.52, y, 0, 0.02));
  body.add(box(0.5, 0.62, cabW + 0.15, COLOR.chrome, CAB + 9.65, -1.15, 0, 0.14));

  body.add(box(CAB + 13, 0.5, 2.9, COLOR.ink, 2.8, -1.05, 0, 0.08));

  const root = new THREE.Group();
  root.add(body);
  for (const x of [REAR_AXLE, FRONT_AXLE]) {
    for (const s of [-1, 1]) {
      const spin = new THREE.Group();
      const upright = new THREE.Group();
      upright.rotation.x = Math.PI / 2;
      const tire = new THREE.Mesh(new THREE.CylinderGeometry(1.36, 1.36, 0.85, 48), mat(COLOR.ink));
      const rim = new THREE.Mesh(new THREE.CylinderGeometry(0.82, 0.82, 0.89, 36), mat(COLOR.rim));
      const hub = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.3, 1, 20), mat(COLOR.steel));
      tire.castShadow = true;
      upright.add(tire, rim, hub);
      for (let i = 0; i < 6; i++) {
        const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.92, 12), mat(COLOR.ink));
        hole.position.set(Math.cos((i * Math.PI) / 3) * 0.56, 0, Math.sin((i * Math.PI) / 3) * 0.56);
        upright.add(hole);
      }
      spin.add(upright);
      spin.position.set(x, GROUND + 1.36, s * 2.62);
      wheels.push(spin);
      root.add(spin);
    }
  }
  return { root, body, wheels };
}

type Live = { id: ItemId; mesh: THREE.Group; target: THREE.Vector3; turn: number; vy: number; landed: boolean };
type Mode = 'arriving' | 'parked' | 'leaving' | 'gone';

export type TruckScene = {
  setLoad: (placed: Placed[]) => void;
  /** Drive off the page and turn up in the lot. Resolves once it is time to scroll. */
  go: () => Promise<void>;
  /** Drive away for good, after the form is sent. */
  wave: () => void;
  dispose: () => void;
};

const REST_YAW = -0.42;
const DRIVE_YAW = -0.08;
const REV_SECONDS = 0.34;

/**
 * One truck, two places it can be: `home` (the big badge) and `lot` (beside the form).
 * It drives to whichever one the visitor is looking at.
 */
export async function createTruckScene(home: HTMLElement, lot: HTMLElement): Promise<TruckScene> {
  await document.fonts.load('900 40px "Archivo Variable"').catch(() => undefined);
  const still = !motionOk();

  const canvas = document.createElement('canvas');
  canvas.className = 'truck-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.setClearColor(0, 0);

  const scene = new THREE.Scene();
  scene.add(new THREE.HemisphereLight(0xfff4e6, 0xd98a4a, 2.1));
  const sun = new THREE.DirectionalLight(0xffffff, 2.6);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.radius = 4;
  sun.shadow.normalBias = 0.04;
  Object.assign(sun.shadow.camera, { left: -15, right: 15, top: 13, bottom: -11, near: 1, far: 45 });
  scene.add(sun, sun.target);

  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(60, 60),
    new THREE.ShadowMaterial({ color: 0x8a3a05, opacity: 0.3 }),
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = GROUND;
  ground.receiveShadow = true;
  scene.add(ground);

  const { root, body, wheels } = buildTruck();
  const cargo = new THREE.Group();
  body.add(cargo);
  root.position.x = CENTER;
  const truck = new THREE.Group();
  truck.add(root);
  scene.add(truck);

  const puffGeometry = new THREE.IcosahedronGeometry(1, 2);
  const puffs = Array.from({ length: still ? 0 : 16 }, () => {
    const mesh = new THREE.Mesh(
      puffGeometry,
      new THREE.MeshStandardMaterial({ color: COLOR.cream, transparent: true, opacity: 0, roughness: 1 }),
    );
    mesh.visible = false;
    scene.add(mesh);
    return { mesh, age: 1, size: 1, vx: 0, vy: 0 };
  });
  let nextPuff = 0;
  let puffClock = 0;

  const camera = new THREE.PerspectiveCamera(26, 1, 1, 140);
  const focus = new THREE.Vector3(0, 0.6, 0);

  const live: Live[] = [];
  let slot = home;
  let mode: Mode = 'arriving';
  let x = 0;
  let speed = 0;
  let clock = 0;
  let enterX = -40;
  let exitX = 40;
  let yaw = REST_YAW;
  let yawTarget = REST_YAW;
  let bob = 0;
  let bobV = 0;
  let pitch = 0;
  let pitchV = 0;
  let frame = 0;
  let last = 0;
  let onScreen = true;
  let disposed = false;
  let keepPlace = false;
  let keepTimer = 0;
  let homeTimer = 0;
  let onClear: (() => void) | null = null;

  /**
   * Keeps the camera level with the truck and slides the picture over to match.
   * A fixed camera would stretch the truck as it drives toward the edge of a wide page.
   */
  let aim = () => {};

  /** The canvas runs the full width of the page, so the truck can cross all of it. */
  function resize() {
    const box = slot.getBoundingClientRect();
    if (!box.width || !box.height) return;
    const pageWidth = document.documentElement.clientWidth;
    const bleed = Math.round(box.height * 0.14);
    const height = box.height + bleed * 2;
    Object.assign(canvas.style, { left: `${-box.left}px`, top: `${-bleed}px`, width: `${pageWidth}px`, height: `${height}px` });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, Math.sqrt(5e6 / (pageWidth * height))));
    renderer.setSize(pageWidth, height, false);

    const half = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
    camera.aspect = box.width / box.height;
    const distance = Math.max(11.9 / (half * camera.aspect), 7.4 / half);
    camera.position.copy(focus).add(new THREE.Vector3(0, 0.5, 1).normalize().multiplyScalar(distance));
    camera.lookAt(focus);
    // Frame the truck for the slot, then draw everything around the slot too.
    const feetPerPixel = (2 * half * distance) / box.height;
    aim = () => {
      camera.position.x = x;
      camera.setViewOffset(box.width, box.height, -box.left - x / feetPerPixel, -bleed, pageWidth, height);
    };
    const middle = box.left + box.width / 2;
    enterX = -(middle * feetPerPixel + 14);
    exitX = (pageWidth - middle) * feetPerPixel + 14;
    wake();
  }

  function settle() {
    onClear?.();
    onClear = null;
  }

  function moveTo(next: HTMLElement) {
    slot = next;
    slot.appendChild(canvas);
    for (const p of puffs) p.mesh.visible = false;
    resize();
    speed = 0;
    x = still ? 0 : enterX;
    mode = still ? 'parked' : 'arriving';
    yaw = still ? REST_YAW : DRIVE_YAW;
    yawTarget = REST_YAW;
    settle();
    wake();
  }

  function leave() {
    if (still || mode === 'leaving' || mode === 'gone') return;
    mode = 'leaving';
    clock = 0;
    speed = 0;
    yawTarget = DRIVE_YAW;
    // The load jumps when the engine kicks.
    live.forEach((item, i) => (item.vy = Math.max(item.vy, 5 + (i % 3) * 1.6)));
    bobV -= 2.4;
    wake();
  }

  function puff(size: number, push: number) {
    const p = puffs[nextPuff];
    if (!p) return;
    nextPuff = (nextPuff + 1) % puffs.length;
    const rear = CENTER + REAR_AXLE - 2.2;
    p.age = 0;
    p.size = size * (0.8 + (nextPuff % 4) * 0.16);
    p.vx = -push * (0.7 + (nextPuff % 3) * 0.25);
    p.vy = 1.3 + (nextPuff % 5) * 0.4;
    p.mesh.position.set(x + rear * Math.cos(yaw), GROUND + 0.5, (nextPuff % 2 ? 2.4 : -0.6) - rear * Math.sin(yaw));
    p.mesh.visible = true;
  }

  function step(dt: number) {
    let busy = false;
    const beforeX = x;
    const beforeSpeed = speed;

    if (mode === 'arriving') {
      speed = -x * 3.2;
      x += -x * Math.min(1, dt * 3.2);
      if (Math.abs(x) < 0.02) {
        x = speed = 0;
        mode = 'parked';
      }
      busy = true;
    } else if (mode === 'leaving') {
      clock += dt;
      if (clock < REV_SECONDS) {
        x -= dt * 1.5;
        bob += Math.sin(clock * 95) * 0.035;
      } else {
        speed += 66 * dt;
        x += speed * dt;
      }
      puffClock += dt;
      if (puffClock > 0.055 && clock < 1) {
        puffClock = 0;
        puff(clock < REV_SECONDS ? 0.7 : 1.15, clock < REV_SECONDS ? 5 : 3);
      }
      if (x > exitX * 0.62) settle();
      if (x > exitX) {
        mode = 'gone';
        speed = 0;
        if (keepPlace) moveTo(lot);
        else follow();
      }
      busy = true;
    }
    for (const w of wheels) w.rotation.z -= (x - beforeX) / 1.36;
    if (mode === 'leaving' && clock < REV_SECONDS) for (const w of wheels.slice(0, 2)) w.rotation.z -= dt * 24;

    for (const p of puffs) {
      if (!p.mesh.visible) continue;
      p.age += dt * 1.5;
      p.mesh.position.x += p.vx * dt;
      p.mesh.position.y += p.vy * dt;
      // Shallow and square to the camera, so a puff left far behind the truck still looks round.
      const size = p.size * (0.35 + Math.sqrt(p.age) * 0.9);
      p.mesh.quaternion.copy(camera.quaternion);
      p.mesh.scale.set(size, size, size * 0.35);
      p.mesh.material.opacity = 0.85 * Math.max(0, 1 - p.age);
      if (p.age >= 1) p.mesh.visible = false;
      busy = true;
    }

    for (const item of live) {
      const p = item.mesh.position;
      const k = still ? 1 : Math.min(1, dt * 9);
      p.x += (item.target.x - p.x) * k;
      p.z += (item.target.z - p.z) * k;
      item.mesh.rotation.y += (item.turn - item.mesh.rotation.y) * k;
      if (still) p.y = item.target.y;
      else if (p.y > item.target.y || item.vy > 0) {
        item.vy -= 55 * dt;
        p.y += item.vy * dt;
        if (p.y <= item.target.y) {
          p.y = item.target.y;
          if (!item.landed) bobV -= 1.1 + itemById[item.id].floor * 0.09;
          item.landed = true;
          item.vy = item.vy < -7 ? -item.vy * 0.22 : 0;
        }
      } else p.y += (item.target.y - p.y) * k;
      if (p.distanceToSquared(item.target) > 1e-4 || item.vy || Math.abs(item.turn - item.mesh.rotation.y) > 1e-3) busy = true;
    }

    // Springs: the bed sinks under weight, the nose lifts on the gas and dips on the brake.
    bobV += (-bob * 170 - bobV * 11) * dt;
    bob += bobV * dt;
    const push = dt ? THREE.MathUtils.clamp(((speed - beforeSpeed) / dt) * 0.0009, -0.05, 0.06) : 0;
    pitchV += ((push - pitch) * 120 - pitchV * 9) * dt;
    pitch += pitchV * dt;
    body.position.y = still ? 0 : bob;
    body.rotation.z = still ? 0 : pitch + bob * 0.05;
    if (Math.abs(bob) + Math.abs(bobV) > 0.002 || Math.abs(pitch) + Math.abs(pitchV) > 0.001) busy = true;

    const turning = mode === 'arriving' && x < -9 ? DRIVE_YAW : yawTarget;
    yaw += (turning - yaw) * (still ? 1 : Math.min(1, dt * (mode === 'parked' ? 10 : 5)));
    if (Math.abs(turning - yaw) > 0.001) busy = true;

    truck.position.x = x;
    truck.rotation.y = yaw;
    truck.visible = mode !== 'gone';
    ground.position.x = x;
    sun.position.set(x - 7, 17, 12);
    sun.target.position.set(x, 0, 0);
    return busy && (mode !== 'gone' || puffs.some((p) => p.mesh.visible));
  }

  // Only draws while something is moving, so an idle page costs no battery.
  function tick(now: number) {
    frame = 0;
    if (disposed || !onScreen) return;
    // Small steps keep the springs steady, and let a slow phone skip frames instead of playing in slow motion.
    const passed = Math.min(0.25, (now - (last || now)) / 1000);
    last = now;
    const steps = Math.max(1, Math.ceil(passed / 0.017));
    let busy = false;
    for (let i = 0; i < steps; i++) busy = step(passed / steps);
    aim();
    renderer.render(scene, camera);
    if (busy || passed === 0) frame ||= requestAnimationFrame(tick);
    else last = 0;
  }
  function wake() {
    if (!frame && !disposed && onScreen) {
      last = 0;
      frame = requestAnimationFrame(tick);
    }
  }

  // Dragging works on the slot itself, because the canvas also covers the text.
  let dragX: number | null = null;
  const down = (e: PointerEvent) => {
    dragX = e.clientX;
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };
  const move = (e: PointerEvent) => {
    if (dragX === null || mode === 'leaving' || mode === 'gone') return;
    yawTarget = THREE.MathUtils.clamp(yawTarget + (e.clientX - dragX) * 0.007, -1.15, 0.75);
    dragX = e.clientX;
    wake();
  };
  const up = () => (dragX = null);
  const listeners = new AbortController();
  for (const el of [home, lot]) {
    const options = { signal: listeners.signal };
    el.addEventListener('pointerdown', down, options);
    el.addEventListener('pointermove', move, options);
    el.addEventListener('pointerup', up, options);
    el.addEventListener('pointercancel', up, options);
  }
  addEventListener('resize', resize, { signal: listeners.signal });
  canvas.addEventListener('webglcontextrestored', wake, { signal: listeners.signal });

  const sizes = new ResizeObserver(resize);
  sizes.observe(home);
  sizes.observe(lot);
  const seen = new IntersectionObserver((entries) => {
    onScreen = entries.at(-1)!.isIntersecting;
    wake();
  });
  seen.observe(canvas);

  const share = new Map<Element, number>([[home, 0], [lot, 0]]);
  function follow() {
    if (keepPlace) return;
    const homeShare = share.get(home)!;
    const lotShare = share.get(lot)!;
    if (slot === lot) {
      // On a tall window both places can be in view at once. The big badge wins.
      if (homeShare > 0.55 || (homeShare > 0.3 && (mode === 'gone' || lotShare < 0.15))) moveTo(home);
      return;
    }
    if (lotShare > 0.3 && homeShare < 0.15) return moveTo(lot);
    // They clicked, then scrolled straight back up. Bring the truck home once the page is still.
    if (mode !== 'gone') return;
    clearTimeout(homeTimer);
    homeTimer = window.setTimeout(() => {
      if (!disposed && !keepPlace && slot === home && mode === 'gone' && share.get(home)! > 0.3) moveTo(home);
    }, 800);
  }
  const looking = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) share.set(entry.target, entry.isIntersecting ? entry.intersectionRatio : 0);
      if (keepPlace && share.get(lot)! > 0.3 && share.get(home)! < 0.15) release();
      else follow();
    },
    { threshold: [0, 0.15, 0.31, 0.6] },
  );
  looking.observe(home);
  looking.observe(lot);

  /** While the page scrolls to the form, don't let the truck turn back for home. */
  function hold() {
    keepPlace = true;
    clearTimeout(keepTimer);
    keepTimer = window.setTimeout(release, 2600);
  }
  function release() {
    clearTimeout(keepTimer);
    keepPlace = false;
    follow();
  }

  moveTo(home);

  return {
    go() {
      if (slot === lot) return Promise.resolve();
      hold();
      // Already scrolled past the truck, or it is still pulling in: skip the show.
      if (still || share.get(home)! < 0.4) {
        moveTo(lot);
        return Promise.resolve();
      }
      return new Promise<void>((resolve) => {
        onClear = resolve;
        leave();
      });
    },
    wave() {
      if (slot === lot) leave();
    },
    setLoad(placed) {
      const spare = [...live];
      const next: Live[] = [];
      for (const spot of placed) {
        if (!spot) continue;
        const target = new THREE.Vector3(spot.x, spot.y, spot.z);
        const turn = spot.turned ? Math.PI / 2 : 0;
        const found = spare.findIndex((s) => s.id === spot.id);
        if (found >= 0) {
          const [item] = spare.splice(found, 1);
          Object.assign(item!, { target, turn });
          next.push(item!);
        } else {
          const mesh = buildItem(spot.id);
          mesh.position.set(target.x, still ? target.y : target.y + 9 + next.length * 0.05, target.z);
          mesh.rotation.y = still ? turn : turn + 0.5;
          cargo.add(mesh);
          next.push({ id: spot.id, mesh, target, turn, vy: 0, landed: false });
        }
      }
      for (const gone of spare) {
        cargo.remove(gone.mesh);
        gone.mesh.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
      }
      live.splice(0, live.length, ...next);
      wake();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      clearTimeout(keepTimer);
      clearTimeout(homeTimer);
      listeners.abort();
      sizes.disconnect();
      seen.disconnect();
      looking.disconnect();
      scene.traverse((o) => o instanceof THREE.Mesh && o.geometry.dispose());
      renderer.dispose();
      canvas.remove();
    },
  };
}
