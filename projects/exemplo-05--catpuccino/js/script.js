document.addEventListener('DOMContentLoaded', () => {
	// Pausa o vídeo do hero para quem prefere menos movimento
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
		document.querySelector('.hero__bg')?.pause();
	}

	// Inicializa os ícones (Lucide - ícones UI)
	if (typeof lucide !== 'undefined') {
		lucide.createIcons();
	}

	initFloatingCats();    // Gatos flutuantes e animação GSAP
	initNavigation();      // Navegação e menu
	initImageLoader();     // Lazy loader das imagens
	initMenuTabs();        // Abas do menu (bebidas/sobremesas)
	initMenuModal();       // Modal lateral do menu
	initTestimonialsSlider(); // Slider de depoimentos
	initFaq();             // Acordeão de perguntas frequentes
	initGallery();         // Galeria com visualizador de fotos
	initYear();            // Ano automático no footer
});

function initYear() {
	const yearElement = document.getElementById('year');
	if (yearElement) {
		yearElement.textContent = new Date().getFullYear();
	}
}

/**
 * ============================================
 * GATOS FLUTUANTES
 * ============================================
 * Cria os gatos dinamicamente e anima cada um com GSAP
 */
const FLOATING_CAT_ASSETS = [
	'./assets/cats/cat1.webp',
	'./assets/cats/cat2.webp',
	'./assets/cats/cat3.webp',
	'./assets/cats/cat4.webp',
	'./assets/cats/cat5.webp',
	'./assets/cats/cat6.webp',
	'./assets/cats/cat7.webp',
	'./assets/cats/cat8.webp',
	'./assets/cats/cat9.webp',
	'./assets/cats/cat10.webp',
];
const FLOATING_CAT_COUNT = 12;

function initFloatingCats() {
	const container = document.querySelector('.floating-cats-container');
	if (!container) return;

	const fragment = document.createDocumentFragment();
	const cats = [];

	for (let index = 0; index < FLOATING_CAT_COUNT; index += 1) {
		const cat = document.createElement('img');
		cat.src = FLOATING_CAT_ASSETS[index % FLOATING_CAT_ASSETS.length];
		cat.className = `floating-cat floating-cat--${index + 1}`;
		cat.alt = '';
		cat.decoding = 'async';
		fragment.appendChild(cat);
		cats.push(cat);
	}

	container.appendChild(fragment);

	// Respeita preferência por movimento reduzido e a presença do GSAP
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (typeof gsap === 'undefined' || reduceMotion) return;

	cats.forEach((cat, index) => {
		const direction = index % 2 === 0 ? 1 : -1;
		gsap.to(cat, {
			x: 30 * direction,
			y: index % 3 === 0 ? -25 : 25,
			rotation: 12 * direction,
			scale: 1.08,
			duration: 6 + (index % 4),
			delay: index * 0.35,
			repeat: -1,
			yoyo: true,
			ease: 'sine.inOut',
		});
	});
}

/**
 * ============================================
 * NAVEGAÇÃO
 * ============================================
 */
function initNavigation() {
	const nav = document.querySelector('.nav');
	const navToggle = document.querySelector('.nav__toggle');
	const mobileWrap = document.querySelector('.nav__mobile-wrap');
	const mobileClose = document.querySelector('.nav__mobile-close');
	const backdrop = document.querySelector('.nav__mobile-backdrop');
	const mobileLinks = document.querySelectorAll('.nav__mobile-link');
	const floatingCats = document.querySelector('.floating-cats-container');

	// Abrir menu
	if (navToggle) {
		navToggle.addEventListener('click', () => {
			mobileWrap.classList.add('active');
			navToggle.classList.add('active');
			document.body.style.overflow = 'hidden';
		});
	}

	// Fechar menu
	const closeMenu = () => {
		mobileWrap.classList.remove('active');
		navToggle.classList.remove('active');
		document.body.style.overflow = '';
	};

	if (mobileClose) {
		mobileClose.addEventListener('click', closeMenu);
	}

	if (backdrop) {
		backdrop.addEventListener('click', closeMenu);
	}

	// Fechar ao clicar em link
	mobileLinks.forEach(link => {
		link.addEventListener('click', closeMenu);
	});

	// Fechar com Escape
	document.addEventListener('keydown', (e) => {
		if (e.key === 'Escape' && mobileWrap?.classList.contains('active')) {
			closeMenu();
		}
	});

	// Scroll effect + Ocultar floating cats na seção #home
	window.addEventListener('scroll', () => {
		// Sombra na nav
		if (window.scrollY > 50) {
			nav.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.1)';
		} else {
			nav.style.boxShadow = '0 1px 3px rgba(0,0,0,0.08)';
		}

		// Ocultar floating cats quando na seção #home
		if (floatingCats) {
			const homeSection = document.getElementById('home');
			if (homeSection) {
				const homeRect = homeSection.getBoundingClientRect();
				const isInHome = homeRect.top <= 150 && homeRect.bottom >= 150;
				floatingCats.classList.toggle('hidden', isInHome);
			}
		}
	});

	// Verificar posição inicial
	if (floatingCats) {
		const homeSection = document.getElementById('home');
		if (homeSection) {
			const homeRect = homeSection.getBoundingClientRect();
			const isInHome = homeRect.top <= 150 && homeRect.bottom >= 150;
			if (isInHome) floatingCats.classList.add('hidden');
		}
	}

	// Smooth scroll
	document.querySelectorAll('a[href^="#"]').forEach(anchor => {
		anchor.addEventListener('click', function (e) {
			const targetId = this.getAttribute('href');
			if (targetId === '#') return;

			const target = document.querySelector(targetId);
			if (target) {
				e.preventDefault();
				const navHeight = nav.offsetHeight;
				const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - navHeight;
				window.scrollTo({ top: targetPosition, behavior: 'smooth' });
			}
		});
	});
}

