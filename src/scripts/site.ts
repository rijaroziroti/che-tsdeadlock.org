import { initReviewsFilters } from './reviews-filters.ts';

function initFonts() {
  const root = document.documentElement;

  const markReady = () => {
    root.classList.remove('fonts-pending');
    root.classList.add('fonts-ready');
  };

  if (!document.fonts?.ready) {
    markReady();
    return;
  }

  document.fonts.ready.then(markReady).catch(markReady);
}

function initNavHighlight() {
  const path = window.location.pathname.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';

  document.querySelectorAll<HTMLAnchorElement>('[data-nav-link]').forEach((link) => {
    const href = link.getAttribute('href') ?? '';
    const linkPath = href.replace(/\/index\.html$/, '').replace(/\/$/, '') || '/';
    let isActive = false;

    if (linkPath === '/') {
      isActive = path === '/';
    } else {
      isActive = path === linkPath || path.startsWith(`${linkPath}/`);
    }

    link.classList.toggle('is-active', isActive);
    if (isActive) {
      link.setAttribute('aria-current', 'page');
    } else {
      link.removeAttribute('aria-current');
    }
  });
}

function initInPageScroll() {
  document.querySelectorAll<HTMLElement>('[data-scroll-target]').forEach((el) => {
    if (el.hasAttribute('data-scroll-bound')) return;
    el.setAttribute('data-scroll-bound', '');

    el.addEventListener('click', (event) => {
      const id = el.getAttribute('data-scroll-target');
      if (!id) return;

      const target = document.getElementById(id);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initProductDescToggle() {
  document.querySelectorAll<HTMLButtonElement>('[data-desc-toggle]').forEach((btn) => {
    if (btn.hasAttribute('data-desc-bound')) return;
    btn.setAttribute('data-desc-bound', '');

    const wrap = btn.closest('[data-desc-wrap]');
    if (!wrap) return;

    const more = btn.getAttribute('data-more') ?? 'Show more';
    const less = btn.getAttribute('data-less') ?? 'Show less';

    const sync = (open: boolean) => {
      wrap.classList.toggle('open', open);
      btn.textContent = open ? less : more;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    };

    btn.addEventListener('click', () => {
      sync(!wrap.classList.contains('open'));
    });

    sync(false);
  });
}

function initSkipLink() {
  document.querySelectorAll<HTMLElement>('[data-skip-to-main]').forEach((button) => {
    button.addEventListener('click', () => {
      const main = document.getElementById('main-content');
      if (!main) return;

      main.setAttribute('tabindex', '-1');
      main.focus({ preventScroll: false });
      main.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

function initFaqFilters() {
  document.querySelectorAll('[data-faq-filters]').forEach((container) => {
    const scope = container.closest('[data-faq-section]') ?? container.closest('section');
    const list = scope?.querySelector('[data-faq-list]');
    if (!list) return;

    const items = list.querySelectorAll<HTMLElement>('[data-faq-topic]');
    const chips = container.querySelectorAll<HTMLButtonElement>('[data-faq-filter]');

    chips.forEach((chip) => {
      chip.addEventListener('click', () => {
        const topic = chip.getAttribute('data-faq-filter');
        chips.forEach((c) => c.classList.toggle('is-active', c === chip));
        items.forEach((item) => {
          const itemTopic = item.getAttribute('data-faq-topic');
          const show = topic === 'all' || itemTopic === topic;
          item.toggleAttribute('data-hidden', !show);
        });
      });
    });
  });
}

function initThemeMetaColor() {
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (!metaTheme) return;

  const update = () => {
    metaTheme.content = document.documentElement.classList.contains('dark') ? '#7F3DEE' : '#f5f7fa';
  };

  update();
  const observer = new MutationObserver(update);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
}

function initDeadlockVsLegit() {
  document.querySelectorAll('[data-deadlock-vs-legit]').forEach((root) => {
    if (root.getAttribute('data-deadlock-vs-legit-bound') === 'true') return;
    root.setAttribute('data-deadlock-vs-legit-bound', 'true');

    const cells = root.querySelectorAll<HTMLButtonElement>('[data-deadlock-vs-legit-cell]');
    if (!cells.length) return;

    const select = (target: HTMLButtonElement) => {
      const alreadyActive = target.classList.contains('is-active');
      cells.forEach((cell) => {
        cell.classList.remove('is-active');
        cell.setAttribute('aria-pressed', 'false');
      });
      if (!alreadyActive) {
        target.classList.add('is-active');
        target.setAttribute('aria-pressed', 'true');
      }
    };

    cells.forEach((cell) => {
      cell.addEventListener('click', () => select(cell));
    });
  });
}

function initSupportPlaybook() {
  document.querySelectorAll('[data-support-playbook]').forEach((root) => {
    if (root.getAttribute('data-support-playbook-bound') === 'true') return;
    root.setAttribute('data-support-playbook-bound', 'true');

    const tabs = root.querySelectorAll<HTMLAnchorElement>('[data-support-playbook-tab]');
    const panels = root.querySelectorAll<HTMLElement>('[data-support-playbook-content]');
    if (!tabs.length || !panels.length) return;

    const setActive = (id: string | null) => {
      if (!id) return;
      tabs.forEach((tab) => {
        tab.classList.toggle('is-active', tab.getAttribute('data-support-playbook-tab') === id);
      });
    };

    tabs.forEach((tab) => {
      tab.addEventListener('click', (event) => {
        const id = tab.getAttribute('data-support-playbook-tab');
        const target = id ? root.querySelector<HTMLElement>(`#support-playbook-panel-${id}`) : null;
        if (target) {
          event.preventDefault();
          setActive(id);
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });

    if (typeof IntersectionObserver !== 'undefined') {
      const observer = new IntersectionObserver(
        (entries) => {
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible?.target instanceof HTMLElement) {
            setActive(visible.target.getAttribute('data-support-playbook-content'));
          }
        },
        { root: null, rootMargin: '-20% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
      );
      panels.forEach((panel) => observer.observe(panel));
    }
  });
}

function bootSite() {
  initFonts();
  initFaqFilters();
  initSupportPlaybook();
  initDeadlockVsLegit();
  initNavHighlight();
  initInPageScroll();
  initProductDescToggle();
  initSkipLink();
  initThemeMetaColor();
  if (document.getElementById('blog-grid')) {
    import('./blog-index.ts').then((mod) => mod.initBlogIndexFilters()).catch(() => {});
  }
  initReviewsFilters();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootSite);
} else {
  bootSite();
}

document.addEventListener('astro:after-swap', bootSite);
