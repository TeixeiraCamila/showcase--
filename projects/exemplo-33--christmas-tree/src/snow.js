import * as THREE from 'three';

const snow_count = 1400;
const area_size = 28;
const sky_height = 14;

// createSnow(scene): Points com 1400 flocos. Retorna update(dt) da queda.
export function createSnow(scene) {
  // Array plano com x, y, z por floco: formato do BufferAttribute.
  const positions = new Float32Array(snow_count * 3);
  const speeds = new Float32Array(snow_count);

  for (let i = 0; i < snow_count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * area_size;
    positions[i * 3 + 1] = Math.random() * sky_height;
    positions[i * 3 + 2] = (Math.random() - 0.5) * area_size;
    speeds[i] = 0.6 + Math.random() * 1.2; // queda de 0.6 a 1.8 un/s
  }

  // Cada vértice desenha um floco.
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

  // Sprite de floco em public/snowflake.png (128×128, fundo transparente).
  const flake_texture = new THREE.TextureLoader().load(
    `${import.meta.env.BASE_URL}snowflake.png`
  );
  flake_texture.colorSpace = THREE.SRGBColorSpace;

  // map troca o ponto redondo pelo desenho do floco.
  const material = new THREE.PointsMaterial({
    color: '#ffffff',
    map: flake_texture,
    alphaTest: 0.01,
    size: 0.22,
    transparent: true,
    opacity: 0.85,
    depthWrite: false, // floco distante não apaga o próximo em profundidade
    sizeAttenuation: true, // tamanho do ponto cai com a distância
  });

  const points = new THREE.Points(geometry, material);
  scene.add(points);

  let elapsed_time = 0;

  // update(dt): desce em y, balança em x, recicla quem passa do chão.
  function update(delta_time) {
    if (delta_time <= 0) return;

    elapsed_time += delta_time;
    const array = geometry.attributes.position.array;

    for (let i = 0; i < snow_count; i++) {
      const index = i * 3;

      array[index + 1] -= speeds[i] * delta_time;
      // Fase i no seno: cada floco balança com fase própria.
      array[index] += Math.sin(elapsed_time * 0.8 + i) * delta_time * 0.3;

      // y abaixo de 0: novo x/z, y de volta a 14.
      if (array[index + 1] < 0) {
        array[index] = (Math.random() - 0.5) * area_size;
        array[index + 1] = sky_height;
        array[index + 2] = (Math.random() - 0.5) * area_size;
      }
    }

    // Sem needsUpdate, a GPU mantém as posições do quadro anterior.
    geometry.attributes.position.needsUpdate = true;
  }

  return { points, update };
}
