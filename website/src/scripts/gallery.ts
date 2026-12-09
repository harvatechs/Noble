import { GALLERY_FEATURES, type GalleryFeature } from '../data/features';

export function initGallery(): void {
  const root = document.querySelector<HTMLElement>('[data-feature-gallery]');
  const interactive = document.querySelector<HTMLElement>('[data-gallery-interactive]');
  if (!root || !interactive) return;

  const buttons = root.querySelectorAll<HTMLButtonElement>('[data-gallery-btn]');
  const indexEl = root.querySelector<HTMLElement>('[data-gallery-index]');
  const titleEl = root.querySelector<HTMLElement>('[data-gallery-title]');
  const copyEl = root.querySelector<HTMLElement>('[data-gallery-copy]');
  const liveEl = root.querySelector<HTMLElement>('[data-gallery-live]');
  const copyPanel = root.querySelector<HTMLElement>('[data-gallery-copy-panel]');
  const mediaPanel = root.querySelector<HTMLElement>('[data-gallery-media-panel]');
  const frameEl = root.querySelector<HTMLElement>('#gallery-active-frame');

  if (!buttons.length || !indexEl || !titleEl || !copyEl || !frameEl) return;

  const imgEl = frameEl.querySelector<HTMLImageElement>('img');
  const captionEl = frameEl.querySelector<HTMLElement>('figcaption');
  if (!imgEl || !captionEl) return;

  const base = import.meta.env.BASE_URL.endsWith('/')
    ? import.meta.env.BASE_URL
    : `${import.meta.env.BASE_URL}/`;

  interactive.hidden = false;
  root.classList.add('is-enhanced');

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let swapTimer: number | undefined;

  const applyFeature = (feat: GalleryFeature) => {
    indexEl.textContent = `${feat.indexLabel} · ${feat.tabLabel}`;
    titleEl.textContent = feat.title;
    copyEl.textContent = feat.copy;
    captionEl.textContent = feat.caption;

    imgEl.src = `${base}media/screenshots/${feat.imageBase}-540w.webp`;
    imgEl.srcset = `${base}media/screenshots/${feat.imageBase}-360w.webp 360w, ${base}media/screenshots/${feat.imageBase}-540w.webp 540w, ${base}media/screenshots/${feat.imageBase}-720w.webp 720w`;
    imgEl.width = feat.width;
    imgEl.height = feat.height;
    imgEl.alt = feat.alt;

    if (liveEl) {
      liveEl.textContent = `Showing ${feat.tabLabel}: ${feat.title}`;
    }
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.dataset.galleryBtn;
      const feat = GALLERY_FEATURES.find((f) => f.id === targetId);
      if (!feat) return;

      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', String(active));
      });

      if (swapTimer) {
        window.clearTimeout(swapTimer);
      }

      if (reducedMotion || !copyPanel || !mediaPanel) {
        applyFeature(feat);
        return;
      }

      copyPanel.classList.add('is-swapping');
      mediaPanel.classList.add('is-swapping');
      swapTimer = window.setTimeout(() => {
        applyFeature(feat);
        copyPanel.classList.remove('is-swapping');
        mediaPanel.classList.remove('is-swapping');
      }, 150);
    });
  });
}
