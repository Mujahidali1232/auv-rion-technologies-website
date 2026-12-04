/**
 * Hero WebGL scene (plain three.js, loaded on demand by HeroCanvas).
 *
 * A faceted crystal with a glowing core, two orbit rings, floating shards and
 * a light particle field, lit in the brand palette. Responds to the pointer
 * and to scroll. Rendering pauses when the hero is off-screen or the tab is
 * hidden. With `animate: false` a single still frame is drawn.
 */
import * as THREE from "three";

export type HeroSceneOptions = {
  animate: boolean;
  interactive: boolean;
  mobile: boolean;
};

export type HeroSceneHandle = {
  setVisible: (visible: boolean) => void;
  dispose: () => void;
};

const NAVY = 0x0b1e33;
const NAVY_SOFT = 0x1d4a7c;
const BRAND = 0x1e86e5;
const BRAND_LIGHT = 0x7cbaf2;

export function createHeroScene(
  container: HTMLElement,
  { animate, interactive, mobile }: HeroSceneOptions,
  onFirstFrame?: () => void,
): HeroSceneHandle {
  const renderer = new THREE.WebGLRenderer({
    antialias: !mobile,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, mobile ? 1.5 : 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  const canvas = renderer.domElement;
  canvas.style.cssText = "position:absolute;inset:0;width:100%;height:100%;display:block;";
  canvas.setAttribute("aria-hidden", "true");
  container.appendChild(canvas);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  camera.position.set(0, 0, 12);

  /* ---------------- Lighting ---------------- */
  scene.add(new THREE.AmbientLight(0x8fb4d9, 0.7));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(5, 6, 8);
  scene.add(key);
  const brandLight = new THREE.PointLight(BRAND, 40, 22, 1.6);
  brandLight.position.set(-4, -2, 4);
  scene.add(brandLight);
  const rim = new THREE.PointLight(BRAND_LIGHT, 28, 20, 1.6);
  rim.position.set(4, 3, -4);
  scene.add(rim);

  /* ---------------- Crystal ---------------- */
  const rig = new THREE.Group(); // positioned/scaled per layout
  const crystal = new THREE.Group(); // rotated by time + pointer
  rig.add(crystal);
  scene.add(rig);

  const coreGeo = new THREE.IcosahedronGeometry(1.6, 0);
  const coreMat = new THREE.MeshPhysicalMaterial({
    color: NAVY_SOFT,
    metalness: 0.45,
    roughness: 0.22,
    clearcoat: 1,
    clearcoatRoughness: 0.15,
    flatShading: true,
    transparent: true,
    opacity: 0.72,
    depthWrite: false,
  });
  const core = new THREE.Mesh(coreGeo, coreMat);
  crystal.add(core);

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(coreGeo),
    new THREE.LineBasicMaterial({ color: 0xa9d3fa, transparent: true, opacity: 0.95 }),
  );
  crystal.add(edges);

  const heartGeo = new THREE.OctahedronGeometry(0.62, 0);
  const heart = new THREE.Mesh(
    heartGeo,
    new THREE.MeshStandardMaterial({
      color: BRAND,
      emissive: BRAND,
      emissiveIntensity: 1.6,
      metalness: 0.2,
      roughness: 0.3,
      flatShading: true,
    }),
  );
  crystal.add(heart);

  const shell = new THREE.LineSegments(
    new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(2.35, 1)),
    new THREE.LineBasicMaterial({ color: BRAND_LIGHT, transparent: true, opacity: 0.16 }),
  );
  crystal.add(shell);

  // Soft volumetric glow behind the crystal (canvas-generated sprite).
  const glowCanvas = document.createElement("canvas");
  glowCanvas.width = glowCanvas.height = 128;
  const g = glowCanvas.getContext("2d")!;
  const grad = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  grad.addColorStop(0, "rgba(30,134,229,0.55)");
  grad.addColorStop(0.45, "rgba(30,134,229,0.16)");
  grad.addColorStop(1, "rgba(30,134,229,0)");
  g.fillStyle = grad;
  g.fillRect(0, 0, 128, 128);
  const glowTex = new THREE.CanvasTexture(glowCanvas);
  glowTex.colorSpace = THREE.SRGBColorSpace;
  const glow = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: glowTex, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }),
  );
  glow.scale.setScalar(9);
  glow.position.z = -1.5;
  rig.add(glow);

  const ringMat = new THREE.MeshBasicMaterial({ color: BRAND_LIGHT, transparent: true, opacity: 0.5 });
  const ringA = new THREE.Mesh(new THREE.TorusGeometry(3.05, 0.008, 6, 160), ringMat);
  ringA.rotation.set(Math.PI / 2.35, 0.25, 0);
  const ringB = new THREE.Mesh(new THREE.TorusGeometry(2.75, 0.006, 6, 160), ringMat.clone());
  (ringB.material as THREE.MeshBasicMaterial).opacity = 0.3;
  ringB.rotation.set(Math.PI / 1.7, -0.5, 0.4);
  rig.add(ringA, ringB);

  const satellite = new THREE.Mesh(
    new THREE.SphereGeometry(0.07, 16, 16),
    new THREE.MeshBasicMaterial({ color: 0xffffff }),
  );
  ringA.add(satellite);

  /* ---------------- Floating shards ---------------- */
  const shardGeos = [
    new THREE.TetrahedronGeometry(0.32, 0),
    new THREE.OctahedronGeometry(0.28, 0),
    new THREE.BoxGeometry(0.36, 0.36, 0.36),
  ];
  const shardMat = new THREE.MeshPhysicalMaterial({
    color: NAVY,
    metalness: 0.5,
    roughness: 0.3,
    clearcoat: 1,
    flatShading: true,
  });
  const shardEdgeMat = new THREE.LineBasicMaterial({ color: BRAND_LIGHT, transparent: true, opacity: 0.6 });
  const shardGroup = new THREE.Group();
  scene.add(shardGroup);

  type Shard = { obj: THREE.Group; base: THREE.Vector3; phase: number; speed: number; depth: number };
  const shards: Shard[] = [];
  const shardCount = mobile ? 5 : 9;
  // Deterministic pseudo-random so layout is stable between visits.
  let seed = 7;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  for (let i = 0; i < shardCount; i++) {
    const geo = shardGeos[i % shardGeos.length];
    const obj = new THREE.Group();
    obj.add(new THREE.Mesh(geo, shardMat));
    obj.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo), shardEdgeMat));
    const s = 0.6 + rand() * 0.9;
    obj.scale.setScalar(s);
    obj.rotation.set(rand() * Math.PI, rand() * Math.PI, 0);
    shardGroup.add(obj);
    shards.push({
      obj,
      base: new THREE.Vector3(),
      phase: rand() * Math.PI * 2,
      speed: 0.35 + rand() * 0.4,
      depth: -2.5 + rand() * 4,
    });
  }

  /* ---------------- Particles ---------------- */
  const particleCount = mobile ? 70 : 160;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (rand() - 0.5) * 22;
    positions[i * 3 + 1] = (rand() - 0.5) * 14;
    positions[i * 3 + 2] = -6 + rand() * 8;
  }
  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      color: BRAND_LIGHT,
      size: mobile ? 0.035 : 0.03,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
    }),
  );
  scene.add(particles);

  /* ---------------- Layout ---------------- */
  let visW = 1;
  let visH = 1;
  function layout() {
    const w = container.clientWidth || 1;
    const h = container.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    visH = 2 * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    visW = visH * camera.aspect;

    const wide = w >= 1024;
    if (wide) {
      // Rises out of the architecture panel's top-right corner: the part
      // behind the panel reads through its frosted glass, the rest is crisp.
      const s = Math.min(visH * 0.5, visW * 0.28) / 3.05;
      rig.scale.setScalar(s);
      rig.position.set(visW * 0.36, visH * 0.22, -1.5);
    } else {
      // Small screens: behind the panel, which sits below the text.
      const s = (visW * 0.5) / 3.05;
      rig.scale.setScalar(s);
      rig.position.set(visW * 0.12, -visH * 0.2, -1.5);
    }

    // Shards spread around the right/top area, away from the headline.
    shards.forEach((sh, i) => {
      const t = i / shards.length;
      // On small screens keep shards in the lower part (behind the panel),
      // at the sides, so they never cross the headline or copy.
      const x = wide ? visW * (0.02 + 0.46 * ((t * 1.7) % 1)) : visW * (i % 2 ? 0.36 : -0.36);
      const y = wide ? visH * (0.42 - 0.84 * ((t * 2.3 + 0.1) % 1)) : -visH * (0.12 + 0.3 * ((t * 2.3 + 0.1) % 1));
      sh.base.set(x, y, sh.depth);
    });
  }
  layout();

  /* ---------------- Interaction ---------------- */
  const pointer = { x: 0, y: 0 };
  const eased = { x: 0, y: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
  };
  if (interactive) window.addEventListener("pointermove", onPointer, { passive: true });

  /* ---------------- Loop ---------------- */
  const startTime = performance.now();
  let raf = 0;
  let visible = true;
  let pageVisible = !document.hidden;
  let first = true;

  function frame() {
    const t = (performance.now() - startTime) / 1000;
    const scroll = Math.min(window.scrollY, 1200);

    eased.x += (pointer.x - eased.x) * 0.05;
    eased.y += (pointer.y - eased.y) * 0.05;

    crystal.rotation.y = t * 0.18 + eased.x * 0.45;
    crystal.rotation.x = Math.sin(t * 0.3) * 0.12 + eased.y * 0.3 + scroll * 0.0006;
    heart.rotation.y = -t * 0.8;
    heart.rotation.z = t * 0.4;
    shell.rotation.y = -t * 0.06;
    ringA.rotation.z = t * 0.12;
    ringB.rotation.z = -t * 0.08;
    satellite.position.set(Math.cos(t * 0.9) * 3.05, Math.sin(t * 0.9) * 3.05, 0);
    (heart.material as THREE.MeshStandardMaterial).emissiveIntensity = 1.4 + Math.sin(t * 1.6) * 0.35;
    glow.material.opacity = 0.85 + Math.sin(t * 1.6) * 0.15;

    // Scroll parallax: layers drift at different speeds than the page.
    rig.position.y += ((rig.userData.baseY ?? rig.position.y) - scroll * 0.0025 - rig.position.y) * 0.1;

    shards.forEach((sh) => {
      sh.obj.position.set(
        sh.base.x + eased.x * (0.25 + sh.depth * 0.08),
        sh.base.y + Math.sin(t * sh.speed + sh.phase) * 0.18 - eased.y * 0.15 - scroll * 0.0012 * (1 - sh.depth * 0.15),
        sh.base.z,
      );
      sh.obj.rotation.x += 0.003 * sh.speed;
      sh.obj.rotation.y += 0.004 * sh.speed;
    });

    particles.rotation.y = t * 0.01 + eased.x * 0.05;
    particles.position.y = -scroll * 0.0035;

    brandLight.position.x = -4 + eased.x * 2;
    brandLight.position.y = -2 - eased.y * 1.5;

    renderer.render(scene, camera);
    if (first) {
      first = false;
      onFirstFrame?.();
    }
  }

  function loop() {
    raf = 0;
    if (!visible || !pageVisible) return;
    frame();
    raf = requestAnimationFrame(loop);
  }

  function start() {
    if (!animate) {
      frame();
      return;
    }
    if (!raf && visible && pageVisible) raf = requestAnimationFrame(loop);
  }

  rig.userData.baseY = rig.position.y;

  const ro = new ResizeObserver(() => {
    layout();
    rig.userData.baseY = rig.position.y;
    if (!animate) frame();
  });
  ro.observe(container);

  const onVisibility = () => {
    pageVisible = !document.hidden;
    start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  start();

  return {
    setVisible(v: boolean) {
      visible = v;
      start();
    },
    dispose() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointer);
      scene.traverse((obj) => {
        const o = obj as THREE.Mesh;
        o.geometry?.dispose();
        const mat = o.material as THREE.Material | THREE.Material[] | undefined;
        if (Array.isArray(mat)) mat.forEach((m) => m.dispose());
        else mat?.dispose();
        glowTex.dispose();
      });
      renderer.dispose();
      canvas.remove();
    },
  };
}
