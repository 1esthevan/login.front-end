import * as THREE from 'three';

export function createOrb() {
  const group = new THREE.Group();

  const geo = new THREE.IcosahedronGeometry(1.1, 3);
  const mat = new THREE.MeshStandardMaterial({
    color: 0x2b2f39,
    metalness: 0.7,
    roughness: 0.2,
    envMapIntensity: 1.0
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = false;
  mesh.receiveShadow = false;
  const glowGeo = new THREE.SphereGeometry(1.22, 32, 32);
  const glowMat = new THREE.MeshBasicMaterial({
    color: 0x5e78ff,
    transparent: true,
    opacity: 0.12
  });
  const glow = new THREE.Mesh(glowGeo, glowMat);
  const wire = new THREE.LineSegments(
    new THREE.WireframeGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0x9aa7c6, transparent: true, opacity: 0.3 })
  );

  group.add(glow, mesh, wire);
  group.position.set(0, 0.4, -1.2);

  let t = 0;
  const update = (dt) => {
    t += dt;
    group.rotation.y += dt * 0.35;
    group.rotation.x = Math.sin(t * 0.6) * 0.15;
    glow.material.opacity = 0.09 + Math.abs(Math.sin(t * 0.8)) * 0.08;
    const s = 1 + Math.sin(t * 0.9) * 0.02;
    mesh.scale.setScalar(s);
    wire.scale.setScalar(s);
  };

  return { object: group, update };
}

