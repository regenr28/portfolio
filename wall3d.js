// 3D wall of website screenshots for the hero (three.js).
// Falls back to the CSS wall if WebGL is missing, the screen is small,
// or the visitor prefers reduced motion (then it renders one still frame).
import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const hero = document.querySelector('.hero');
const canvas = document.getElementById('wall3d');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const COLUMNS = [
  ['img/southlake-desktop.jpg', 'img/highline-mobile.jpg', 'img/reeds-desktop.jpg', 'img/chicago-mobile.jpg'],
  ['img/waxed-desktop.jpg', 'img/allamerican-desktop.jpg', 'img/southlake-mobile.jpg', 'img/chicago-desktop.jpg'],
  ['img/allamerican-mobile.jpg', 'img/highline-desktop.jpg', 'img/waxed-mobile.jpg', 'img/reeds-mobile.jpg'],
];

function roundedPlane(w, h, r) {
  const s = new THREE.Shape();
  const x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const g = new THREE.ShapeGeometry(s, 6);
  const pos = g.attributes.position, uv = g.attributes.uv;
  for (let i = 0; i < pos.count; i++) uv.setXY(i, (pos.getX(i) - x) / w, (pos.getY(i) - y) / h);
  return g;
}

function start() {
  if (!hero || !canvas || window.innerWidth < 760) return;
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
  } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100);
  camera.position.set(0, 0, 18);

  const wall = new THREE.Group();
  wall.rotation.set(0.32, -0.48, -0.12);
  scene.add(wall);

  const loader = new THREE.TextureLoader();
  const shadowMat = new THREE.MeshBasicMaterial({ color: 0x050a28, transparent: true, opacity: 0.35 });
  const DESK = { w: 4.4, h: 2.75 }, MOB = { w: 1.65, h: 2.75 };
  const GAP = 0.45, COL_X = [-4.9, 0, 4.9];
  const columns = [];

  COLUMNS.forEach((files, ci) => {
    const col = new THREE.Group();
    col.position.x = COL_X[ci];
    let y = 0;
    // two copies so the column can loop without a gap
    for (let copy = 0; copy < 2; copy++) {
      files.forEach((src) => {
        const isMob = src.includes('mobile');
        const size = isMob ? MOB : DESK;
        const tex = loader.load(src, () => { if (reduce) render(); });
        tex.colorSpace = THREE.SRGBColorSpace;
        tex.anisotropy = 4;
        const mat = new THREE.MeshBasicMaterial({ map: tex });
        const card = new THREE.Mesh(roundedPlane(size.w, size.h, 0.12), mat);
        card.position.y = -y - size.h / 2;
        const shadow = new THREE.Mesh(roundedPlane(size.w, size.h, 0.12), shadowMat);
        shadow.position.set(0.18, card.position.y - 0.22, -0.25);
        col.add(shadow, card);
        y += size.h + GAP;
      });
    }
    col.userData.loop = y / 2;
    col.userData.speed = [0.32, 0.22, 0.4][ci];
    col.userData.offset = [0, 1.6, 0.8][ci];
    wall.add(col);
    columns.push(col);
  });

  function layout() {
    const w = hero.clientWidth, h = hero.clientHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    // keep the wall on the right, clear of the headline
    wall.position.x = Math.max(3.2, 2.2 + (w - 900) / 220);
    wall.position.y = 0.3;
  }

  const target = { x: 0, y: 0 }, current = { x: 0, y: 0 };
  hero.addEventListener('pointermove', (e) => {
    const r = hero.getBoundingClientRect();
    target.x = ((e.clientX - r.left) / r.width - 0.5) * 0.12;
    target.y = ((e.clientY - r.top) / r.height - 0.5) * 0.08;
  });
  hero.addEventListener('pointerleave', () => { target.x = 0; target.y = 0; });

  function place(t) {
    columns.forEach((col) => {
      const d = col.userData;
      col.position.y = 6 + ((t * d.speed + d.offset) % d.loop);
    });
  }
  function render() { renderer.render(scene, camera); }

  layout();
  place(0);
  hero.classList.add('webgl');
  window.addEventListener('resize', () => { layout(); if (reduce) render(); });

  if (reduce) { render(); return; }

  let visible = true, last = performance.now(), t = 0;
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; }).observe(hero);
  (function tick(now) {
    requestAnimationFrame(tick);
    const dt = Math.min((now - last) / 1000, 0.1); last = now;
    if (!visible || document.hidden) return;
    t += dt;
    current.x += (target.x - current.x) * 0.06;
    current.y += (target.y - current.y) * 0.06;
    wall.rotation.y = -0.48 + current.x;
    wall.rotation.x = 0.32 + current.y;
    place(t);
    render();
  })(last);
}

start();
