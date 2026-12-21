import {
  AmbientLight,
  CylinderGeometry,
  DirectionalLight,
  Group,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  SphereGeometry,
  TorusGeometry,
  WebGLRenderer,
  MathUtils,
} from "three";

const SIGNAL = 0xf26b0f;
const SIGNAL_LIGHT = 0xd95a05;
const INK = 0x14201a;

export interface HelmetOptions {
  reduceMotion: boolean;
}

/** Mengembalikan true bila WebGL berhasil dibuat dan bingkai pertama sudah digambar. */
export function mountHelmet(panel: HTMLElement, canvas: HTMLCanvasElement, opts: HelmetOptions): boolean {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: "low-power" });
  } catch {
    return false;
  }

  const scene = new Scene();
  const camera = new PerspectiveCamera(30, 1, 0.1, 50);
  camera.position.set(0, 0.7, 8.4);
  camera.lookAt(0, -0.05, 0);

  // --- bentuk helm -------------------------------------------------------
  const helmet = new Group();
  const shell = new Group();
  shell.scale.set(1, 0.9, 1);

  const bodyMat = new MeshStandardMaterial({ color: SIGNAL, roughness: 0.42, metalness: 0.04 });
  const ridgeMat = new MeshStandardMaterial({ color: SIGNAL_LIGHT, roughness: 0.5, metalness: 0.04 });
  const darkMat = new MeshStandardMaterial({ color: INK, roughness: 0.8, metalness: 0 });

  const geos: { dispose(): void }[] = [];
  const mats = [bodyMat, ridgeMat, darkMat];
  const add = <T extends Mesh>(m: T, parent: Group) => {
    geos.push(m.geometry);
    parent.add(m);
    return m;
  };

  // kubah
  add(new Mesh(new SphereGeometry(1.15, 64, 40, 0, Math.PI * 2, 0, Math.PI / 2), bodyMat), shell);

  // tiga rusuk memanjang di atas kubah
  // Busur ini membentang depan-belakang (bidang YZ), digeser ke samping (sumbu x).
  [-0.36, 0, 0.36].forEach((x) => {
    const r = Math.sqrt(1.15 * 1.15 - x * x) + 0.014;
    const ridge = new Mesh(new TorusGeometry(r, 0.05, 14, 72, Math.PI), ridgeMat);
    ridge.rotation.y = Math.PI / 2;
    ridge.position.x = x;
    add(ridge, shell);
  });

  // cincin bawah (tepi dalam, gelap)
  const rim = new Mesh(new TorusGeometry(1.15, 0.045, 12, 72), darkMat);
  rim.rotation.x = Math.PI / 2;
  add(rim, shell);

  helmet.add(shell);

  // tepi lebar (brim) mengelilingi + pelindung depan
  const brim = new Mesh(new CylinderGeometry(1.3, 1.3, 0.07, 72, 1, false), bodyMat);
  brim.position.y = 0.005;
  add(brim, helmet);

  // Pelindung depan: cakram elips pipih yang menjorok ke arah kamera (+z).
  const peak = new Mesh(new CylinderGeometry(0.95, 0.95, 0.07, 56, 1, false), bodyMat);
  peak.scale.set(1.05, 1, 0.62);
  peak.position.set(0, -0.005, 1.12);
  add(peak, helmet);

  helmet.rotation.x = 0.12;
  helmet.position.y = -0.35;
  scene.add(helmet);

  // --- cahaya ------------------------------------------------------------
  scene.add(new HemisphereLight(0xfff4e6, 0x2a241d, 1.0));
  const key = new DirectionalLight(0xffffff, 2.4);
  key.position.set(3, 4.5, 4);
  scene.add(key);
  const rimLight = new DirectionalLight(0xffb48a, 1.2);
  rimLight.position.set(-4, 2, -3);
  scene.add(rimLight);
  scene.add(new AmbientLight(0xffffff, 0.25));

  // --- ukuran ------------------------------------------------------------
  const resize = () => {
    const w = panel.clientWidth || 1;
    const h = panel.clientHeight || 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = "ResizeObserver" in window ? new ResizeObserver(() => { resize(); draw(); }) : null;
  ro?.observe(panel);

  // --- gerak: render hanya saat perlu -------------------------------------
  let targetY = -0.55;
  let targetX = 0.12;
  let curY = targetY;
  let curX = targetX;
  let spin = 0;
  let visible = true;
  let raf = 0;
  let last = 0;

  const draw = () => {
    helmet.rotation.y = curY + spin;
    helmet.rotation.x = curX;
    renderer.render(scene, camera);
  };

  const tick = (t: number) => {
    raf = 0;
    if (!visible || document.hidden) return;
    const dt = Math.min((t - last) / 1000 || 0.016, 0.05);
    last = t;
    if (!opts.reduceMotion) spin += dt * 0.35;
    curY = MathUtils.damp(curY, targetY, 5, dt);
    curX = MathUtils.damp(curX, targetX, 5, dt);
    draw();
    if (!opts.reduceMotion) raf = requestAnimationFrame(tick);
    else if (Math.abs(curY - targetY) > 0.002 || Math.abs(curX - targetX) > 0.002) raf = requestAnimationFrame(tick);
  };
  const kick = () => {
    if (!raf && visible && !document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  const onMove = (e: PointerEvent) => {
    const r = panel.getBoundingClientRect();
    const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
    const ny = ((e.clientY - r.top) / r.height) * 2 - 1;
    targetY = -0.55 + nx * 0.7;
    targetX = 0.12 + ny * 0.25;
    kick();
  };
  const onLeave = () => {
    targetY = -0.55;
    targetX = 0.12;
    kick();
  };
  panel.addEventListener("pointermove", onMove, { passive: true });
  panel.addEventListener("pointerleave", onLeave, { passive: true });

  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    if (visible) kick();
  });
  io.observe(panel);
  const onVis = () => { if (!document.hidden) kick(); };
  document.addEventListener("visibilitychange", onVis);

  canvas.addEventListener("webglcontextlost", (e) => {
    e.preventDefault();
    panel.classList.remove("is-live");
  });

  // bingkai pertama, lalu loop
  draw();
  kick();

  // pembersihan bila halaman ditinggalkan
  window.addEventListener(
    "pagehide",
    () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro?.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      geos.forEach((g) => g.dispose());
      mats.forEach((m) => m.dispose());
      renderer.dispose();
    },
    { once: true },
  );

  return true;
}