/**
 * ============================================
 * ABAS DO MENU
 * ============================================
 * Controla as abas de Bebidas e Sobremesas
 * - Alterna classe active nas abas
 * - Mostra/oculta o painel correspondente
 */
function initMenuTabs() {
	// Seleciona todas as abas e painéis
	const tabs = document.querySelectorAll('.menu__tab');
	const panels = document.querySelectorAll('.menu__panel');

	// Adiciona evento de clique em cada aba
	tabs.forEach(tab => {
		tab.addEventListener('click', () => {
			const targetTab = tab.dataset.tab;

			// Remove classe active de todas as abas
			tabs.forEach(t => {
				t.classList.remove('menu__tab--active');
				t.setAttribute('aria-selected', 'false');
			});
			// Adiciona classe active na aba clicada
			tab.classList.add('menu__tab--active');
			tab.setAttribute('aria-selected', 'true');

			// Oculta todos os painéis
			panels.forEach(panel => {
				panel.classList.remove('menu__panel--active');
			});

			// Mostra o painel alvo
			const targetPanel = document.getElementById(targetTab);
			if (targetPanel) {
				targetPanel.classList.add('menu__panel--active');
			}
		});
	});
}

/**
 * ============================================
 * MODAL LATERAL DO MENU
 * ============================================
 * Abre o cardápio em um dialog lateral
 */
function initMenuModal() {
	const modal = document.getElementById('menu-modal');
	const openers = document.querySelectorAll('[data-menu-open]');
	const closeBtn = modal?.querySelector('[data-menu-close]');

	if (!modal || typeof modal.showModal !== 'function' || !openers.length) return;

	// Abre o modal e foca o botão de fechar
	openers.forEach(opener => {
		opener.addEventListener('click', () => {
			modal.showModal();
			document.body.style.overflow = 'hidden';
			closeBtn?.focus();
		});
	});

	closeBtn?.addEventListener('click', () => modal.close());

	modal.addEventListener('click', event => {
		if (event.target === modal) modal.close();
	});

	modal.addEventListener('close', () => {
		document.body.style.overflow = '';
	});
}

/**
 * ============================================
 * SLIDER DE DEPOIMENTOS (Swiper.js)
 * ============================================
 * Slider interativo com autoplay
 * - Autoplay com 5 segundos de delay
 * - Paginação com bullets customizados
 * - Loop contínuo
 * - Desktop: 3 slides, Tablet: 2 slides, Mobile: 1 slide
 */
function initTestimonialsSlider() {
	const slider = document.querySelector('.testimonials__slider');

	if (!slider || typeof Swiper === 'undefined') return;

	const swiper = new Swiper('.testimonials__slider', {
		slidesPerView: 1,
		spaceBetween: 32,
		loop: true,
		autoplay: {
			delay: 5000,
			disableOnInteraction: false,
			pauseOnMouseEnter: true,
		},
		breakpoints: {
			480: {
				slidesPerView: 1,
			},
			768: {
				slidesPerView: 2,
			},
			1024: {
				slidesPerView: 3,
			},
		},
	});

	// Navigation arrows
	const prevBtn = document.querySelector('.testimonials__arrow--prev');
	const nextBtn = document.querySelector('.testimonials__arrow--next');

	if (prevBtn) {
		prevBtn.addEventListener('click', () => swiper.slidePrev());
	}
	if (nextBtn) {
		nextBtn.addEventListener('click', () => swiper.slideNext());
	}

	const dots = document.querySelectorAll('.testimonials__dot');
	if (dots.length > 0) {
		swiper.on('slideChange', () => {
			dots.forEach((dot, index) => {
				dot.classList.toggle('testimonials__dot--active', index === swiper.realIndex);
			});
		});

		dots.forEach((dot, index) => {
			dot.addEventListener('click', () => {
				swiper.slideToLoop(index);
			});
		});
	}
}

