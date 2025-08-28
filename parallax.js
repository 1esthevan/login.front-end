export function setupParallax({ camera, element, strength = 1, cameraShift = 0.2 }) {
  const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

  function onMove(e) {
    const rect = element.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const x = (('touches' in e ? e.touches[0].clientX : e.clientX) - cx) / rect.width;
    const y = (('touches' in e ? e.touches[0].clientY : e.clientY) - cy) / rect.height;
    tx = clamp(x * strength, -0.8, 0.8);
    ty = clamp(y * strength, -0.8, 0.8);
  }

  function animate() {
    rx += (ty - rx) * 0.08;
    ry += (-tx - ry) * 0.08;
    element.style.transform = `rotateX(${rx * 8}deg) rotateY(${ry * 8}deg) translateZ(0)`;
    requestAnimationFrame(animate);
  }
  animate();

  window.addEventListener('mousemove', onMove, { passive: true });
  window.addEventListener('touchmove', onMove, { passive: true });
}