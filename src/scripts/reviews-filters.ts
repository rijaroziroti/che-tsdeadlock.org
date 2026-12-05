export function initReviewsFilters() {
  const root = document.querySelector<HTMLElement>('[data-reviews-page]');
  if (!root || root.getAttribute('data-reviews-filters-bound') === 'true') return;
  root.setAttribute('data-reviews-filters-bound', 'true');

  const productBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-review-filter]')];
  const starBtns = [...root.querySelectorAll<HTMLButtonElement>('[data-review-star]')];
  const cards = [...root.querySelectorAll<HTMLElement>('[data-review-card]')];
  const empty = root.querySelector<HTMLElement>('[data-reviews-empty]');
  const status = root.querySelector<HTMLElement>('[data-reviews-filter-status]');

  let product = 'all';
  /** 0 = any rating; otherwise show reviews with exactly this star count. */
  let starFilter = 0;

  const apply = () => {
    let visible = 0;
    cards.forEach((card) => {
      const cardProduct = card.dataset.reviewProduct ?? '';
      const rating = Number(card.getAttribute('data-review-rating') ?? card.dataset.reviewRating ?? '0');
      const productMatch = product === 'all' || cardProduct === product;
      const starMatch = starFilter === 0 || rating === starFilter;
      const show = productMatch && starMatch;
      card.toggleAttribute('data-filter-hidden', !show);
      card.hidden = !show;
      if (show) visible += 1;
    });
    empty?.classList.toggle('is-visible', visible === 0);
    if (status) {
      const active =
        product !== 'all' || starFilter > 0
          ? `Showing ${visible} of ${cards.length} reviews`
          : `Showing all ${cards.length} reviews`;
      status.textContent = active;
    }

    productBtns.forEach((btn) => {
      const active = (btn.dataset.reviewFilter ?? 'all') === product;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    starBtns.forEach((btn) => {
      const value = Number(btn.dataset.reviewStar ?? '0');
      const active = starFilter > 0 && value === starFilter;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  };

  productBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      product = btn.dataset.reviewFilter ?? 'all';
      apply();
    });
  });

  starBtns.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const value = Number(btn.dataset.reviewStar ?? '0');
      starFilter = starFilter === value ? 0 : value;
      apply();
    });
  });

  apply();
}