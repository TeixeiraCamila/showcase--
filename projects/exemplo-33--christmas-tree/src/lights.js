import * as THREE from 'three';

import { getSurfaceRadius } from './tree.js';

// Paleta das lâmpadas: rosa, âmbar, azul-claro, branco quente. Ornamentos usam a própria.
export const LIGHT_COLORS = ['#c0392b', '#d4a017', '#1e841e', '#2471a3'];

const bulb_count = 72;
const strand_count = 4;

// createLights(tree): 4 fios em espiral com pingentes. Retorna update(t) da cintilação.
export function createLights(tree) {
  const group = new THREE.Group();
  tree.add(group);

  // Pingente = cápsula socket sobre bola bulb.
  const bulb_geometry = new THREE.SphereGeometry(0.08, 12, 12);
  const socket_geometry = new THREE.CylinderGeometry(0.035, 0.05, 0.12, 8);
  const socket_material = new THREE.MeshStandardMaterial({
    color: '#1a1a1a',
    roughness: 0.6,
  });

  // Fio na faixa y 1.7 a 4.8.
  const min_height = 1.7;
  const max_height = 4.8;
  const bulbs = [];

  for (let strand = 0; strand < strand_count; strand++) {
    const points = [];
    const angle_offset = (strand / strand_count) * Math.PI * 2;
    const per_strand = bulb_count / strand_count;

    for (let i = 0; i <= per_strand; i++) {
      const t = i / per_strand;
      const height = min_height + t * (max_height - min_height);
      const radius = getSurfaceRadius(height);
      if (radius <= 0) continue; // y fora da copa

      // t vezes 4π: o fio dá 2 voltas entre a base e o topo.
      const angle = angle_offset + t * Math.PI * 4;
      const distance = radius + 0.12; // folga de 0.12 da superfície

      points.push(
        new THREE.Vector3(
          Math.cos(angle) * distance,
          height,
          Math.sin(angle) * distance
        )
      );
    }

    if (points.length < 2) continue; // sem 2 pontos, CatmullRom não tem curva

    // Tubo preto ao redor da espiral: o fio visível da guirlanda.
    const curve = new THREE.CatmullRomCurve3(points);
    const wire_geometry = new THREE.TubeGeometry(curve, 80, 0.018, 6);
    const wire = new THREE.Mesh(wire_geometry, socket_material);
    group.add(wire);

    // Um pingente por ponto do fio.
    for (let i = 0; i < points.length; i++) {
      const point = points[i];
      const color = LIGHT_COLORS[(strand + i) % LIGHT_COLORS.length];
      // Basic ignora luz e sombra: a bola mostra a cor cheia da paleta.
      const material = new THREE.MeshBasicMaterial({ color });

      const bulb = new THREE.Mesh(bulb_geometry, material);
      bulb.position.set(point.x, point.y - 0.12, point.z);

      const socket = new THREE.Mesh(socket_geometry, socket_material);
      socket.position.set(point.x, point.y - 0.02, point.z);

      group.add(bulb);
      group.add(socket);

      // Fase por posição: a onda de brilho percorre o fio.
      bulbs.push({
        mesh: bulb,
        phase: Math.atan2(point.z, point.x) + point.y * 0.4,
      });
    }
  }

  // update(t): escala 1 + 0.3·sen(2.5t + fase) em cada lâmpada.
  function update(elapsed_time) {
    for (const bulb of bulbs) {
      const scale = 1 + 0.1 * Math.sin(elapsed_time * 2.5 + bulb.phase);
      bulb.mesh.scale.setScalar(scale);
    }
  }

  return { update };
}
