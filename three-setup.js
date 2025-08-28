import * as THREE from 'three';

export function setupThree(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.8));
  renderer.setSize(window.innerWidth, window.innerHeight);

  const scene = new THREE.Scene();
  scene.fog = new THREE.Fog(0xeef1f6, 40, 120);

  const camera = new THREE.PerspectiveCamera(55, window.innerWidth / window.innerHeight, 0.1, 500);
  camera.position.set(0, 0.6, 5);

  const hemi = new THREE.HemisphereLight(0xffffff, 0x8aa1c2, 0.7);
  const dir = new THREE.DirectionalLight(0xffffff, 0.8);
  dir.position.set(4, 6, 8);
  scene.add(hemi, dir);

  const clock = new THREE.Clock();

  const onResize = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  let raf = 0;
  const start = (updateFn) => {
    const loop = () => {
      const dt = clock.getDelta();
      updateFn?.(dt);
      renderer.render(scene, camera);
      raf = requestAnimationFrame(loop);
    };
    loop();
  };

  const stop = () => cancelAnimationFrame(raf);

  return { scene, camera, renderer, clock, start, stop, onResize };
}

