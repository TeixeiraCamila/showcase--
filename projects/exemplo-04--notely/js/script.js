lucide.createIcons();

// LOADER: some ao terminar de carregar (failsafe cobre erro de rede)
const loader = document.querySelector('.loader');
const loaderWrap = document.querySelector('.loader__draw-wrap');
const loaderShownAt = Date.now();
let loaderDrawStartedAt = null;

function hideLoader() {
	const reference = loaderDrawStartedAt ?? loaderShownAt;
	const minDisplay = reducedMotion ? 0 : 1900;
	const elapsed = Date.now() - reference;
	if (elapsed < minDisplay) {
		setTimeout(hideLoader, minDisplay - elapsed);
		return;
	}
	loader?.classList.add('is-hidden');
}

// O SVG chega por fetch: os traços só começam quando ele está no DOM
async function loadLoaderLogo() {
	if (!loaderWrap) return;
	try {
		const response = await fetch('./assets/logo.svg');
		if (!response.ok) throw new Error(`logo.svg ${response.status}`);
		loaderWrap.innerHTML = await response.text();
		const svg = loaderWrap.querySelector('svg');
		svg?.setAttribute('class', 'loader__draw');
		svg?.removeAttribute('width');
		svg?.removeAttribute('height');
		svg?.setAttribute('aria-hidden', 'true');
		svg?.setAttribute('focusable', 'false');
		loaderWrap.querySelectorAll('path, ellipse').forEach((el, i) => {
			el.classList.add('draw-path');
			el.setAttribute('pathLength', '1');
			el.style.setProperty('--d', `${Math.min(i * 0.0025, 0.85).toFixed(2)}s`);
		});
	} catch {
		const img = document.createElement('img');
		img.className = 'loader__logo-fallback';
		img.src = './assets/logo.webp';
		img.alt = '';
		loaderWrap.replaceChildren(img);
	}
	loaderDrawStartedAt = Date.now();
	hideLoader();
}

loadLoaderLogo();
window.addEventListener('load', hideLoader);
setTimeout(hideLoader, 2500);

// HERO COLLAGE: troca de cartas, uma vez no load e a cada hover
const collage = document.querySelector('.hero-collage');
const frontCard = document.querySelector('.hero-collage__front');
const backCard = document.querySelector('.hero-collage__back');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const FRONT_REST = 'translate(0, 0) rotate(-3deg) scale(1)';
const FRONT_BACK = 'translate(36%, -23%) rotate(5deg) scale(0.69)';
const BACK_REST = 'translate(0, 0) rotate(5deg) scale(1)';
const BACK_MAIN = 'translate(-53%, 34%) rotate(-3deg) scale(1.45)';

let collageSwapped = false;
let collagePlaying = false;

function playCardSwap() {
	if (!collage || !frontCard || !backCard || reducedMotion || collagePlaying) return;
	collagePlaying = true;

	const toSwapped = !collageSwapped;
	// Quem assume o slot principal sai primeiro para a direita,
	// depois passa por cima da outra até o slot principal
	const incoming = toSwapped ? backCard : frontCard;
	const outgoing = toSwapped ? frontCard : backCard;
	const incomingStart = toSwapped ? BACK_REST : FRONT_BACK;
	const incomingPeek = toSwapped
		? 'translate(18%, 8%) rotate(8deg) scale(1.06)'
		: 'translate(48%, -18%) rotate(7deg) scale(0.75)';
	const incomingEnd = toSwapped ? BACK_MAIN : FRONT_REST;
	const outgoingStart = toSwapped ? FRONT_REST : BACK_MAIN;
	const outgoingEnd = toSwapped ? FRONT_BACK : BACK_REST;

	// Cancela fills anteriores para o z-index não acumular entre trocas
	frontCard.getAnimations().forEach((anim) => anim.cancel());
	backCard.getAnimations().forEach((anim) => anim.cancel());
	outgoing.style.zIndex = '1';
	const incomingAnim = incoming.animate(
		[
			{ transform: incomingStart, zIndex: '1', offset: 0 },
			{ transform: incomingPeek, zIndex: '1', offset: 0.3 },
			{ transform: incomingPeek, zIndex: '3', offset: 0.31 },
			{ transform: incomingEnd, zIndex: '3', offset: 1 },
		],
		{ duration: 2600, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'forwards' },
	);
	// Enquanto isso, a outra vai lentamente encolhendo para o slot de trás
	const outgoingAnim = outgoing.animate(
		[{ transform: outgoingStart }, { transform: outgoingEnd }],
		{ duration: 2600, delay: 150, easing: 'cubic-bezier(.45, 0, .25, 1)', fill: 'forwards' },
	);

	Promise.allSettled([incomingAnim.finished, outgoingAnim.finished]).then(() => {
		collagePlaying = false;
		collageSwapped = toSwapped;
	});
}

if (collage && !reducedMotion) {
	setTimeout(playCardSwap, 1400);
	collage.addEventListener('mouseenter', playCardSwap);
}

// REVEAL: polaroids assentam uma vez ao entrar na tela
const revealObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add('is-visible');
			revealObserver.unobserve(entry.target);
		});
	},
	{ threshold: 0.2 },
);

// STAMP-IN: selo bate no papel uma vez ao aparecer
const stampObserver = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return;
			entry.target.classList.add('is-stamped');
			stampObserver.unobserve(entry.target);
		});
	},
	{ threshold: 0.5 },
);

if (reducedMotion || !('IntersectionObserver' in window)) {
	document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
	document.querySelectorAll('.stamp-in').forEach((el) => el.classList.add('is-stamped'));
} else {
	document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
	document.querySelectorAll('.stamp-in').forEach((el) => stampObserver.observe(el));
}

// SCROLLSPY: marca o link da seção atual na navegação
const navLinks = document.querySelectorAll('.nav-link');
const spyTargets = ['home', 'features', 'history', 'shop']
	.map((id) => document.getElementById(id))
	.filter(Boolean);

function setActiveNav(sectionId) {
	navLinks.forEach((link) => {
		const isActive = link.getAttribute('href') === `#${sectionId}`;
		link.classList.toggle('is-active', isActive);
		if (isActive) {
			link.setAttribute('aria-current', 'true');
		} else {
			link.removeAttribute('aria-current');
		}
	});
}

if ('IntersectionObserver' in window && spyTargets.length) {
	const navObserver = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) setActiveNav(entry.target.id);
			});
		},
		{ rootMargin: '-40% 0px -55% 0px' },
	);
	spyTargets.forEach((target) => navObserver.observe(target));
}
