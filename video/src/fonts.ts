import { continueRender, delayRender, staticFile } from 'remotion';

let loaded = false;
let loadPromise: Promise<void> | null = null;

export function ensurePortfolioFonts(): void {
  if (loaded || typeof FontFace === 'undefined') {
    return;
  }
  if (!loadPromise) {
    const handle = delayRender('Loading local portfolio fonts');
    const fonts = [
      new FontFace(
        'Plus Jakarta Sans',
        `url(${staticFile('fonts/PlusJakartaSans-latin.woff2')})`,
        { weight: '200 800', style: 'normal' }
      ),
      new FontFace(
        'JetBrains Mono',
        `url(${staticFile('fonts/JetBrainsMono-latin.woff2')})`,
        { weight: '100 800', style: 'normal' }
      ),
    ];

    loadPromise = Promise.all(
      fonts.map(async (f) => {
        const loadedFace = await f.load();
        document.fonts.add(loadedFace);
      })
    )
      .then(() => {
        loaded = true;
        continueRender(handle);
      })
      .catch((err) => {
        console.warn('Font load warning:', err);
        loaded = true;
        continueRender(handle);
      });
  }
}