/**
 * ============================================
 * FAQ
 * ============================================
 * Abre e fecha as respostas com animação suave
 */
function initFaq() {
	const items = document.querySelectorAll('.faq__item');

	if (!items.length) return;

	// Sem GSAP ou com movimento reduzido, o details nativo já funciona
	const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	if (reduceMotion || typeof gsap === 'undefined') return;

	items.forEach((item) => {
		const summary = item.querySelector('.faq__question');
		const answer = item.querySelector('.faq__answer');

		if (!summary || !answer) return;

		let animating = false;

		summary.addEventListener('click', (event) => {
			event.preventDefault();
			if (animating) return;

			animating = true;
			gsap.killTweensOf(answer);

			// Fecha com altitude e opacidade decrescentes
			if (item.open) {
				gsap.set(answer, { height: 'auto', overflow: 'hidden' });
				gsap.to(answer, {
					height: 0,
					opacity: 0,
					y: -6,
					duration: 0.36,
					ease: 'power3.inOut',
					onComplete: () => {
						item.open = false;
						gsap.set(answer, { clearProps: 'height,opacity,overflow,transform' });
						animating = false;
					},
				});
				return;
			}

			// Abre medindo a altitude final antes de limpar os estilos
			item.open = true;
			gsap.fromTo(
				answer,
				{ height: 0, opacity: 0, y: -6, overflow: 'hidden' },
				{
					height: 'auto',
					opacity: 1,
					y: 0,
					duration: 0.42,
					ease: 'power3.out',
					onComplete: () => {
						gsap.set(answer, { clearProps: 'height,opacity,overflow,transform' });
						animating = false;
					},
				}
			);
		});
	});
}

/**
 * ============================================
 * LAZY LOADER DAS IMAGENS
 * ============================================
 * Faz fade-in das imagens com loading="lazy"
 */
function initImageLoader() {
	const images = document.querySelectorAll('img[loading="lazy"]');

	if (!images.length) return;

	document.documentElement.classList.add('js');

	images.forEach(img => {
		img.classList.add('lazy-img');

		if (img.complete) {
			img.classList.add('is-loaded');
			return;
		}

		const markLoaded = () => img.classList.add('is-loaded');
		img.addEventListener('load', markLoaded, { once: true });
		img.addEventListener('error', markLoaded, { once: true });
	});
}

/**
 * ============================================
 * GALERIA
 * ============================================
 * Abre as fotos em um dialog com navegação
 */
function initGallery() {
	const gallery = document.querySelector('.gallery');
	const lightbox = document.querySelector('.gallery__lightbox');

	if (!gallery || !lightbox || typeof lightbox.showModal !== 'function') return;

	const items = Array.from(gallery.querySelectorAll('.gallery__item'));
	const image = lightbox.querySelector('.gallery__lightbox-image');
	const closeBtn = lightbox.querySelector('.gallery__lightbox-close');
	const prevBtn = lightbox.querySelector('.gallery__lightbox-nav--prev');
	const nextBtn = lightbox.querySelector('.gallery__lightbox-nav--next');

	if (!items.length || !image) return;

	let currentIndex = 0;

	// Atualiza a imagem exibida e mantém o índice no intervalo da galeria
	function showPhoto(index) {
		currentIndex = (index + items.length) % items.length;
		const source = items[currentIndex].querySelector('img');
		image.src = source.src;
		image.alt = source.alt;
	}

	items.forEach((item, index) => {
		item.addEventListener('click', () => {
			showPhoto(index);
			lightbox.showModal();
		});
	});

	closeBtn?.addEventListener('click', () => lightbox.close());
	prevBtn?.addEventListener('click', () => showPhoto(currentIndex - 1));
	nextBtn?.addEventListener('click', () => showPhoto(currentIndex + 1));

	lightbox.addEventListener('click', (event) => {
		if (event.target === lightbox) lightbox.close();
	});
}
