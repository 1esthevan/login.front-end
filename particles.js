import * as THREE from 'three';

export function createParticles(count = 700) {
  const geo = new THREE.BufferGeometry();
  const positions = new Float32Array(count * 3);
  const speeds = new Float32Array(count);

  const radius = 10;
  for (let i = 0; i < count; i++) {
    const i3 = i * 3;
    const r = radius * Math.cbrt(Math.random());
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i3 + 0] = r * Math.sin(phi) * Math.cos(theta);
    positions[i3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.5 + 0.4;
    positions[i3 + 2] = r * Math.cos(phi);
    speeds[i] = 0.2 + Math.random() * 0.6;
  }
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  const mat = new THREE.PointsMaterial({
    color: 0x4a5875,
    size: 0.025,
    sizeAttenuation: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false
  });

  const points = new THREE.Points(geo, mat);

  let t = 0;
  const update = (dt) => {
    t += dt;
    const pos = geo.attributes.position.array;
    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      pos[i3 + 0] += Math.sin(t * speeds[i] + i) * 0.002;
      pos[i3 + 1] += Math.cos(t * speeds[i] + i * 1.7) * 0.002;
      pos[i3 + 2] += Math.sin(t * speeds[i] + i * 0.37) * 0.002;
    }
    geo.attributes.position.needsUpdate = true;
  };

  return { points, update };
}

