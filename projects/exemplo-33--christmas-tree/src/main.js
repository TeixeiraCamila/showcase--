import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

import { createTree } from './tree.js';
import { createOrnaments } from './ornaments.js';
import { createLights } from './lights.js';
import { createSnow } from './snow.js';

import './style.css';

// Velocidade do giro automático, em rad/s.
const rotation_speed = 0.18;

const container = document.querySelector('#christmas_canvas');

const scene = new THREE.Scene();
// Fundo #0d130e, mesmo valor de --scene-bg no CSS.
scene.background = new THREE.Color('#0d130e');

// Aspect acompanha o container; o handler de resize recalcula em mudanças de tamanho.
const camera = new THREE.PerspectiveCamera(
  45,
  container.clientWidth / container.clientHeight,
  0.1,
  100
);

camera.position.set(8, 6, 10);
camera.lookAt(0, 3, 0);

const renderer = new THREE.WebGLRenderer({ antialias: true });

// Teto 2 em devicePixelRatio: menos fragmentos por pixel em tela retina.
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(container.clientWidth, container.clientHeight);

container.appendChild(renderer.domElement);

// Arrastar gira a câmera. Roda e pinça mudam a distância.
const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 3, 0);
controls.enableDamping = true; // inércia ao soltar o arrasto
controls.dampingFactor = 0.05;
controls.enablePan = false; // alvo fixo em (0,3,0): pan deslocaria a mira
controls.minDistance = 6.5; // 6.5: zoom mais perto
controls.maxDistance = 18; // 18: zoom mais longe
controls.minPolarAngle = 0.35; // 0.35 até quase o topo da árvore
controls.maxPolarAngle = 1.52; // 1.52 até quase o plano do chão

const ambientLight = new THREE.AmbientLight('#ffffff', 2);
scene.add(ambientLight);

// Direcional em (5,10,5): volume nos cones e nas bolas.
const directionalLight = new THREE.DirectionalLight('#ffffff', 3);
directionalLight.position.set(5, 10, 5);
scene.add(directionalLight);

// Enfeites e luzes entram no grupo retornado por createTree. A neve entra na cena.
const tree = createTree(scene);
// createOrnaments(tree);
const lights = createLights(tree);
const snow = createSnow(scene);

// prefers-reduced-motion: is_rotating nasce false.
let is_rotating = !window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const rotation_button = document.querySelector('#toggle_rotation');

// set_rotation(v): grava v na variável e reflete v no rótulo e no aria-pressed.
function set_rotation(value) {
  is_rotating = value;
  rotation_button.setAttribute('aria-pressed', String(value));
  rotation_button.textContent = value ? 'Pause rotation' : 'Resume rotation';
}

rotation_button.addEventListener('click', () => {
  set_rotation(!is_rotating);
});
// Rótulo inicial segue is_rotating, com a preferência do sistema já aplicada.
set_rotation(is_rotating);

// connect(document): aba oculta zera o delta. Ao voltar, a árvore não pula.
const timer = new THREE.Timer();
timer.connect(document);

// animate(t): um passo por quadro, com t do requestAnimationFrame.
function animate(timestamp) {
  requestAnimationFrame(animate);

  timer.update(timestamp);

  // Teto de 0.05s de delta: quadro travado não vira salto de rotação.
  const delta_time = Math.min(timer.getDelta(), 0.05);
  const elapsed_time = timer.getElapsed();

  if (is_rotating) {
    tree.rotation.y += delta_time * rotation_speed;
  }

  lights.update(elapsed_time); // fase da cintilação
  snow.update(delta_time); // queda segue o tempo real
  controls.update();

  renderer.render(scene, camera);
}

animate();

// Resize: aspect e renderer seguem container.clientWidth/Height.
window.addEventListener('resize', () => {
  // Fallback: container sem tamanho usa a janela.
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  camera.aspect = width / height;
  camera.updateProjectionMatrix();

  renderer.setSize(width, height);
});
