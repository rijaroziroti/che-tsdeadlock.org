export const HERO_AUTOPLAY_MS = 5500;

type EmblaApi = {
  selectedScrollSnap: () => number;
  scrollTo: (n: number) => void;
  on: (event: string, cb: () => void) => void;
};

type AutoplayPlugin = {
  stop: () => void;
  play: () => void;
  reset?: () => void;
};

function restartProgress(progressEl: HTMLElement) {
  progressEl.style.animation = 'none';
  void progressEl.offsetWidth;
  progressEl.style.animation = `hero-embla-progress ${HERO_AUTOPLAY_MS}ms linear forwards`;
}

/** Autoplay reset after manual nav — debounce so one click = one slide. */
function scheduleAutoplayResume(autoplay: AutoplayPlugin) {
  autoplay.reset?.();
  autoplay.play();
}

function bindHeroArrows(wrapper: HTMLElement, autoplay: AutoplayPlugin) {
  const carouselRoot = wrapper.querySelector<HTMLElement>('[data-hero-embla]');
  if (!carouselRoot) return;

  const prev =
    carouselRoot.querySelector<HTMLButtonElement>('[data-sw-carousel-previous]') ??
    carouselRoot.querySelector<HTMLButtonElement>('[data-slot="carousel-previous"]');
  const next =
    carouselRoot.querySelector<HTMLButtonElement>('[data-sw-carousel-next]') ??
    carouselRoot.querySelector<HTMLButtonElement>('[data-slot="carousel-next"]');

  const wire = (button: HTMLButtonElement | null) => {
    if (!button || button.dataset.heroArrowBound === 'true') return;
    button.dataset.heroArrowBound = 'true';
    /** Bubble listener only — Starwind/Embla already scrolls once per click. */
    button.addEventListener('click', () => {
      scheduleAutoplayResume(autoplay);
    });
  };

  wire(prev);
  wire(next);
}

function bindHeroDots(wrapper: HTMLElement, api: EmblaApi, autoplay: AutoplayPlugin) {
  const dotsRoot = wrapper.querySelector('[data-hero-embla-dots]');
  if (!dotsRoot) return;

  const dots = Array.from(dotsRoot.querySelectorAll<HTMLButtonElement>('[data-hero-embla-dot]'));

  const syncProgress = () => {
    const index = api.selectedScrollSnap();
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    dots.forEach((dot, i) => {
      const progress = dot.querySelector<HTMLElement>('[data-hero-embla-progress]');
      if (!progress) return;

      progress.style.animation = 'none';
      progress.style.width = i === index && reducedMotion ? '100%' : '0%';

      if (i === index && !reducedMotion) {
        restartProgress(progress);
      }
    });
  };

  const setActive = () => {
    const index = api.selectedScrollSnap();
    dots.forEach((dot, i) => {
      const active = i === index;
      dot.dataset.active = active ? 'true' : 'false';
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      dot.tabIndex = active ? 0 : -1;
    });
    syncProgress();
  };

  dots.forEach((dot) => {
    const index = Number(dot.getAttribute('data-hero-embla-dot'));
    dot.addEventListener('click', () => {
      api.scrollTo(index);
      scheduleAutoplayResume(autoplay);
    });
  });

  api.on('select', setActive);
  api.on('reInit', setActive);
  setActive();
}

async function initHeroCarousels(root: ParentNode = document) {
  const nodes = [...root.querySelectorAll<HTMLElement>('[data-hero-embla]')].filter(
    (node) => node.dataset.heroEmblaReady !== 'true',
  );
  if (!nodes.length) return;

  const [{ createCarousel }, { default: Autoplay }] = await Promise.all([
    import('@starwind-ui/runtime/carousel'),
    import('embla-carousel-autoplay'),
  ]);

  nodes.forEach((carouselRoot) => {
    carouselRoot.dataset.heroEmblaReady = 'true';

    const wrapper = carouselRoot.closest('[data-hero-embla-wrap]');
    if (!wrapper) return;

    const autoplay = Autoplay({
      delay: HERO_AUTOPLAY_MS,
      stopOnInteraction: false,
      stopOnMouseEnter: false,
      playOnInit: true,
    });

    const instance = createCarousel(carouselRoot, {
      opts: { loop: true, align: 'start', duration: 28 },
      plugins: [autoplay],
    });

    bindHeroDots(wrapper as HTMLElement, instance.api as EmblaApi, autoplay);
    bindHeroArrows(wrapper as HTMLElement, autoplay);

    const pauseWhenHidden = () => {
      if (document.hidden) autoplay.stop();
      else autoplay.play();
    };
    document.addEventListener('visibilitychange', pauseWhenHidden);

    requestAnimationFrame(() => {
      if (!document.hidden) autoplay.play();
    });
  });
}

export function setupHeroEmbla() {
  const run = () => {
    void initHeroCarousels();
  };

  run();
  document.addEventListener('astro:page-load', run);
}