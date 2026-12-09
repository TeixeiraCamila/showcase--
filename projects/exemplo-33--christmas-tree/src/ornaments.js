import * as THREE from 'three';

import { getSurfaceRadius } from './tree.js';

const ornament_count = 24;
const min_height = 1.9;
const max_height = 4.7;
const golden_angle = Math.PI * (3 - Math.sqrt(5)); // π(3−√5) ≈ 137.5°

// Paleta das bolas: vermelho, dourado, verde, azul. Lights usa a própria.
export const ORNAMENT_COLORS = ['#c0392b', '#d4a017', '#1e841e', '#2471a3'];

// createOrnaments(tree): phyllotaxis gera candidatos na superfície;
// o filtro de distância escolhe 24 entre eles.
export function createOrnaments(tree) {
  const group = new THREE.Group();
  tree.add(group);

  const geometry = new THREE.SphereGeometry(0.12, 16, 16);

  // 72 candidatos (3× o total): o filtro descarta parte deles.
  const candidates = [];

  for (let i = 0; i < ornament_count * 3; i++) {
    const t = i / (ornament_count * 3 - 1);
    const height = min_height + t * (max_height - min_height);
    const radius = getSurfaceRadius(height);
    if (radius <= 0) continue; // y fora da copa

    const angle = i * golden_angle;
    candidates.push({
      angle,
      height,
      radius,
      position: new THREE.Vector3(
        Math.cos(angle) * (radius + 0.05),
        height,
        Math.sin(angle) * (radius + 0.05)
      ),
      color_index: i % ORNAMENT_COLORS.length,
    });
  }

  // Aceita candidato a 0.55 ou mais de cada bola já aceita (distância 3D).
  const min_distance = 0.55;
  const placed = [];

  for (const candidate of candidates) {
    if (placed.length >= ornament_count) break;

    const is_far_enough = placed.every(
      (other) => other.position.distanceTo(candidate.position) >= min_distance
    );
    if (!is_far_enough) continue;

    placed.push(candidate);
  }

  // Filtro rendeu menos de 24: completa com os candidatos restantes.
  if (placed.length < ornament_count) {
    for (const candidate of candidates) {
      if (placed.length >= ornament_count) break;
      if (!placed.includes(candidate)) placed.push(candidate);
    }
  }

  placed.forEach((candidate, i) => {
    const material = new THREE.MeshStandardMaterial({
      color: ORNAMENT_COLORS[candidate.color_index],
      metalness: 0.65,
      roughness: 0.3,
    });
    const ornament = new THREE.Mesh(geometry, material);
    ornament.position.copy(candidate.position);
    ornament.name = `ornament_${i}`;
    group.add(ornament);
  });
}
