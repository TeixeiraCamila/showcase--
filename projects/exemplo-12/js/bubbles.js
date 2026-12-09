import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

// Mesma contagem e paleta do SVG antigo: 5 grandes, 10 pequenas.
const large_count = 5;
const small_count = 10;
const large_radius = 0.35;
const small_radius = 0.15;
const view_height = 10;
const bubble_colors = ['#ffffff', '#87f5fb', '#8be8cb'];

// Cor por índice: ciano a cada 3, menta a cada 4, branco no resto.
function pick_color(index) {
  if (index % 4 === 3) return bubble_colors[2];
  if (index % 3 === 2) return bubble_colors[1];
  return bubble_colors[0];
}

// create_bubbles(container): cena com bolhas subindo. Retorna null sem WebGL.
function create_bubbles(container) {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  } catch {
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  // Reflexos de ambiente dão o brilho vítreo sem textura.
  const pmrem_generator = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem_generator.fromScene(new RoomEnvironment(), 0.04).texture;

  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100);
  camera.position.z = 10;

  // Direcional cria o ponto de luz sobre cada esfera.
  const light = new THREE.DirectionalLight(0xffffff, 1.5);
  light.position.set(5, 8, 6);
  scene.add(light);

  // Uma geometria só: cada bolha escala a própria esfera.
  const geometry = new THREE.SphereGeometry(1, 24, 18);
  const bubbles = [];
  const half_height = view_height / 2;

  // spawn(bubble, random_y): distribui em x; y inicial espalhado ou na base.
  function spawn(bubble, random_y) {
    const half_width = (container.clientWidth / container.clientHeight || 1) * half_height;
    bubble.base_x = (Math.random() - 0.5) * 2 * half_width * 0.9;
    bubble.mesh.position.y = random_y
      ? (Math.random() - 0.5) * 2 * half_height
      : -half_height - bubble.radius;
    bubble.mesh.position.x = bubble.base_x;
  }

  // fade(bubble): opacidade cai perto do topo e da base.
  function fade(bubble) {
    const progress = (bubble.mesh.position.y + half_height) / view_height;
    const edge = THREE.MathUtils.clamp(Math.min(progress, 1 - progress) * 6, 0, 1);
    bubble.material.opacity = bubble.base_opacity * edge;
  }

  for (let i = 0; i < large_count + small_count; i++) {
    const is_large = i < large_count;
    const radius = is_large ? large_radius : small_radius;
    const material = new THREE.MeshPhysicalMaterial({
      color: pick_color(i),
      transparent: true,
      opacity: 0,
      roughness: 0.05,
      metalness: 0,
      clearcoat: 1,
      clearcoatRoughness: 0.1,
      envMapIntensity: 1.2,
      depthWrite: false,
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.scale.setScalar(radius);
    scene.add(mesh);

    const bubble = {
      mesh,
      material,
      radius,
      base_x: 0,
      base_opacity: is_large ? 0.28 : 0.38,
      speed: is_large ? 1.4 + Math.random() * 0.5 : 1.6 + Math.random() * 0.5,
      wobble_phase: Math.random() * Math.PI * 2,
      wobble_frequency: 1.4 + Math.random() * 1.2,
      wobble_amplitude: 0.12 + Math.random() * 0.18,
    };
    spawn(bubble, true);
    fade(bubble);
    bubbles.push(bubble);
  }

  // resize(): câmera ortográfica e renderer seguem o tamanho do contêiner.
  function resize() {
    const width = container.clientWidth || 300;
    const height = container.clientHeight || 300;
    const aspect = width / height;
    camera.left = (-view_height * aspect) / 2;
    camera.right = (view_height * aspect) / 2;
    camera.top = half_height;
    camera.bottom = -half_height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height);
  }
  resize();
  if (typeof ResizeObserver !== 'undefined') {
    new ResizeObserver(resize).observe(container);
  } else {
    window.addEventListener('resize', resize);
  }

  const state = { is_visible: true };

  // update(delta, elapsed): sobe, balança em x e recicla no topo.
  function update(delta_time, elapsed_time) {
    for (const bubble of bubbles) {
      bubble.mesh.position.y += bubble.speed * delta_time;
      if (bubble.mesh.position.y - bubble.radius > half_height) {
        spawn(bubble, false);
      }
      bubble.mesh.position.x =
        bubble.base_x +
        Math.sin(elapsed_time * bubble.wobble_frequency + bubble.wobble_phase) *
          bubble.wobble_amplitude;
      bubble.mesh.rotation.y += delta_time * 0.3;
      fade(bubble);
    }
    renderer.render(scene, camera);
  }

  // render_static(): um quadro só, para prefers-reduced-motion.
  function render_static() {
    update(0, 0);
  }

  // Pausa fora da tela: seção não visível não redesenha.
  new IntersectionObserver(
    (entries) => {
      state.is_visible = entries[0].isIntersecting;
    },
    { threshold: 0 }
  ).observe(container);

  return { state, update, render_static };
}

const containers = document.querySelectorAll('.bubbles-container');
const instances = [...containers].map(create_bubbles).filter(Boolean);
const reduced_motion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reduced_motion) {
  instances.forEach((instance) => instance.render_static());
} else {
  // Um loop para todas as cenas; delta com teto evita salto pós-travamento.
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const delta_time = Math.min(clock.getDelta(), 0.05);
    const elapsed_time = clock.elapsedTime;
    for (const instance of instances) {
      if (instance.state.is_visible) instance.update(delta_time, elapsed_time);
    }
  }
  animate();
}
