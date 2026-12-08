import * as THREE from 'three';

// Copa com 3 cones: raio cai 0.4 por camada, centro sobe 1.0 por camada.
const layer_count = 3;
const layer_height = 1.6;
const layer_spacing = 1;
const base_radius = 2.0;
const radius_step = 0.4;
const first_layer_y = 2.25;

export const tree_top =
  first_layer_y + (layer_count - 1) * layer_spacing + layer_height / 2;

// getSurfaceRadius(y): raio externo da copa em y, 0 fora da copa.
// Enfeites somam 0.05 a esse valor. Luzes somam 0.12.
export function getSurfaceRadius(height) {
  let radius = 0;

  for (let i = 0; i < layer_count; i++) {
    const layer_radius = base_radius - i * radius_step;
    const center_y = first_layer_y + i * layer_spacing;
    const apex_y = center_y + layer_height / 2;
    const base_y = center_y - layer_height / 2;

    if (height < base_y || height > apex_y) continue;

    // Cone afina em linha reta: raio cheio na base, 0 no ápice.
    const radius_at_height = (layer_radius * (apex_y - height)) / layer_height;
    radius = Math.max(radius, radius_at_height); // cones se sobrepõem: vale o maior
  }

  return radius;
}

// createStar(): estrela de 5 pontas, 10 vértices alternados (ponta 0.33, vale 0.15).
function createStar() {
  const shape = new THREE.Shape();
  const outer_radius = 0.33;
  const inner_radius = 0.15;

  for (let i = 0; i < 10; i++) {
    const radius = i % 2 === 0 ? outer_radius : inner_radius;
    const angle = (i / 10) * Math.PI * 2 - Math.PI / 3;
    const x = Math.cos(angle) * radius;
    const y = Math.sin(angle) * radius;

    if (i === 0) shape.moveTo(x, y);
    else shape.lineTo(x, y);
  }
  shape.closePath();

  // Extrude com bevel: forma plana vira sólido de 0.1 de espessura.
  const geometry = new THREE.ExtrudeGeometry(shape, {
    depth: 0.1,
    bevelEnabled: true,
    bevelThickness: 0.02,
    bevelSize: 0.02,
    bevelSegments: 1,
  });
  geometry.center();

  // Dourado #d9a441, o mesmo do botão e do ano no CSS.
  const material = new THREE.MeshStandardMaterial({
    color: '#d9a441',
    metalness: 0.8,
    roughness: 0.35,
    emissive: '#5a3c00',
    emissiveIntensity: 0.12,
  });

  return new THREE.Mesh(geometry, material);
}

// createTree(scene): grupo com tronco, copa e estrela. Retorna o grupo.
export function createTree(scene) {
  const tree = new THREE.Group();

  // Topo do tronco em 3.05 (ápice do 1º cone): junção fica dentro da copa.
  const trunk_height = first_layer_y + layer_height / 2;

  const trunk_geometry = new THREE.CylinderGeometry(0.14, 0.28, trunk_height, 20);
  const trunk_material = new THREE.MeshStandardMaterial({
    color: '#1f110c',
    roughness: 1,
  });
  const trunk = new THREE.Mesh(trunk_geometry, trunk_material);
  trunk.position.y = trunk_height / 2; // cilindro tem origem no centro
  tree.add(trunk);

  const foliage_material = new THREE.MeshStandardMaterial({
    color: '#193b20',
    roughness: 0.85,
  });

  // Camada i: centro em first_layer_y + i, raio em 2.0 menos 0.4 por camada.
  for (let i = 0; i < layer_count; i++) {
    const radius = base_radius - i * radius_step;
    const geometry = new THREE.ConeGeometry(radius, layer_height, 32);
    const layer = new THREE.Mesh(geometry, foliage_material);
    layer.position.y = first_layer_y + i * layer_spacing;
    tree.add(layer);
  }

  const star = createStar();
  star.position.y = tree_top + 0.3;
  tree.add(star);

  scene.add(tree);
  return tree;
}
