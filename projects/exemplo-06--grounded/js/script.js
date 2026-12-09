(function () {
  "use strict";
  
  // Tailwind Config
  tailwind.config = {
    theme: {
      extend: {
        colors: {
          twilight: "#26466D",
          moss: "#BAA45C",
          "amber-sunset": "#E0A866",
          moonlight: "#F2EFE6",
        },
        fontFamily: {
          sans: ["Atkinson Hyperlegible", "sans-serif"],
          serif: ["Cormorant Garamond", "serif"],
        },
      },
    },
  };

  const CONFIG = {
    SCROLL_THRESHOLD: 50,
    ANIMATION_DURATION: { fast: 0.3, normal: 0.5, slow: 1, slide: 1.2 },
    STAGGER_DELAY: 0.1,
    MENU_LINK_ANIMATION_DELAY: 0.2,
    GSAP_EASE: {
      default: "power2.out",
      elastic: "elastic.out(1, 0.5)",
      sine: "sine.inOut",
      scroll: "power3.inOut",
    },
  };

  const selectors = {
    navbar: "#navbar",
    mobileMenuBtn: "#mobile-menu-btn",
    mobileMenuClose: "#mobile-menu-close",
    mobileMenuOverlay: "#mobile-menu-overlay",
    mobileMenuLinks: ".mobile-menu-link",
    contactForm: "#contact-form",
    navLinks: ".nav-link",
    heroSection: "#hero",
    heroIcon: "#hero-icon",
    heroTitle: "#hero-title",
    heroSubtitle: "#hero-subtitle",
    heroCta: "#hero-cta",
    heroScrollBtn: "#hero-scroll-btn",
    footerYear: "#footer-year",
    mobileCta: "#mobile-cta",
    gsapSlideElements: ".gsap-slide:not(.benefit-card)",
    anchorLinks: 'a[href^="#"]',
  };

  function querySelector(selector) {
    return document.querySelector(selector);
  }

  function querySelectorAll(selector) {
    return document.querySelectorAll(selector);
  }

  function safeCall(fn, context = {}) {
    try {
      return fn.call(context);
    } catch (error) {
      console.error("Execution error:", error);
      return null;
    }
  }

  function initLucide() {
    if (typeof lucide !== "undefined" && lucide.createIcons) {
      lucide.createIcons();
    }
  }

  function initGSAP() {
    if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
      gsap.registerPlugin(ScrollTrigger);
    }
  }

  const Navbar = {
    init() {
      const navbar = querySelector(selectors.navbar);
      if (!navbar) return;

      const onScroll = () => {
        const scrolled = window.scrollY > CONFIG.SCROLL_THRESHOLD;
        navbar.classList.toggle("scrolled", scrolled);
      };

      window.addEventListener("scroll", onScroll, { passive: true });
    },
  };

  const MobileMenu = {
    init() {
      const btn = querySelector(selectors.mobileMenuBtn);
      const closeBtn = querySelector(selectors.mobileMenuClose);
      const overlay = querySelector(selectors.mobileMenuOverlay);
      const links = querySelectorAll(selectors.mobileMenuLinks);

      if (!btn || !overlay) return;

      const open = () => {
        overlay.classList.add("active");
        document.body.style.overflow = "hidden";
        btn.setAttribute("aria-expanded", "true");

        if (typeof gsap !== "undefined") {
          gsap.fromTo(
            links,
            { opacity: 0, x: 50 },
            {
              opacity: 1,
              x: 0,
              duration: CONFIG.ANIMATION_DURATION.normal,
              stagger: CONFIG.STAGGER_DELAY,
              ease: CONFIG.GSAP_EASE.default,
              delay: CONFIG.MENU_LINK_ANIMATION_DELAY,
            },
          );
        }

        (closeBtn || btn).focus();
      };

      const close = (restore_focus = false) => {
        overlay.classList.remove("active");
        document.body.style.overflow = "";
        btn.setAttribute("aria-expanded", "false");
        if (restore_focus) btn.focus();
      };

      btn.addEventListener("click", open);
      closeBtn?.addEventListener("click", () => close(true));

      links.forEach((link) => link.addEventListener("click", () => close()));

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && overlay.classList.contains("active")) {
          close(true);
        }
      });
    },
  };

  const HeroAnimations = {
    init() {
      const icon = querySelector(selectors.heroIcon);
      if (!icon || !gsap) return;

      gsap.fromTo(
        icon,
        { scale: 0.8, opacity: 0 },
        {
          scale: 1,
          opacity: 1,
          duration: 1.2,
          ease: CONFIG.GSAP_EASE.elastic,
          scrollTrigger: {
            trigger: selectors.heroSection,
            start: "top center",
          },
        },
      );

      gsap.to(icon, {
        scale: 1.1,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: CONFIG.GSAP_EASE.sine,
      });

      const staggeredElements = [
        { selector: selectors.heroTitle, delay: 0.3 },
        { selector: selectors.heroSubtitle, delay: 0.5 },
        { selector: selectors.heroCta, delay: 0.7 },
      ];

      staggeredElements.forEach(({ selector, delay }) => {
        const element = querySelector(selector);
        if (!element) return;

        gsap.fromTo(
          element,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            delay,
            ease: CONFIG.GSAP_EASE.default,
          },
        );
      });
    },
  };

  const ScrollAnimations = {
    init() {
      if (!gsap || !ScrollTrigger) return;

      const slideElements = querySelectorAll(selectors.gsapSlideElements);

      slideElements.forEach((element) => {
        gsap.fromTo(
          element,
          { opacity: 0, y: 50, filter: "blur(6px)" },
          {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            duration: CONFIG.ANIMATION_DURATION.slide,
            ease: CONFIG.GSAP_EASE.default,
            scrollTrigger: {
              trigger: element,
              start: "top 85%",
              once: true,
            },
          },
        );
      });

    },
  };

  const ContactForm = {
    init() {
      const form = querySelector(selectors.contactForm);
      if (!form) return;

      const success_panel = document.getElementById("form-success");
      const submit_btn = document.getElementById("submit-btn");
      const summary = document.getElementById("form-error-summary");
      const send_another_btn = document.getElementById("send-another-btn");
      const step2 = document.getElementById("form-step-2");
      const experience_error = document.getElementById("experience-error");
      let is_sending = false;

      // Validação por campo: retorna "" quando válido
      const fields = {
        name: {
          el: document.getElementById("name"),
          error: document.getElementById("name-error"),
          validate: (value) => (value.trim() ? "" : "Enter your name."),
        },
        email: {
          el: document.getElementById("email"),
          error: document.getElementById("email-error"),
          validate: (value) =>
            /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
              ? ""
              : "Email must include @.",
        },
      };

      function selected_experience() {
        return form.querySelector('input[name="experience"]:checked');
      }

      function set_error(field, message) {
        if (!field.el || !field.error) return;
        field.error.textContent = message;
        field.error.classList.toggle("hidden", !message);
        field.el.setAttribute("aria-invalid", message ? "true" : "false");
      }

      function validate_field(key) {
        const field = fields[key];
        if (!field.el) return true;
        const message = field.validate(field.el.value || "");
        set_error(field, message);
        return !message;
      }

      function validate_experience() {
        const ok = Boolean(selected_experience());
        if (experience_error) {
          experience_error.textContent = ok ? "" : "Choose an experience.";
          experience_error.classList.toggle("hidden", ok);
        }
        return ok;
      }

      function hide_summary() {
        if (!summary) return;
        summary.textContent = "";
        summary.classList.add("hidden");
      }

      function show_summary(message) {
        if (!summary) return;
        summary.textContent = message;
        summary.classList.remove("hidden");
      }

      // Etapa 2 só abre (e o CTA habilita) depois da escolha na etapa 1
      function set_step2_enabled(enabled) {
        ["name", "email", "message"].forEach((id) => {
          const el = document.getElementById(id);
          if (el) el.disabled = !enabled;
        });
        if (step2) {
          step2.classList.toggle("hidden", !enabled);
          step2.setAttribute("aria-disabled", String(!enabled));
          if (enabled) {
            step2.classList.remove("step-in");
            step2.offsetHeight;
            step2.classList.add("step-in");
          }
        }
        if (submit_btn) submit_btn.disabled = !enabled || is_sending;
      }

      function set_sending(sending) {
        is_sending = sending;
        if (submit_btn) {
          submit_btn.disabled = sending;
          submit_btn.textContent = sending ? "Sending…" : "Find my experience";
        }
        form.querySelectorAll("input, select, textarea").forEach((el) => {
          el.disabled = sending;
        });
        if (!sending) set_step2_enabled(Boolean(selected_experience()));
      }

      // Envio simulado (template sem backend): sucesso após 900ms, teto de 10s
      function send_request() {
        const timeout = new Promise((_, reject) =>
          setTimeout(() => reject(new Error("timeout")), 10000),
        );
        const request = new Promise((resolve) => setTimeout(resolve, 900));
        return Promise.race([request, timeout]);
      }

      function show_success() {
        form.classList.add("hidden");
        if (success_panel) {
          success_panel.classList.remove("hidden");
          success_panel.focus();
        }
      }

      function select_experience(value) {
        const radio = form.querySelector(`input[name="experience"][value="${value}"]`);
        if (!radio) return;
        radio.checked = true;
        validate_experience();
        set_step2_enabled(true);
      }

      // Troca de opção na etapa 1
      form.querySelectorAll('input[name="experience"]').forEach((radio) => {
        radio.addEventListener("change", () => {
          validate_experience();
          set_step2_enabled(true);
        });
      });

      // Valida ao sair do campo; limpa o erro ao digitar de novo
      Object.entries(fields).forEach(([key, field]) => {
        if (!field.el) return;
        field.el.addEventListener("blur", () => validate_field(key));
        field.el.addEventListener("input", () => {
          if (field.el.getAttribute("aria-invalid") === "true") validate_field(key);
        });
      });

      // Pré-seleção a partir dos CTAs dos cards de serviço
      document.querySelectorAll("[data-service]").forEach((cta) => {
        cta.addEventListener("click", () => select_experience(cta.dataset.service));
      });

      form.addEventListener("submit", (event) => {
        event.preventDefault();
        if (is_sending) return;

        const experience_ok = validate_experience();
        const field_results = Object.keys(fields).map((key) => validate_field(key));
        if (!experience_ok || field_results.includes(false)) {
          show_summary("Please fix the highlighted fields and try again.");
          const first_invalid =
            form.querySelector('[aria-invalid="true"]') ||
            form.querySelector('input[name="experience"]');
          first_invalid?.focus();
          return;
        }

        hide_summary();
        set_sending(true);
        send_request()
          .then(() => {
            set_sending(false);
            show_success();
          })
          .catch(() => {
            set_sending(false);
            show_summary(
              "Couldn't send your request. Connection lost. Try again, or email hello@bluetoneretreats.com.",
            );
            summary?.focus();
          });
      });

      if (send_another_btn) {
        send_another_btn.addEventListener("click", () => {
          form.reset();
          Object.values(fields).forEach((field) => set_error(field, ""));
          if (experience_error) {
            experience_error.textContent = "";
            experience_error.classList.add("hidden");
          }
          hide_summary();
          set_step2_enabled(false);
          success_panel?.classList.add("hidden");
          form.classList.remove("hidden");
          form.querySelector('input[name="experience"]')?.focus();
        });
      }
    },
  };

  const SmoothScroll = {
    init() {
      const anchors = querySelectorAll(selectors.anchorLinks);

      anchors.forEach((anchor) => {
        anchor.addEventListener("click", function (event) {
          const href = this.getAttribute("href");
          // href="#" nunca deve virar querySelector("#") (SyntaxError)
          if (!href || href === "#") {
            event.preventDefault();
            return;
          }
          const target = document.querySelector(href);
          if (!target) return;
          event.preventDefault();

          const reduce_motion = window.matchMedia(
            "(prefers-reduced-motion: reduce)",
          ).matches;
          const focus_name = this.hasAttribute("data-service");
          const after_scroll = () => {
            if (focus_name) document.getElementById("name")?.focus({ preventScroll: true });
          };

          if (
            !reduce_motion &&
            typeof gsap !== "undefined" &&
            typeof ScrollToPlugin !== "undefined"
          ) {
            gsap.to(window, {
              duration: 1,
              scrollTo: { y: target, offsetY: 80 },
              ease: CONFIG.GSAP_EASE.scroll,
              onComplete: after_scroll,
            });
          } else {
            target.scrollIntoView({ behavior: reduce_motion ? "auto" : "smooth" });
            if (focus_name) setTimeout(after_scroll, reduce_motion ? 0 : 700);
          }
        });
      });
    },
  };

  const ScrollSpy = {
    init() {
      const links = querySelectorAll(selectors.navLinks);
      if (!links.length || !("IntersectionObserver" in window)) return;

      const sections = [...links]
        .map((link) => document.querySelector(link.getAttribute("href")))
        .filter(Boolean);

      const set_active = (id) => {
        links.forEach((link) => {
          const active = link.getAttribute("href") === `#${id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "true");
          else link.removeAttribute("aria-current");
        });
      };

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) set_active(entry.target.id);
          });
        },
        { rootMargin: "-40% 0px -55% 0px" },
      );

      sections.forEach((section) => observer.observe(section));
    },
  };

  const HeroScrollButton = {
    init() {
      const btn = querySelector(selectors.heroScrollBtn);
      if (!btn) return;

      const hide_on_scroll = () => {
        const past = window.scrollY > window.innerHeight * 0.4;
        btn.classList.toggle("opacity-0", past);
        btn.classList.toggle("pointer-events-none", past);
      };

      btn.addEventListener("click", () => {
        const reduce_motion = window.matchMedia(
          "(prefers-reduced-motion: reduce)",
        ).matches;
        document.getElementById("about")?.scrollIntoView({
          behavior: reduce_motion ? "auto" : "smooth",
        });
      });

      let ticking = false;
      window.addEventListener(
        "scroll",
        () => {
          if (ticking) return;
          ticking = true;
          requestAnimationFrame(() => {
            hide_on_scroll();
            ticking = false;
          });
        },
        { passive: true },
      );
      hide_on_scroll();
    },
  };

  const MobileCta = {
    init() {
      const bar = querySelector(selectors.mobileCta);
      if (!bar) return;

      let past_hero = false;
      let contact_visible = false;
      let footer_visible = false;

      const render = () => {
        const show = past_hero && !contact_visible && !footer_visible;
        bar.classList.toggle("translate-y-full", !show);
      };

      const watch = (el, set, threshold) => {
        if (!el || !("IntersectionObserver" in window)) return;
        new IntersectionObserver(
          (entries) => {
            set(entries[0].isIntersecting);
            render();
          },
          { threshold },
        ).observe(el);
      };

      const hero = document.getElementById("hero");
      if (hero && "IntersectionObserver" in window) {
        new IntersectionObserver(
          (entries) => {
            past_hero = !entries[0].isIntersecting && window.scrollY > 0;
            render();
          },
          { threshold: 0 },
        ).observe(hero);
      }

      watch(document.getElementById("contact"), (v) => (contact_visible = v), 0.12);
      watch(document.querySelector("footer"), (v) => (footer_visible = v), 0.05);
    },
  };

  // Reveal da seção de benefícios: fail-safe (sem JS/IO/reduced-motion o conteúdo fica visível)
  const BenefitsReveal = {
    init() {
      const section = document.getElementById("benefits");
      if (!section) return;

      const items = section.querySelectorAll(".benefit-reveal");
      if (!items.length) return;
      if (!("IntersectionObserver" in window)) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      section.classList.add("is-armed");
      items.forEach((el, index) => {
        el.style.transitionDelay = `${Math.min(index, 6) * 70}ms`;
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
      );

      items.forEach((el) => observer.observe(el));
    },
  };

  // Círculo que respira do card em destaque: 4s inspira, 6s expira, com pausa
  const BenefitsBreathing = {
    init() {
      const circle = document.getElementById("breathing-card-circle");
      const phase_text = document.getElementById("breathing-card-phase");
      const toggle_btn = document.getElementById("breathing-card-toggle");
      if (!circle || !phase_text || !toggle_btn) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        phase_text.textContent = "In 4, out 6";
        circle.style.transform = "scale(1.15)";
        toggle_btn.classList.add("hidden");
        return;
      }

      const phases = [
        { label: "Breathe in", duration: 4000, scale: 1.18 },
        { label: "Breathe out", duration: 6000, scale: 1 },
      ];
      let timer = null;
      let phase_index = 0;
      let phase_started = 0;
      let phase_duration = phases[0].duration;
      let remaining_ms = phases[0].duration;
      let animating = false;
      let user_paused = false;
      let on_screen = true;

      function freeze() {
        if (!animating) return;
        clearTimeout(timer);
        timer = null;
        remaining_ms = Math.max(0, phase_duration - (performance.now() - phase_started));
        const current = getComputedStyle(circle).transform;
        circle.style.transition = "none";
        circle.style.transform = current;
        animating = false;
      }

      function resume() {
        if (animating || user_paused || !on_screen) return;
        const phase = phases[phase_index];
        phase_started = performance.now();
        phase_duration = remaining_ms;
        circle.style.transition = `transform ${remaining_ms}ms cubic-bezier(0.45, 0, 0.55, 1)`;
        circle.style.transform = `scale(${phase.scale})`;
        animating = true;
        timer = setTimeout(() => {
          phase_index = (phase_index + 1) % phases.length;
          remaining_ms = phases[phase_index].duration;
          phase_text.textContent = phases[phase_index].label;
          animating = false;
          resume();
        }, remaining_ms);
      }

      toggle_btn.addEventListener("click", () => {
        user_paused = !user_paused;
        toggle_btn.setAttribute("aria-pressed", String(user_paused));
        toggle_btn.textContent = user_paused ? "Play animation" : "Pause animation";
        if (user_paused) freeze();
        else resume();
      });

      if ("IntersectionObserver" in window) {
        new IntersectionObserver(
          (entries) => {
            on_screen = entries[0].isIntersecting;
            if (!on_screen) freeze();
            else resume();
          },
          { threshold: 0.2 },
        ).observe(circle);
      }

      document.addEventListener("visibilitychange", () => {
        if (document.hidden) freeze();
        else resume();
      });

      resume();
    },
  };

  // FAQ: abertura/fechamento suaves com altura animada (details nativo é o fallback)
  const FaqAccordion = {
    init() {
      const items = document.querySelectorAll("#faq details");
      if (!items.length) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      const transition = "height 0.35s cubic-bezier(0.22, 1, 0.36, 1)";

      items.forEach((item) => {
        const summary = item.querySelector("summary");
        const panel = item.querySelector(".faq__panel");
        if (!summary || !panel) return;

        summary.addEventListener("click", (event) => {
          event.preventDefault();
          if (item.dataset.animating) return;

          const cleanup = () => {
            panel.style.height = "";
            panel.style.transition = "";
            delete item.dataset.animating;
          };

          const animate_to = (target_height, on_done) => {
            item.dataset.animating = "true";
            let finished = false;
            const finish = () => {
              if (finished) return;
              finished = true;
              panel.removeEventListener("transitionend", on_transition_end);
              cleanup();
              if (on_done) on_done();
            };
            const on_transition_end = (e) => {
              if (e.propertyName === "height") finish();
            };
            panel.addEventListener("transitionend", on_transition_end);
            setTimeout(finish, 450);
            panel.style.height = `${target_height}px`;
          };

          if (item.open) {
            panel.style.height = `${panel.scrollHeight}px`;
            panel.offsetHeight;
            panel.style.transition = transition;
            animate_to(0, () => {
              item.open = false;
            });
          } else {
            item.open = true;
            const target_height = panel.scrollHeight;
            panel.style.height = "0px";
            panel.offsetHeight;
            panel.style.transition = transition;
            animate_to(target_height);
          }
        });
      });
    },
  };

  const FooterYear = {
    init() {
      const el = querySelector(selectors.footerYear);
      if (el) el.textContent = String(new Date().getFullYear());
    },
  };

  // Respiração guiada de 1 minuto: inspira 4s, expira 6s, 6 ciclos
  const BreathingPractice = {
    init() {
      const start_btn = document.getElementById("breathing_start");
      const stop_btn = document.getElementById("breathing_stop");
      const circle = document.getElementById("breathing_circle");
      const phase_el = document.getElementById("breathing_phase");
      const time_el = document.getElementById("breathing_time");
      const progress_el = document.getElementById("breathing_progress");
      if (!start_btn || !stop_btn || !circle || !phase_el || !time_el) return;

      const total_ms = 60000;
      const phases = [];
      for (let i = 0; i < 6; i += 1) {
        phases.push({ label: "Breathe in", duration: 4000, scale: 1.35 });
        phases.push({ label: "Breathe out", duration: 6000, scale: 1 });
      }

      const reduce_motion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      let raf_id = null;
      let timers = [];
      let started_at = 0;

      function clear_timers() {
        timers.forEach(clearTimeout);
        timers = [];
      }

      function set_phase(phase) {
        phase_el.textContent = phase.label;
        if (!reduce_motion) {
          circle.style.transition = `transform ${phase.duration}ms cubic-bezier(0.45, 0, 0.55, 1)`;
          circle.style.transform = `scale(${phase.scale})`;
        }
      }

      function reset_visual() {
        circle.style.transform = "scale(1)";
        if (progress_el) progress_el.style.width = "0%";
      }

      function stop(reset_texts = true) {
        clear_timers();
        if (raf_id) cancelAnimationFrame(raf_id);
        raf_id = null;
        reset_visual();
        start_btn.classList.remove("hidden");
        start_btn.classList.add("inline-flex");
        stop_btn.classList.add("hidden");
        stop_btn.classList.remove("inline-flex");
        if (reset_texts) {
          phase_el.textContent = "Ready?";
          time_el.textContent = "60";
        }
      }

      function tick(now) {
        const elapsed = now - started_at;
        const remaining = Math.max(0, total_ms - elapsed);
        time_el.textContent = String(Math.ceil(remaining / 1000));
        if (progress_el) progress_el.style.width = `${(elapsed / total_ms) * 100}%`;
        if (remaining <= 0) {
          stop(false);
          phase_el.textContent = "Done";
          time_el.textContent = "0";
          return;
        }
        raf_id = requestAnimationFrame(tick);
      }

      function start() {
        stop();
        started_at = performance.now();
        start_btn.classList.add("hidden");
        start_btn.classList.remove("inline-flex");
        stop_btn.classList.remove("hidden");
        stop_btn.classList.add("inline-flex");

        let index = 0;
        const next_phase = () => {
          if (index >= phases.length) return;
          const phase = phases[index];
          index += 1;
          set_phase(phase);
          timers.push(setTimeout(next_phase, phase.duration));
        };
        next_phase();
        raf_id = requestAnimationFrame(tick);
      }

      start_btn.addEventListener("click", start);
      stop_btn.addEventListener("click", () => stop());
      document.addEventListener("visibilitychange", () => {
        if (document.hidden) stop();
      });
    },
  };

  // Loader: sai no load (mín. 600ms de exibição) com teto de 3s
  const PageLoader = {
    init() {
      const loader = document.getElementById("loader");
      if (!loader) return;

      document.body.classList.add("is-loading");
      const started_at = performance.now();
      let hidden = false;

      const hide = () => {
        if (hidden) return;
        hidden = true;
        const wait = Math.max(0, 600 - (performance.now() - started_at));
        setTimeout(() => {
          loader.classList.add("is-hidden");
          document.body.classList.remove("is-loading");
          loader.setAttribute("aria-hidden", "true");
          setTimeout(() => loader.remove(), 750);
        }, wait);
      };

      if (document.readyState === "complete") hide();
      else window.addEventListener("load", hide, { once: true });
      setTimeout(hide, 3000);
    },
  };

  function init() {
    safeCall(PageLoader.init);
    safeCall(initLucide);
    safeCall(initGSAP);
    safeCall(Navbar.init);
    safeCall(MobileMenu.init);
    safeCall(HeroAnimations.init);
    safeCall(ScrollAnimations.init);
    safeCall(ContactForm.init);
    safeCall(SmoothScroll.init);
    safeCall(ScrollSpy.init);
    safeCall(HeroScrollButton.init);
    safeCall(MobileCta.init);
    safeCall(BreathingPractice.init);
    safeCall(BenefitsReveal.init);
    safeCall(BenefitsBreathing.init);
    safeCall(FaqAccordion.init);
    safeCall(FooterYear.init);

    setTimeout(() => safeCall(initLucide), 100);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
