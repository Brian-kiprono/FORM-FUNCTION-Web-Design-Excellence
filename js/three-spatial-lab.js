import * as THREE from 'three';

export function initSpatialLab() {
  const container = document.getElementById('spatial-lab-container');
  const canvas = document.getElementById('spatial-lab-canvas');
  const fallback = document.getElementById('spatial-lab-fallback');
  if (!container || !canvas) return;

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
  } catch {
    if (fallback) fallback.hidden = false;
    canvas.hidden = true;
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0f1012);
  scene.fog = new THREE.FogExp2(0x0f1012, 0.045);

  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 1.8, 5.8);

  const ambient = new THREE.AmbientLight(0xdbeafe, 0.5);
  const keyLight = new THREE.DirectionalLight(0xfff1e6, 2.3);
  keyLight.position.set(4, 6, 4);
  const rimLight = new THREE.DirectionalLight(0xe06338, 1.5);
  rimLight.position.set(-4, 2, -4);
  scene.add(ambient, keyLight, rimLight);

  const root = new THREE.Group();
  const primaryMat = new THREE.MeshStandardMaterial({
    color: 0xe6e0d5,
    roughness: 0.35,
    metalness: 0.25,
    wireframe: false,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: 0xc8643c,
    roughness: 0.25,
    metalness: 0.7,
    wireframe: false,
  });

  const torusKnotGeo = new THREE.TorusKnotGeometry(1.05, 0.3, 110, 20);
  const icosaGeo = new THREE.IcosahedronGeometry(1.35, 1);
  const layersGroup = new THREE.Group();

  const layerGeos = [
    new THREE.BoxGeometry(2.4, 1.5, 0.08),
    new THREE.BoxGeometry(1.9, 1.15, 0.08),
    new THREE.BoxGeometry(1.35, 0.85, 0.08),
  ];
  layerGeos.forEach((g, idx) => {
    const m = new THREE.Mesh(g, idx === 1 ? accentMat : primaryMat);
    m.position.z = (idx - 1) * 0.72;
    layersGroup.add(m);
  });

  const knotMesh = new THREE.Mesh(torusKnotGeo, primaryMat);
  const icosaMesh = new THREE.Mesh(icosaGeo, accentMat);
  icosaMesh.visible = false;
  layersGroup.visible = false;

  root.add(knotMesh, icosaMesh, layersGroup);
  const grid = new THREE.GridHelper(18, 24, 0x3b3d42, 0x1e2024);
  grid.position.y = -1.9;
  scene.add(root, grid);

  const formSelect = document.getElementById('spatial-form-select');
  const wireToggle = document.getElementById('spatial-wireframe');
  const roughInput = document.getElementById('spatial-roughness');
  const lightInput = document.getElementById('spatial-light-angle');
  const roughReadout = document.getElementById('spatial-roughness-val');
  const lightReadout = document.getElementById('spatial-light-val');

  if (formSelect) {
    formSelect.addEventListener('change', () => {
      const val = formSelect.value;
      knotMesh.visible = val === 'knot';
      icosaMesh.visible = val === 'icosahedron';
      layersGroup.visible = val === 'layers';
    });
  }

  if (wireToggle) {
    wireToggle.addEventListener('change', () => {
      primaryMat.wireframe = wireToggle.checked;
      accentMat.wireframe = wireToggle.checked;
    });
  }

  if (roughInput) {
    roughInput.addEventListener('input', () => {
      const r = parseFloat(roughInput.value);
      primaryMat.roughness = r;
      accentMat.roughness = Math.max(0.1, r * 0.8);
      if (roughReadout) roughReadout.textContent = r.toFixed(2);
    });
  }

  if (lightInput) {
    lightInput.addEventListener('input', () => {
      const deg = parseFloat(lightInput.value);
      const rad = (deg * Math.PI) / 180;
      keyLight.position.set(Math.cos(rad) * 6, 5.5, Math.sin(rad) * 6);
      if (lightReadout) lightReadout.textContent = `${Math.round(deg)}deg`;
    });
  }

  let isDragging = false;
  let prevX = 0;
  let prevY = 0;
  let rotY = 0.35;
  let rotX = 0.15;

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    prevX = e.clientX;
    prevY = e.clientY;
    canvas.setPointerCapture(e.pointerId);
  });
  canvas.addEventListener('pointermove', (e) => {
    if (!isDragging) return;
    rotY += (e.clientX - prevX) * 0.008;
    rotX = Math.max(-0.85, Math.min(0.85, rotX + (e.clientY - prevY) * 0.006));
    prevX = e.clientX;
    prevY = e.clientY;
  });
  canvas.addEventListener('pointerup', () => { isDragging = false; });
  canvas.addEventListener('pointercancel', () => { isDragging = false; });

  const resize = () => {
    const rect = container.getBoundingClientRect();
    const w = Math.max(280, rect.width);
    const h = Math.max(320, rect.height);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(container);

  const prefersReduced =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let rafId = 0;
  let inViewport = true;

  const animate = () => {
    if (!inViewport || document.hidden) {
      rafId = 0;
      return;
    }
    rafId = window.requestAnimationFrame(animate);
    if (!isDragging && !prefersReduced) {
      rotY += 0.004;
    }
    root.rotation.y += (rotY - root.rotation.y) * 0.12;
    root.rotation.x += (rotX - root.rotation.x) * 0.12;
    renderer.render(scene, camera);
  };

  const startLoop = () => {
    if (!rafId && inViewport && !document.hidden) {
      rafId = window.requestAnimationFrame(animate);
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

  window.addEventListener('beforeunload', () => {
    stopLoop();
    ro.disconnect();
    torusKnotGeo.dispose();
    icosaGeo.dispose();
    layerGeos.forEach((g) => g.dispose());
    primaryMat.dispose();
    accentMat.dispose();
    renderer.dispose();
  });
}
