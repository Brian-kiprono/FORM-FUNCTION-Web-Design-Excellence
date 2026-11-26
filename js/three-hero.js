import * as THREE from 'three';

export function initHeroThreeScene() {
  const container = document.getElementById('hero-three-container');
  const canvas = document.getElementById('hero-three-canvas');
  const fallback = document.getElementById('hero-three-fallback');
  const toggleBtn = document.getElementById('hero-three-toggle');
  if (!container || !canvas) return;

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let paused = prefersReduced;
  if (toggleBtn) {
    toggleBtn.textContent = paused ? 'Resume 3D Motion' : 'Pause 3D Motion';
    toggleBtn.setAttribute('aria-pressed', String(paused));
  }

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, powerPreference: 'high-performance' });
  } catch {
    if (fallback) fallback.hidden = false;
    canvas.hidden = true;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x131416);
  scene.fog = new THREE.FogExp2(0x131416, 0.055);

  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(4.2, 2.8, 5.4);
  camera.lookAt(0, 0.1, 0);

  const ambient = new THREE.AmbientLight(0xdbeafe, 0.45);
  const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.2);
  keyLight.position.set(5, 7, 4);
  const rimLight = new THREE.DirectionalLight(0xe06338, 1.4);
  rimLight.position.set(-5, 3, -4);
  scene.add(ambient, keyLight, rimLight);

  const sculpture = new THREE.Group();

  const matteSlateMat = new THREE.MeshStandardMaterial({
    color: 0x26292e,
    roughness: 0.65,
    metalness: 0.18,
  });
  const warmAlabasterMat = new THREE.MeshStandardMaterial({
    color: 0xeae5db,
    roughness: 0.42,
    metalness: 0.06,
  });
  const bronzeAccentMat = new THREE.MeshStandardMaterial({
    color: 0xc8643c,
    roughness: 0.3,
    metalness: 0.72,
  });
  const wireMat = new THREE.LineBasicMaterial({
    color: 0x8e8b82,
    transparent: true,
    opacity: 0.32,
  });

  const slabGeo = new THREE.BoxGeometry(1.4, 2.265, 0.14);
  const slab = new THREE.Mesh(slabGeo, warmAlabasterMat);
  slab.position.set(-0.45, 0.15, 0);
  slab.rotation.y = 0.25;
  sculpture.add(slab);

  const planeGeo = new THREE.BoxGeometry(2.1, 1.3, 0.12);
  const plane = new THREE.Mesh(planeGeo, matteSlateMat);
  plane.position.set(0.35, -0.25, 0.35);
  plane.rotation.y = -0.35;
  sculpture.add(plane);

  const ringGeo = new THREE.TorusGeometry(0.95, 0.032, 16, 64);
  const ring = new THREE.Mesh(ringGeo, bronzeAccentMat);
  ring.position.set(0.15, 0.1, -0.15);
  ring.rotation.x = 0.9;
  ring.rotation.y = 0.4;
  sculpture.add(ring);

  const cageGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(2.7, 2.7, 2.7));
  const cage = new THREE.LineSegments(cageGeo, wireMat);
  sculpture.add(cage);

  const grid = new THREE.GridHelper(16, 24, 0x3b3d42, 0x222428);
  grid.position.y = -1.65;
  scene.add(grid, sculpture);

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(240, rect.width);
    const h = Math.max(240, rect.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();

  const ro = new ResizeObserver(resize);
  ro.observe(container);

  let targetX = 0;
  let targetY = 0;
  const onPointerMove = (e) => {
    const rect = container.getBoundingClientRect();
    targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 0.45;
    targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 0.25;
  };
  container.addEventListener('pointermove', onPointerMove, { passive: true });

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => {
      paused = !paused;
      toggleBtn.textContent = paused ? 'Resume 3D Motion' : 'Pause 3D Motion';
      toggleBtn.setAttribute('aria-pressed', String(paused));
    });
  }

  let rafId = 0;
  let inViewport = true;
  let elapsed = 0;
  let lastTime = performance.now();

  const renderFrame = (now) => {
    if (!inViewport || document.hidden) {
      rafId = 0;
      return;
    }
    rafId = window.requestAnimationFrame(renderFrame);
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;

    if (!paused) {
      elapsed += dt;
      sculpture.rotation.y += (0.28 * elapsed + targetX - sculpture.rotation.y) * 0.04;
      sculpture.rotation.x += (targetY - sculpture.rotation.x) * 0.05;
      ring.rotation.z = elapsed * 0.25;
    } else {
      sculpture.rotation.y += (targetX * 0.6 - sculpture.rotation.y) * 0.06;
      sculpture.rotation.x += (targetY * 0.6 - sculpture.rotation.x) * 0.06;
    }
    renderer.render(scene, camera);
  };

  const startLoop = () => {
    if (!rafId && inViewport && !document.hidden) {
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(renderFrame);
    }
  };

  const stopLoop = () => {
    if (rafId) {
      window.cancelAnimationFrame(rafId);
      rafId = 0;
    }
  };

  if (typeof IntersectionObserver !== 'undefined') {
    const visObserver = new IntersectionObserver(
      (entries) => {
        inViewport = entries[0].isIntersecting;
        if (inViewport) startLoop();
        else stopLoop();
      },
      { threshold: 0.01 }
    );
    visObserver.observe(container);
  }

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stopLoop();
    else startLoop();
  });

  startLoop();

  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    stopLoop();
    if (fallback) fallback.hidden = false;
  });

  canvas.addEventListener('webglcontextrestored', () => {
    if (fallback) fallback.hidden = true;
    startLoop();
  });

  window.addEventListener('beforeunload', () => {
    stopLoop();
    ro.disconnect();
    slabGeo.dispose();
    planeGeo.dispose();
    ringGeo.dispose();
    cageGeo.dispose();
    matteSlateMat.dispose();
    warmAlabasterMat.dispose();
    bronzeAccentMat.dispose();
    wireMat.dispose();
    renderer.dispose();
  });
}
